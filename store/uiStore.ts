import { create } from 'zustand';
import { Notification, Page } from '../types';

interface UIState {
  currentPage: Page;
  currentPagePayload: string | null;
  navigationHistory: { page: Page; payload: string | null }[];
  isCartOpen: boolean;
  isLoginModalOpen: boolean;
  isSearchOpen: boolean;
  notifications: Notification[];
  setCurrentPage: (page: Page, payload?: string) => void;
  goBack: () => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  openLoginModal: () => void;
  closeLoginModal: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  addNotification: (notification: Omit<Notification, 'id'>) => void;
  removeNotification: (id: string) => void;
}

export const useUIStore = create<UIState>((set, get) => ({
  currentPage: 'home',
  currentPagePayload: null,
  navigationHistory: [],
  isCartOpen: false,
  isLoginModalOpen: false,
  isSearchOpen: false,
  notifications: [],
  setCurrentPage: (page, payload = null) => set((state) => ({ 
      currentPage: page, 
      currentPagePayload: payload, 
      isSearchOpen: false, 
      isCartOpen: false,
      navigationHistory: [...state.navigationHistory, { page: state.currentPage, payload: state.currentPagePayload }]
  })),
  goBack: () => {
      const { navigationHistory } = get();
      if (navigationHistory.length > 0) {
          const prev = navigationHistory[navigationHistory.length - 1];
          set({
              currentPage: prev.page,
              currentPagePayload: prev.payload,
              navigationHistory: navigationHistory.slice(0, -1)
          });
      } else {
          set({ currentPage: 'home', currentPagePayload: null });
      }
  },
  openCart: () => set({ isCartOpen: true, isSearchOpen: false }),
  closeCart: () => set({ isCartOpen: false }),
  toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen, isSearchOpen: false })),
  openLoginModal: () => set({ isLoginModalOpen: true }),
  closeLoginModal: () => set({ isLoginModalOpen: false }),
  openSearch: () => set({ isSearchOpen: true, isCartOpen: false }),
  closeSearch: () => set({ isSearchOpen: false }),
  addNotification: (notification) => {
    // Optimization: Use a more robust unique ID (timestamp + random string)
    const id = Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
    set((state) => ({ notifications: [...state.notifications, { ...notification, id }] }));
    setTimeout(() => get().removeNotification(id), 5000);
  },
  removeNotification: (id) =>
    set((state) => ({
      notifications: state.notifications.filter((n) => n.id !== id),
    })),
}));