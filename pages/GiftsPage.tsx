
import React, { useMemo } from 'react';
import { products } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { useUIStore } from '../store/uiStore';
import { IMAGES } from '../data/images';

interface GiftsPageProps {
  filter: string; // 'all', 'gift-her', 'gift-him', 'anniversary', 'birthday'
}

export const GiftsPage: React.FC<GiftsPageProps> = ({ filter }) => {
  const { setCurrentPage } = useUIStore();

  const giftProducts = useMemo(() => {
      if (!filter || filter === 'all') return products.filter(p => p.tags && p.tags.length > 0);
      return products.filter(p => p.tags && p.tags.includes(filter));
  }, [filter]);

  const titles: Record<string, string> = {
      'all': 'Seni Memberi Hadiah',
      'gift-her': 'Hadiah Untuk Wanita',
      'gift-him': 'Hadiah Untuk Pria',
      'anniversary': 'Hadiah Anniversary',
      'birthday': 'Hadiah Ulang Tahun',
      'personalized': 'Hadiah Personal'
  };

  const activeTitle = titles[filter] || titles['all'];

  return (
    <div className="bg-[#0A0A0A] animate-fade-in">
      {/* Hero Section - Centralized Image */}
      <div className="relative h-[50vh] flex items-center justify-center text-white text-center bg-black overflow-hidden">
        <div className="absolute inset-0 w-full h-full">
            <img 
                src={IMAGES.hero.gifts} 
                alt="Gifts Hero" 
                className="w-full h-full object-cover opacity-50"
                loading="eager"
            />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-black/30 to-[#0A0A0A]/40"></div>
        <div className="relative z-10 px-4 max-w-4xl mx-auto">
          <p className="text-[#D4AF37] tracking-[0.2em] uppercase text-sm mb-4 font-medium drop-shadow-md">Dikurasi dengan Cinta</p>
          <h1 className="font-serif text-5xl md:text-6xl font-semibold tracking-wider text-white mb-6 drop-shadow-2xl">{activeTitle}</h1>
        </div>
      </div>

      {/* Gift Filters */}
      <div className="container mx-auto px-4 -mt-8 relative z-20 mb-16">
        <div className="bg-[#1A1A1A] border border-gray-800 p-4 md:p-8 shadow-2xl">
             <div className="flex flex-wrap justify-center gap-4 md:gap-8">
                 {[
                     { id: 'gift-her', label: 'Untuk Wanita' },
                     { id: 'gift-him', label: 'Untuk Pria' },
                     { id: 'anniversary', label: 'Anniversary' },
                     { id: 'birthday', label: 'Ulang Tahun' },
                 ].map(opt => (
                     <button 
                        key={opt.id}
                        onClick={() => setCurrentPage('gifts', opt.id)}
                        className={`text-sm uppercase tracking-widest transition-all ${filter === opt.id ? 'text-[#D4AF37] font-bold border-b border-[#D4AF37]' : 'text-gray-400 hover:text-white'}`}
                     >
                         {opt.label}
                     </button>
                 ))}
                  <button 
                        onClick={() => setCurrentPage('gifts', 'all')}
                        className={`text-sm uppercase tracking-widest transition-all ${filter === 'all' ? 'text-[#D4AF37] font-bold border-b border-[#D4AF37]' : 'text-gray-400 hover:text-white'}`}
                     >
                         Lihat Semua
                     </button>
             </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-24">
         <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
          {giftProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        {giftProducts.length === 0 && (
             <div className="text-center py-20 text-gray-500">
                <p>Tidak ada hadiah khusus yang ditemukan untuk pilihan ini.</p>
                <button onClick={() => setCurrentPage('gifts', 'all')} className="mt-4 text-[#D4AF37] underline">Jelajahi semua hadiah</button>
            </div>
        )}
      </div>
    </div>
  );
};
