
import { create } from 'zustand';
import { Order, OrderStatus } from '../types';
import { orderService } from '../services/mockBackend';

interface OrderState {
  orders: Order[];
  isLoading: boolean;
  error: string | null;
  placeOrder: (order: Order) => Promise<void>;
  fetchUserOrders: (userId: string) => Promise<void>;
  getOrder: (id: string) => Order | undefined;
  updateOrderStatus: (id: string, status: OrderStatus) => void;
}

export const useOrderStore = create<OrderState>((set, get) => ({
    orders: [],
    isLoading: false,
    error: null,

    placeOrder: async (order) => {
        set({ isLoading: true, error: null });
        try {
            await orderService.createOrder(order);
            set((state) => ({ 
                orders: [order, ...state.orders],
                isLoading: false 
            }));
        } catch (err) {
            set({ isLoading: false, error: 'Failed to place order' });
            console.error(err);
        }
    },

    fetchUserOrders: async (userId) => {
        set({ isLoading: true, error: null });
        try {
            const orders = await orderService.getUserOrders(userId);
            set({ orders, isLoading: false });
        } catch (err) {
            set({ isLoading: false, error: 'Failed to fetch orders' });
            console.error(err);
        }
    },

    getOrder: (id) => {
        // First try to find in state
        return get().orders.find((o) => o.id === id);
        // Note: In a real app, if not found in state, we might fetch it individually
    },

    updateOrderStatus: (id, status) => set((state) => ({
        orders: state.orders.map(o => o.id === id ? { ...o, status } : o)
    }))
}));
