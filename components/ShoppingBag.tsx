import React from 'react';
import { useCartStore } from '../store/cartStore';
import { useUIStore } from '../store/uiStore';
import { useAuthStore } from '../store/authStore';
import { formatCurrency } from '../lib/utils';
import { XIcon, PlusIcon, MinusIcon, Trash2Icon } from './icons';

export const ShoppingBag: React.FC = () => {
  const { isCartOpen, closeCart, setCurrentPage, openLoginModal } = useUIStore();
  const { items, totalPrice, totalItems, updateQuantity, removeFromCart } = useCartStore();
  const { isAuthenticated } = useAuthStore();

  const handleCheckout = () => {
    if (!isAuthenticated) {
      openLoginModal();
      closeCart();
    } else {
      setCurrentPage('checkout');
      closeCart();
    }
  };

  return (
    <>
      <div 
        className={`fixed inset-0 bg-black/60 z-50 transition-opacity duration-500 ${isCartOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={closeCart}
      />
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-[#0A0A0A] border-l border-gray-800 shadow-2xl z-50 transform transition-transform duration-500 ease-in-out ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-6 border-b border-gray-800">
            <h2 className="font-serif text-2xl text-[#D4AF37]">Tas Belanja ({totalItems})</h2>
            <button onClick={closeCart} className="text-gray-400 hover:text-white">
              <XIcon />
            </button>
          </div>

          {items.length === 0 ? (
            <div className="flex-grow flex flex-col items-center justify-center text-center p-6">
                <p className="text-gray-400">Tas belanja Anda kosong.</p>
                <button onClick={() => {closeCart(); setCurrentPage('collections', 'all')}} className="mt-4 px-6 py-2 border border-[#D4AF37] text-[#D4AF37] text-sm font-semibold tracking-wider uppercase hover:bg-[#D4AF37] hover:text-black transition-all duration-300">
                    Lanjut Berbelanja
                </button>
            </div>
          ) : (
            <div className="flex-grow overflow-y-auto p-6">
              <ul className="space-y-6">
                {items.map(item => (
                  <li key={item.id} className="flex space-x-4">
                    <div className="w-24 h-24 bg-black flex-shrink-0">
                      <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-grow">
                      <h3 className="text-md font-medium text-gray-200">{item.name}</h3>
                      <p className="text-sm text-gray-400">Ukuran: {item.size}</p>
                      <p className="text-md text-[#D4AF37] mt-1">{formatCurrency(item.price)}</p>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center border border-gray-700">
                          <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-1.5 text-gray-400 hover:text-white"><MinusIcon className="w-4 h-4" /></button>
                          <span className="px-3 text-sm">{item.quantity}</span>
                           <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-1.5 text-gray-400 hover:text-white"><PlusIcon className="w-4 h-4" /></button>
                        </div>
                         <button onClick={() => removeFromCart(item.id)} className="text-gray-500 hover:text-red-500 transition-colors">
                            <Trash2Icon className="w-5 h-5"/>
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {items.length > 0 && (
            <div className="p-6 border-t border-gray-800 bg-black">
              <div className="flex justify-between text-lg">
                <span className="text-gray-300">Subtotal</span>
                <span className="font-semibold text-[#D4AF37]">{formatCurrency(totalPrice)}</span>
              </div>
              <p className="text-xs text-gray-500 mt-2">Pengiriman & pajak dihitung saat checkout.</p>
              <button 
                onClick={handleCheckout}
                className="w-full mt-4 bg-[#D4AF37] text-black py-3 text-md font-bold tracking-wider uppercase hover:bg-[#C5A572] transition-colors"
              >
                Lanjut ke Pembayaran
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};