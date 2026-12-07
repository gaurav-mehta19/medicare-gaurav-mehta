import { Role, type Medicine, type Prisma } from '@prisma/client';
import { prisma } from '../../config/prisma';
import { EXPIRING_SOON_DAYS, LOW_STOCK_THRESHOLD } from '../../constants';
import type { AuthUser } from '../../types/auth';
import { ApiError } from '../../utils/ApiError';
import { addDays, fromDbDate, hospitalToday, toDbDate } from '../../utils/datetime';
import { contains, toPageMeta, toSkipTake } from '../../utils/pagination';
import type { CreateMedicineInput, MedicineListQuery, UpdateMedicineInput } from './medicines.schema';

const isStaff = (user: AuthUser) => user.role === Role.PHARMACIST || user.role === Role.ADMIN;

export const stockStatusOf = (stock: number) =>
  stock === 0 ? ('OUT_OF_STOCK' as const) : stock < LOW_STOCK_THRESHOLD ? ('LOW_STOCK' as const) : ('IN_STOCK' as const);

export const isExpired = (expiryDate: Date, today = hospitalToday()) => fromDbDate(expiryDate) < today;

export const toMedicineDto = (medicine: Medicine, today = hospitalToday()) => {
  const expired = isExpired(medicine.expiryDate, today);
  return {
    id: medicine.id,
    name: medicine.name,
    category: medicine.category,
    description: medicine.description,
    price: Number(medicine.price),
    stock: medicine.stock,
    expiryDate: fromDbDate(medicine.expiryDate),
    isActive: medicine.isActive,
    isExpired: expired,
    isExpiringSoon: !expired && fromDbDate(medicine.expiryDate) <= addDays(today, EXPIRING_SOON_DAYS),
    stockStatus: stockStatusOf(medicine.stock),
    isOrderable: medicine.isActive && !expired && medicine.stock > 0,
    updatedAt: medicine.updatedAt,
  };
};

const stockFilters = (today: string): Record<NonNullable<MedicineListQuery['stock']>, Prisma.MedicineWhereInput> => ({
  in: { stock: { gte: LOW_STOCK_THRESHOLD } },
  low: { stock: { gt: 0, lt: LOW_STOCK_THRESHOLD } },
  out: { stock: 0 },
  expired: { expiryDate: { lt: toDbDate(today) } },
});

export const listMedicines = async (query: MedicineListQuery, user: AuthUser) => {
  const today = hospitalToday();
  const status = isStaff(user) ? query.status : 'active';
  const filters: Prisma.MedicineWhereInput[] = [];

  if (status !== 'all') filters.push({ isActive: status === 'active' });
  if (query.category) filters.push({ category: { equals: query.category, mode: 'insensitive' } });
  if (query.stock) filters.push(stockFilters(today)[query.stock]);
  if (query.search) {
    const term = contains(query.search);
    filters.push({ OR: [{ name: term }, { category: term }, { description: term }] });
  }

  const where = { AND: filters };
  const [total, medicines] = await Promise.all([
    prisma.medicine.count({ where }),
    prisma.medicine.findMany({ where, orderBy: [{ name: 'asc' }], ...toSkipTake(query) }),
  ]);
  return { items: medicines.map((medicine) => toMedicineDto(medicine, today)), meta: toPageMeta(total, query) };
};

export const listCategories = async () => {
  const groups = await prisma.medicine.groupBy({ by: ['category'], where: { isActive: true }, _count: true, orderBy: { category: 'asc' } });
  return groups.map((group) => ({ name: group.category, count: group._count }));
};

export const getMedicine = async (id: number, user: AuthUser) => {
  const medicine = await prisma.medicine.findUnique({ where: { id } });
  if (!medicine || (!medicine.isActive && !isStaff(user))) throw ApiError.notFound('Medicine');
  return toMedicineDto(medicine);
};

export const getStockAlerts = async () => {
  const today = hospitalToday();
  const [lowStock, outOfStock, expired, expiringSoon] = await Promise.all([
    prisma.medicine.findMany({ where: { isActive: true, ...stockFilters(today).low }, orderBy: { stock: 'asc' } }),
    prisma.medicine.findMany({ where: { isActive: true, stock: 0 }, orderBy: { name: 'asc' } }),
    prisma.medicine.findMany({ where: { isActive: true, ...stockFilters(today).expired }, orderBy: { expiryDate: 'asc' } }),
    prisma.medicine.findMany({
      where: { isActive: true, expiryDate: { gte: toDbDate(today), lte: toDbDate(addDays(today, EXPIRING_SOON_DAYS)) } },
      orderBy: { expiryDate: 'asc' },
    }),
  ]);
  const toDtos = (medicines: Medicine[]) => medicines.map((medicine) => toMedicineDto(medicine, today));

  return {
    threshold: LOW_STOCK_THRESHOLD,
    lowStock: toDtos(lowStock),
    outOfStock: toDtos(outOfStock),
    expired: toDtos(expired),
    expiringSoon: toDtos(expiringSoon),
  };
};

const assertNameAvailable = async (name: string, excludeId?: number) => {
  const duplicate = await prisma.medicine.findFirst({
    where: { name: { equals: name, mode: 'insensitive' }, ...(excludeId ? { id: { not: excludeId } } : {}) },
    select: { id: true },
  });
  if (duplicate) throw ApiError.conflict('A medicine with this name already exists', 'MEDICINE_EXISTS');
};

export const createMedicine = async (input: CreateMedicineInput) => {
  await assertNameAvailable(input.name);
  const medicine = await prisma.medicine.create({ data: { ...input, expiryDate: toDbDate(input.expiryDate) } });
  return toMedicineDto(medicine);
};

export const updateMedicine = async (id: number, input: UpdateMedicineInput) => {
  const existing = await prisma.medicine.findUnique({ where: { id }, select: { id: true } });
  if (!existing) throw ApiError.notFound('Medicine');
  if (input.name) await assertNameAvailable(input.name, id);

  const medicine = await prisma.medicine.update({
    where: { id },
    data: { ...input, expiryDate: input.expiryDate ? toDbDate(input.expiryDate) : undefined },
  });
  return toMedicineDto(medicine);
};

export const archiveMedicine = async (id: number) => {
  const existing = await prisma.medicine.findUnique({ where: { id }, select: { id: true } });
  if (!existing) throw ApiError.notFound('Medicine');
  return toMedicineDto(await prisma.medicine.update({ where: { id }, data: { isActive: false } }));
};
