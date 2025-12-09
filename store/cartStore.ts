
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product, CartItem } from '../types';
import { useUIStore } from './uiStore';

interface CartState {
  items: CartItem[];
  addToCart: (product: Product, size: string) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}

const calculateTotals = (items: CartItem[]) => {
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  return { totalItems, totalPrice };
};

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      totalItems: 0,
      totalPrice: 0,
      addToCart: (product, size) => {
        set((state) => {
          const existingItem = state.items.find((item) => item.id === product.id && item.size === size);
          let newItems;
          if (existingItem) {
            newItems = state.items.map((item) =>
              item.id === product.id && item.size === size
                ? { ...item, quantity: item.quantity + 1 }
                : item
            );
          } else {
            newItems = [...state.items, { ...product, quantity: 1, size }];
          }
          const { totalItems, totalPrice } = calculateTotals(newItems);
          useUIStore.getState().addNotification({ type: 'success', message: `${product.name} ditambahkan ke tas.`});
          useUIStore.getState().openCart();
          return { items: newItems, totalItems, totalPrice };
        });
      },
      removeFromCart: (productId) => {
        set((state) => {
          const newItems = state.items.filter((item) => item.id !== productId);
          const { totalItems, totalPrice } = calculateTotals(newItems);
          return { items: newItems, totalItems, totalPrice };
        });
      },
      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeFromCart(productId);
          return;
        }
        set((state) => {
          const newItems = state.items.map((item) =>
            item.id === productId ? { ...item, quantity } : item
          );
          const { totalItems, totalPrice } = calculateTotals(newItems);
          return { items: newItems, totalItems, totalPrice };
        });
      },
      clearCart: () => {
        set({ items: [], totalItems: 0, totalPrice: 0 });
      },
    }),
    {
      name: 'sasmeva-cart-storage',
      onRehydrateStorage: () => (state) => {
        if (state) {
            const { totalItems, totalPrice } = calculateTotals(state.items);
            state.totalItems = totalItems;
            state.totalPrice = totalPrice;
        }
      },
    }
  )
);
