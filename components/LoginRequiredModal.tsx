import React from 'react';
import { useUIStore } from '../store/uiStore';
import { LockIcon, XIcon } from './icons';

export const LoginRequiredModal: React.FC = () => {
  const { isLoginModalOpen, closeLoginModal, setCurrentPage } = useUIStore();

  if (!isLoginModalOpen) return null;

  const handleGoToAccount = () => {
    setCurrentPage('account');
    closeLoginModal();
  };

  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-[#0A0A0A] border-2 border-[#D4AF37]/50 rounded-lg shadow-2xl w-full max-w-md text-center p-8 relative animate-fade-in">
        <button onClick={closeLoginModal} className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors">
            <XIcon />
        </button>
        <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full border-2 border-[#D4AF37]">
          <LockIcon className="h-8 w-8 text-[#D4AF37]" />
        </div>
        <h3 className="mt-5 font-serif text-3xl text-white">Masuk Diperlukan</h3>
        <p className="mt-2 text-gray-400">Silakan masuk untuk menyelesaikan pembelian Anda dan nikmati pengalaman checkout yang lancar.</p>
        <div className="mt-8 space-y-4">
            <button
                onClick={handleGoToAccount}
                className="w-full bg-[#D4AF37] text-black py-3 text-md font-bold tracking-wider uppercase hover:bg-[#C5A572] transition-colors"
            >
                Buka Akun Saya
            </button>
            <button
                onClick={closeLoginModal}
                className="w-full border border-gray-600 text-gray-200 py-3 text-md font-bold tracking-wider uppercase hover:border-[#D4AF37] transition-colors"
            >
                Lanjut Berbelanja
            </button>
        </div>
      </div>
    </div>
  );
};