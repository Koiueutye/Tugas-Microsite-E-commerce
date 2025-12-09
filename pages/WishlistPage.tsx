import React from 'react';
import { useWishlistStore } from '../store/wishlistStore';
import { useUIStore } from '../store/uiStore';
import { Product } from '../types';
import { formatCurrency } from '../lib/utils';
import { XIcon, HeartIcon } from '../components/icons';

const WishlistProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const { setCurrentPage } = useUIStore();
  const { toggleWishlist } = useWishlistStore();

  return (
    <div className="group relative border border-[#D4AF37]/20 p-4 transition-all duration-300 flex flex-col">
      <button 
        onClick={() => toggleWishlist(product)}
        className="absolute top-4 right-4 z-10 text-gray-400 hover:text-white bg-black/50 rounded-full p-1.5 transition-colors"
        aria-label="Remove from Wishlist"
      >
        <XIcon className="w-5 h-5" />
      </button>
      <div 
        className="aspect-square w-full overflow-hidden bg-gray-900 cursor-pointer"
        onClick={() => setCurrentPage('product', product.id)}
      >
        <img
          src={product.images[0]}
          alt={product.name}
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="mt-4 flex flex-col flex-grow">
          <h3 
            className="text-md text-gray-200 cursor-pointer hover:text-[#D4AF37]"
            onClick={() => setCurrentPage('product', product.id)}
          >
            {product.name}
          </h3>
          <p className="mt-1 text-lg font-medium text-[#D4AF37]">{formatCurrency(product.price)}</p>
      </div>
    </div>
  );
};


export const WishlistPage: React.FC = () => {
  const { items } = useWishlistStore();
  const { setCurrentPage } = useUIStore();

  return (
    <div className="bg-[#0A0A0A]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 min-h-[60vh]">
        <div className="text-center py-12">
            <h1 className="font-serif text-[40px] font-semibold text-[#D4AF37]">Wishlist Saya</h1>
            <p className="mt-4 max-w-2xl mx-auto text-gray-300">Koleksi harta karun Sasméva pilihan Anda.</p>
        </div>
        
        {items.length > 0 ? (
            <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
                {items.map((product) => (
                    <WishlistProductCard key={product.id} product={product} />
                ))}
            </div>
        ) : (
            <div className="text-center py-20 flex flex-col items-center">
                <HeartIcon className="w-24 h-24 text-[#D4AF37]/20 mb-6" />
                <h2 className="font-serif text-2xl text-white">Wishlist Anda Kosong</h2>
                <p className="text-gray-400 mt-2">Temukan karya yang Anda sukai dan tambahkan ke wishlist.</p>
                <button 
                    onClick={() => setCurrentPage('collections', 'all')} 
                    className="mt-8 px-8 py-3 border border-[#D4AF37] text-[#D4AF37] font-semibold tracking-widest uppercase text-sm hover:bg-[#D4AF37] hover:text-black transition-all duration-300"
                >
                    Jelajahi Koleksi
                </button>
            </div>
        )}
      </div>
    </div>
  );
};