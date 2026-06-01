'use client';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { CartItem } from '@/types';

const genId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;

interface CartStore {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'cartId'>) => void;
  removeItem: (cartId: string) => void;
  updateQuantity: (cartId: string, quantity: number) => void;
  clearCart: () => void;
  itemCount: () => number;
  subtotal: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (newItem) => {
        const items = get().items;
        const addonIds = newItem.selected_addons.map(a => a.id).sort().join(',');
        const existing = items.find(i =>
          i.menu_item_id === newItem.menu_item_id &&
          i.variant_id === newItem.variant_id &&
          i.selected_addons.map(a => a.id).sort().join(',') === addonIds &&
          i.special_instructions === newItem.special_instructions
        );
        if (existing) {
          set({ items: items.map(i => i.cartId === existing.cartId ? { ...i, quantity: i.quantity + newItem.quantity } : i) });
        } else {
          set({ items: [...items, { ...newItem, cartId: genId() }] });
        }
      },

      removeItem: (cartId) => set({ items: get().items.filter(i => i.cartId !== cartId) }),

      updateQuantity: (cartId, quantity) => {
        if (quantity <= 0) { get().removeItem(cartId); return; }
        set({ items: get().items.map(i => i.cartId === cartId ? { ...i, quantity } : i) });
      },

      clearCart: () => set({ items: [] }),
      itemCount: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
      subtotal: () => get().items.reduce((sum, i) => sum + i.unit_price * i.quantity, 0),
    }),
    {
      name: 'mambo5-cart',
      storage: createJSONStorage(() => {
        // Safe localStorage access - returns empty storage on server
        if (typeof window === 'undefined') {
          return {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {},
          };
        }
        return localStorage;
      }),
      skipHydration: true, // prevents SSR mismatch
    }
  )
);
