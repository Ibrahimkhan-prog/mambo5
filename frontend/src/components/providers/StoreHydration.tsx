'use client';
import { useEffect } from 'react';
import { useCartStore } from '@/store/cartStore';
import { useAuthStore } from '@/store/authStore';

export default function StoreHydration() {
  useEffect(() => {
    // Manually rehydrate Zustand persisted stores after client mounts
    // This prevents the SSR hydration mismatch
    useCartStore.persist.rehydrate();
    useAuthStore.persist.rehydrate();
  }, []);

  return null; // renders nothing, just triggers rehydration
}
