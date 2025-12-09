import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product } from '../types';
import { useUIStore } from './uiStore';

interface WishlistState {
  items: Product[];
  totalItems: number;
  toggleWishlist: (product: Product) => void;
  isWishlisted: (productId: string) => boolean;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],
      totalItems: 0,
      toggleWishlist: (product: Product) => {
        set((state) => {
          const isCurrentlyWishlisted = state.items.some((item) => item.id === product.id);
          let newItems;
          if (isCurrentlyWishlisted) {
            newItems = state.items.filter((item) => item.id !== product.id);
            useUIStore.getState().addNotification({ type: 'success', message: `${product.name} dihapus dari wishlist.` });
          } else {
            newItems = [...state.items, product];
            useUIStore.getState().addNotification({ type: 'success', message: `${product.name} ditambahkan ke wishlist.` });
          }
          return { items: newItems, totalItems: newItems.length };
        });
      },
      isWishlisted: (productId) => {
        return get().items.some((item) => item.id === productId);
      },
    }),
    {
      name: 'sasmeva-wishlist-storage',
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.totalItems = state.items.length;
        }
      },
    }
  )
);