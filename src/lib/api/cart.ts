import { apiClient } from './client';
import type { Cart } from '../types';

export const cartApi = {
  getCart: (token: string) =>
    apiClient.get<Cart>('/cart', token),

  addItem: (productId: string, quantity: number, variants?: Record<string, string>, token?: string) =>
    apiClient.post<Cart>('/cart/items', { productId, quantity, variants }, token),

  updateItem: (itemId: string, quantity: number, token?: string) =>
    apiClient.put<Cart>(`/cart/items/${itemId}`, { quantity }, token),

  removeItem: (itemId: string, token?: string) =>
    apiClient.delete<Cart>(`/cart/items/${itemId}`, token),

  applyCoupon: (code: string, token?: string) =>
    apiClient.post<Cart>('/cart/apply-coupon', { code }, token),

  clearCart: (token: string) =>
    apiClient.delete<Cart>('/cart', token),
};
