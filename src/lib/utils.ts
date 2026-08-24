import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price);
}

export function calculateShipping(subtotal: number): number {
  if (subtotal === 0) return 0;
  if (subtotal >= 75) return 0; // Free shipping over $75
  return 5.99;
}

export function calculateTax(subtotal: number): number {
  // Tax depends on the delivery address and should be calculated by the
  // production checkout or tax provider—not by a storefront-wide fixed rate.
  void subtotal;
  return 0;
}
