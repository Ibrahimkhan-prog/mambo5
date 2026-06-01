import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(amount: number | string): string {
  return `$${Number(amount).toFixed(2)}`;
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-CA', {
    year: 'numeric', month: 'short', day: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });
}

export function formatOrderStatus(status: string): string {
  const labels: Record<string, string> = {
    pending:          'Pending',
    confirmed:        'Confirmed',
    preparing:        'Preparing',
    ready:            'Ready',
    out_for_delivery: 'Out for Delivery',
    delivered:        'Delivered',
    cancelled:        'Cancelled',
  };
  return labels[status] || status;
}

export const TAX_RATE = 0.14975; // Quebec TPS + TVQ
export const DELIVERY_FEE = 3.99;
export const FREE_DELIVERY_THRESHOLD = 40;

export function calculateOrderTotals(subtotal: number, type: 'delivery' | 'pickup', discount = 0) {
  const deliveryFee = type === 'delivery' && subtotal < FREE_DELIVERY_THRESHOLD ? DELIVERY_FEE : 0;
  const taxable = subtotal + deliveryFee - discount;
  const tax = taxable * TAX_RATE;
  const total = taxable + tax;
  return { deliveryFee, tax, total, taxable };
}
