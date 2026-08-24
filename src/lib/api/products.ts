import { apiClient } from './client';
import type { Product, Category, PaginatedResponse } from '../types';

export const productsApi = {
  getProducts: (params?: {
    category?: string;
    page?: number;
    pageSize?: number;
    sort?: 'price-asc' | 'price-desc' | 'newest' | 'rating';
    minPrice?: number;
    maxPrice?: number;
    search?: string;
  }) => {
    const query = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          query.append(key, String(value));
        }
      });
    }
    return apiClient.get<PaginatedResponse<Product>>(`/products?${query.toString()}`);
  },

  getProduct: (slug: string) =>
    apiClient.get<{ product: Product; related: Product[] }>(`/products/${slug}`),

  getCategories: () =>
    apiClient.get<Category[]>('/categories'),

  getFeatured: () =>
    apiClient.get<Product[]>('/products/featured'),

  search: (query: string) =>
    apiClient.get<Product[]>(`/products/search?q=${encodeURIComponent(query)}`),
};
