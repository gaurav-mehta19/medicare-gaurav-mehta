import { NotificationType, OrderStatus, Role, type Prisma } from '@prisma/client';
import { prisma } from '../../config/prisma';
import { requirePatientId } from '../../middleware/auth';
import type { AuthUser } from '../../types/auth';
import { ApiError } from '../../utils/ApiError';
import { orderCode } from '../../utils/codes';
import { contains, toPageMeta, toSkipTake } from '../../utils/pagination';
import { isExpired } from '../medicines/medicines.service';
import { notify } from '../notifications/notifications.service';
import type { CreateOrderInput, OrderListQuery } from './orders.schema';

const orderInclude = {
  patient: { select: { id: true, userId: true, address: true, user: { select: { name: true, phone: true } } } },
  items: { include: { medicine: { select: { name: true, category: true } } }, orderBy: { id: 'asc' } },
} satisfies Prisma.OrderInclude;

type OrderRecord = Prisma.OrderGetPayload<{ include: typeof orderInclude }>;

const toOrderDto = (order: OrderRecord) => ({
  id: order.id,
  code: orderCode(order.id),
  status: order.status,
  totalAmount: Number(order.totalAmount),
  prescriptionId: order.prescriptionId,
  createdAt: order.createdAt,
  updatedAt: order.updatedAt,
  patient: {
    id: order.patient.id,
    name: order.patient.user.name,
    phone: order.patient.user.phone,
    address: order.patient.address,
  },
  items: order.items.map((item) => ({
    id: item.id,
    medicineId: item.medicineId,
    name: item.medicine.name,
    category: item.medicine.category,
    quantity: item.quantity,
    price: Number(item.price),
    lineTotal: Number(item.price) * item.quantity,
  })),
});

const isPatient = (user: AuthUser) => user.role === Role.PATIENT;

export const listOrders = async (query: OrderListQuery, user: AuthUser) => {
  const filters: Prisma.OrderWhereInput[] = [];
  if (isPatient(user)) filters.push({ patientId: requirePatientId(user) });
  if (query.status) filters.push({ status: query.status });
  if (query.search) {
    const term = contains(query.search);
    const numericId = Number(query.search.replace(/\D/g, ''));
    filters.push({
      OR: [
        { patient: { user: { name: term } } },
        { items: { some: { medicine: { name: term } } } },
        ...(numericId > 0 ? [{ id: numericId }] : []),
      ],
    });
  }

  const where = { AND: filters };
  const [total, orders] = await Promise.all([
    prisma.order.count({ where }),
    prisma.order.findMany({ where, include: orderInclude, orderBy: { createdAt: 'desc' }, ...toSkipTake(query) }),
  ]);
  return { items: orders.map(toOrderDto), meta: toPageMeta(total, query) };
};

const loadAccessible = async (id: number, user: AuthUser) => {
  const order = await prisma.order.findUnique({ where: { id }, include: orderInclude });
  if (!order) throw ApiError.notFound('Order');
  if (isPatient(user) && order.patientId !== user.patientId) throw ApiError.forbidden('You do not have access to this order');
  return order;
};

export const getOrder = async (id: number, user: AuthUser) => toOrderDto(await loadAccessible(id, user));

const stockError = (index: number, message: string, code: string) =>
  ApiError.badRequest(message, code, [{ field: `items.${index}.quantity`, message }]);

export const createOrder = async (input: CreateOrderInput, user: AuthUser) => {
  const patientId = requirePatientId(user);

  if (input.prescriptionId) {
    const prescription = await prisma.prescription.findUnique({
      where: { id: input.prescriptionId },
      select: { patientId: true },
    });
    if (!prescription) throw ApiError.notFound('Prescription');
    if (prescription.patientId !== patientId) throw ApiError.forbidden('This prescription belongs to another patient');
  }

  const order = await prisma.$transaction(async (tx) => {
    const medicines = await tx.medicine.findMany({ where: { id: { in: input.items.map((item) => item.medicineId) } } });
    const byId = new Map(medicines.map((medicine) => [medicine.id, medicine]));
    const lines: { medicineId: number; quantity: number; price: Prisma.Decimal }[] = [];

    for (const [index, item] of input.items.entries()) {
      const medicine = byId.get(item.medicineId);
      if (!medicine || !medicine.isActive) {
        throw stockError(index, 'One of the medicines in your cart is no longer available', 'MEDICINE_UNAVAILABLE');
      }
      if (isExpired(medicine.expiryDate)) {
        throw stockError(index, `${medicine.name} has expired and cannot be ordered`, 'MEDICINE_EXPIRED');
      }
      if (medicine.stock === 0) throw stockError(index, `${medicine.name} is out of stock`, 'OUT_OF_STOCK');
      if (medicine.stock < item.quantity) {
        throw stockError(index, `Only ${medicine.stock} left in stock for ${medicine.name}`, 'INSUFFICIENT_STOCK');
      }

      const { count } = await tx.medicine.updateMany({
        where: { id: medicine.id, isActive: true, stock: { gte: item.quantity } },
        data: { stock: { decrement: item.quantity } },
      });
      if (count === 0) {
        const latest = await tx.medicine.findUniqueOrThrow({ where: { id: medicine.id }, select: { stock: true } });
        const message =
          latest.stock === 0 ? `${medicine.name} is out of stock` : `Only ${latest.stock} left in stock for ${medicine.name}`;
        throw stockError(index, message, latest.stock === 0 ? 'OUT_OF_STOCK' : 'INSUFFICIENT_STOCK');
      }
      lines.push({ medicineId: medicine.id, quantity: item.quantity, price: medicine.price });
    }

    const totalAmount = lines.reduce((sum, line) => sum + Number(line.price) * line.quantity, 0);
    const created = await tx.order.create({
      data: { patientId, prescriptionId: input.prescriptionId, totalAmount, items: { create: lines } },
      include: orderInclude,
    });
    await notify(tx, {
      userId: user.id,
      type: NotificationType.ORDER,
      title: 'Order placed',
      message: `${orderCode(created.id)} for Rs. ${totalAmount.toFixed(2)} is being prepared by the pharmacy.`,
      link: '/orders',
    });
    return created;
  });

  return toOrderDto(order);
};

export const updateOrderStatus = async (
  id: number,
  status: typeof OrderStatus.DELIVERED | typeof OrderStatus.CANCELLED,
  user: AuthUser,
) => {
  const order = await loadAccessible(id, user);
  if (isPatient(user) && status !== OrderStatus.CANCELLED) throw ApiError.forbidden('Only the pharmacy can fulfil orders');
  if (order.status !== OrderStatus.PENDING) {
    throw ApiError.badRequest(`A ${order.status.toLowerCase()} order cannot be changed`, 'ORDER_LOCKED');
  }

  const updated = await prisma.$transaction(async (tx) => {
    const { count } = await tx.order.updateMany({ where: { id, status: OrderStatus.PENDING }, data: { status } });
    if (count === 0) throw ApiError.conflict('This order was just updated, please refresh', 'STALE_ORDER');

    if (status === OrderStatus.CANCELLED) {
      for (const item of order.items) {
        await tx.medicine.update({ where: { id: item.medicineId }, data: { stock: { increment: item.quantity } } });
      }
    }
    await notify(tx, {
      userId: order.patient.userId,
      type: NotificationType.ORDER,
      title: status === OrderStatus.DELIVERED ? 'Order delivered' : 'Order cancelled',
      message:
        status === OrderStatus.DELIVERED
          ? `${orderCode(id)} has been delivered.`
          : `${orderCode(id)} was cancelled and the stock has been released.`,
      link: '/orders',
    });
    return tx.order.findUniqueOrThrow({ where: { id }, include: orderInclude });
  });

  return toOrderDto(updated);
};
