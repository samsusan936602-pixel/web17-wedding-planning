// Review types
export interface Review {
  id: string;
  author: string;
  date: string;
  rating: number;
  title: string;
  text: string;
  verified: boolean;
}

// Product types
export interface Product {
  id: string;
  slug: string;
  title: string;
  category: string;
  price: number;
  compareAtPrice?: number;
  images: string[];
  description: string;
  shortDescription?: string;
  variants?: ProductVariant[];
  specs?: Record<string, string>;
  rating: number;
  reviews: number;
  stock: number;
  tags?: string[];
  featured?: boolean;
  asin?: string;
  source?: string;
  reviewList?: Review[];
}

export interface ProductVariant {
  name: string;
  options: string[];
}

export interface Category {
  slug: string;
  name: string;
  description: string;
  image: string;
  productCount?: number;
}

// Cart types
export interface CartItem {
  id: string;
  productId: string;
  title: string;
  price: number;
  image: string;
  quantity: number;
  variants?: Record<string, string>;
  slug: string;
  category?: string;
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
  couponCode?: string;
  discount: number;
}

// Auth types
export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

// Checkout types
export interface ShippingAddress {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  apartment?: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface PaymentInfo {
  method: 'card' | 'paypal' | 'apple-pay' | 'google-pay' | 'shop-pay';
  cardNumber?: string;
  cardName?: string;
  expiry?: string;
  cvv?: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  shippingAddress: ShippingAddress;
  payment: PaymentInfo;
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered';
  createdAt: string;
}

// API response
export interface ApiResponse<T> {
  data: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
