import { apiClient } from './client';
import type { Order, ShippingAddress, PaymentInfo } from '../types';

export const checkoutApi = {
  createOrder: (data: {
    shippingAddress: ShippingAddress;
    payment: PaymentInfo;
    items: unknown[];
  }, token?: string) =>
    apiClient.post<{ orderId: string; order: Order }>('/checkout', data, token),

  getOrder: (orderId: string, token: string) =>
    apiClient.get<Order>(`/checkout/${orderId}`, token),

  getOrders: (token: string) =>
    apiClient.get<Order[]>('/checkout', token),
};
