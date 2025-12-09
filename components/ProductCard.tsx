
import React from 'react';
import { Product } from '../types';
import { useUIStore } from '../store/uiStore';
import { useWishlistStore } from '../store/wishlistStore';
import { HeartIcon, HeartIconFilled } from './icons';
import { formatCurrency } from '../lib/utils';
import { IMAGES } from '../data/images';

export const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const { setCurrentPage } = useUIStore();
  const { isWishlisted, toggleWishlist } = useWishlistStore();
  const wishlisted = isWishlisted(product.id);

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <div 
        className="group relative cursor-pointer" 
        onClick={() => setCurrentPage('product', product.id)}
    >
      {/* Single Image Container with Zoom Effect */}
      <div className="aspect-[4/5] w-full overflow-hidden bg-gray-900 border border-gray-800 relative">
        {/* Only displaying the first image (Hero shot) */}
        <img
          src={product.images[0]} 
          alt={product.name}
          className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            // Fallback to a safe, generic luxury jewelry image
            target.src = "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=800&q=80";
            target.onerror = null; // Prevent infinite loop
          }}
        />
        
        {/* Wishlist Button */}
        <button
          aria-label="Toggle Wishlist"
          onClick={handleWishlistToggle}
          className="absolute top-3 right-3 text-white bg-black/40 backdrop-blur-[2px] rounded-full p-2 hover:bg-[#D4AF37] hover:text-black transition-all duration-300 z-30 opacity-0 group-hover:opacity-100 translate-y-[-10px] group-hover:translate-y-0"
        >
          {wishlisted ? <HeartIconFilled className="w-5 h-5"/> : <HeartIcon className="w-5 h-5" />}
        </button>
      </div>

      <div className="mt-5 text-center">
        <h3 className="font-serif text-lg text-gray-200 tracking-wide group-hover:text-[#D4AF37] transition-colors duration-300">{product.name}</h3>
        <p className="text-xs text-gray-500 uppercase tracking-widest mt-1 mb-2">{product.collection}</p>
        <p className="text-md font-medium text-[#D4AF37]">{formatCurrency(product.price)}</p>
      </div>
    </div>
  );
};
