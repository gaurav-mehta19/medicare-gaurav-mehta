import { handle } from '../../http/handle';
import { idParamSchema } from '../../utils/schemas';
import { createOrderSchema, orderListQuerySchema, orderStatusSchema } from './orders.schema';
import * as service from './orders.service';

export const list = handle({ query: orderListQuerySchema }, async ({ query, user }) => {
  const { items, meta } = await service.listOrders(query, user);
  return { data: items, meta };
});

export const getById = handle({ params: idParamSchema }, async ({ params, user }) => ({
  data: await service.getOrder(params.id, user),
}));

export const create = handle({ body: createOrderSchema }, async ({ body, user }) => ({
  status: 201,
  message: 'Order placed successfully',
  data: await service.createOrder(body, user),
}));

export const updateStatus = handle({ params: idParamSchema, body: orderStatusSchema }, async ({ params, body, user }) => ({
  message: body.status === 'DELIVERED' ? 'Order marked as delivered' : 'Order cancelled and stock restored',
  data: await service.updateOrderStatus(params.id, body.status, user),
}));
