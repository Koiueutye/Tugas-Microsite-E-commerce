
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, Address } from '../types';
import { authService, userService } from '../services/mockBackend';
import { useUIStore } from './uiStore';

interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  isLoading: boolean;
  error: string | null;
  login: (email: string, password?: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  register: (firstName: string, lastName: string, email: string, password?: string) => Promise<void>;
  logout: () => void;
  clearError: () => void;
  markVoucherUsed: () => void;
  saveUserAddress: (address: Omit<Address, 'id'>) => Promise<void>;
  deleteUserAddress: (addressId: string) => Promise<void>;
  updateUserAddress: (address: Address) => Promise<void>;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      isAuthenticated: false,
      user: null,
      isLoading: false,
      error: null,

      login: async (email, password) => {
        set({ isLoading: true, error: null });
        try {
            const user = await authService.login(email, password || '');
            set({ isAuthenticated: true, user, isLoading: false });
            useUIStore.getState().addNotification({ type: 'success', message: `Selamat datang kembali, ${user.firstName}!` });
            useUIStore.getState().setCurrentPage('account');
        } catch (err: any) {
            set({ isLoading: false, error: err.message || 'Gagal masuk' });
            useUIStore.getState().addNotification({ type: 'error', message: err.message || 'Gagal masuk' });
        }
      },

      loginWithGoogle: async () => {
        set({ isLoading: true, error: null });
        try {
            // Simulate the OAuth flow and backend verification
            const user = await authService.continueWithGoogle();
            set({ isAuthenticated: true, user, isLoading: false });
            useUIStore.getState().addNotification({ type: 'success', message: `Masuk sebagai ${user.firstName}` });
            useUIStore.getState().setCurrentPage('account');
        } catch (err: any) {
            set({ isLoading: false, error: err.message || 'Gagal masuk dengan Google' });
            useUIStore.getState().addNotification({ type: 'error', message: 'Otentikasi Google gagal' });
        }
      },

      register: async (firstName, lastName, email, password) => {
        set({ isLoading: true, error: null });
        try {
            const user = await authService.register({ firstName, lastName, email, password });
            set({ isAuthenticated: true, user, isLoading: false });
            useUIStore.getState().addNotification({ type: 'success', message: 'Akun berhasil dibuat' });
            useUIStore.getState().setCurrentPage('account');
        } catch (err: any) {
             set({ isLoading: false, error: err.message || 'Pendaftaran gagal' });
             useUIStore.getState().addNotification({ type: 'error', message: err.message || 'Pendaftaran gagal' });
        }
      },

      logout: () => {
        set({ isAuthenticated: false, user: null });
        useUIStore.getState().addNotification({ type: 'success', message: 'Anda telah keluar.' });
      },

      clearError: () => set({ error: null }),

      // Update local state immediately after successful checkout so voucher disappears
      markVoucherUsed: () => {
          const currentUser = get().user;
          if (currentUser) {
              set({ user: { ...currentUser, hasUsedWelcomeVoucher: true } });
          }
      },

      saveUserAddress: async (addressData) => {
          const currentUser = get().user;
          if (!currentUser) return;

          try {
              const savedAddress = await userService.saveAddress(currentUser.id, addressData);
              if (savedAddress) {
                  // Re-fetch or manually update logic can vary, here we just update state for demo
                  // But wait, saveAddress returns the *new* address. We might need to refresh list to handle 'isDefault' logic correctly
                  // For simplicity in mock, let's assume userService handles the heavy lifting, we just need to append or refresh.
                  // A better approach with the mock is to re-read addresses from returned value if possible, or assume logic.
                  // Let's manually handle the 'isDefault' logic for local state update:
                  let currentAddresses = [...(currentUser.addresses || [])];
                  if (savedAddress.isDefault) {
                      currentAddresses = currentAddresses.map(a => ({ ...a, isDefault: false }));
                      currentAddresses.unshift(savedAddress);
                  } else {
                      currentAddresses.push(savedAddress);
                  }

                  set({ 
                      user: { 
                          ...currentUser, 
                          addresses: currentAddresses
                      } 
                  });
                  useUIStore.getState().addNotification({ type: 'success', message: 'Alamat tersimpan ke akun Anda.' });
              }
          } catch (err) {
              console.error('Gagal menyimpan alamat', err);
          }
      },

      deleteUserAddress: async (addressId) => {
          const currentUser = get().user;
          if (!currentUser) return;
          
          try {
              const updatedAddresses = await userService.deleteAddress(currentUser.id, addressId);
              set({ user: { ...currentUser, addresses: updatedAddresses } });
              useUIStore.getState().addNotification({ type: 'success', message: 'Alamat dihapus.' });
          } catch (err) {
              console.error(err);
              useUIStore.getState().addNotification({ type: 'error', message: 'Gagal menghapus alamat.' });
          }
      },

      updateUserAddress: async (address) => {
          const currentUser = get().user;
          if (!currentUser) return;

          try {
              const updatedAddresses = await userService.updateAddress(currentUser.id, address);
              set({ user: { ...currentUser, addresses: updatedAddresses } });
              useUIStore.getState().addNotification({ type: 'success', message: 'Alamat diperbarui.' });
          } catch (err) {
              console.error(err);
              useUIStore.getState().addNotification({ type: 'error', message: 'Gagal memperbarui alamat.' });
          }
      }
    }),
    {
      name: 'sasmeva-auth-storage',
      partialize: (state) => ({ isAuthenticated: state.isAuthenticated, user: state.user }), // Only persist auth state
    }
  )
);