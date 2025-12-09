

import React from 'react';
import { useUIStore } from '../store/uiStore';
import { products, categories } from '../data/products';
import { formatCurrency } from '../lib/utils';
import { Product } from '../types';
import { IMAGES } from '../data/images';

// Use images from centralized file
const categoryImages: Record<string, string> = {
    'Cincin': IMAGES.categories.rings,
    'Anting': IMAGES.categories.earrings,
    'Kalung & Liontin': IMAGES.categories.necklaces,
    'Gelang': IMAGES.categories.bracelets,
    'Jam Tangan': IMAGES.categories.watches,
    'Perhiasan Mewah': IMAGES.categories.luxury,
    'Cincin Tunangan': IMAGES.categories.engagement,
    'Cincin Pasangan': IMAGES.categories.couple,
    'Cincin Tunangan Custom': IMAGES.categories.custom
};

const Hero: React.FC = () => (
  <div className="relative h-screen flex items-center justify-center text-white text-center bg-black overflow-hidden">
    {/* Hero Background Image - Centralized */}
    <div className="absolute inset-0 w-full h-full">
        <img 
            src={IMAGES.hero.home}
            alt="Pasangan Elegan Merayakan Cinta Abadi" 
            className="w-full h-full object-cover opacity-70"
            loading="eager" 
        />
    </div>
    
    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/60"></div>
    <div className="relative z-10 px-4 animate-fade-in max-w-5xl mx-auto">
      <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-semibold tracking-wider text-white drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)] leading-tight">
        Ikatan Cinta yang Abadi
      </h1>
      <p className="mt-8 text-lg md:text-2xl text-gray-100 max-w-3xl mx-auto drop-shadow-md font-light tracking-wide leading-relaxed">
        Rayakan penyatuan dua jiwa dengan kemewahan yang tak lekang oleh waktu. Setiap detail Sasméva dirancang untuk menceritakan kisah Anda yang paling berharga.
      </p>
      <div className="mt-12 flex flex-col sm:flex-row gap-6 justify-center items-center">
        <button 
            onClick={() => useUIStore.getState().setCurrentPage('engagement', 'all')}
            className="px-10 py-4 bg-[#D4AF37] text-black font-bold tracking-[0.15em] uppercase text-sm hover:bg-[#F0C96A] transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.3)] min-w-[200px]"
        >
            Jelajahi Koleksi Cincin
        </button>
        <button 
            onClick={() => useUIStore.getState().setCurrentPage('collections', 'all')}
            className="px-10 py-4 border border-white text-white font-bold tracking-[0.15em] uppercase text-sm hover:bg-white hover:text-black transition-all duration-300 backdrop-blur-sm bg-black/20 min-w-[200px]"
        >
            Lihat Semua Karya
        </button>
      </div>
    </div>
  </div>
);

const FeaturedCollection: React.FC<{product: Product}> = ({product}) => {
    const { setCurrentPage } = useUIStore();
    return (
        <div className="group relative cursor-pointer overflow-hidden bg-gray-900 border border-gray-800" onClick={() => setCurrentPage('product', product.id)}>
            <img 
                src={product.images[0]} 
                alt={product.name} 
                className="w-full h-[600px] object-cover transition-transform duration-[1.5s] ease-in-out group-hover:scale-110 opacity-80 group-hover:opacity-100" 
                loading="lazy" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90 transition-all duration-300"></div>
            <div className="absolute bottom-10 left-8 text-white z-10 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                <p className="text-sm text-[#D4AF37] tracking-[0.2em] uppercase mb-3 font-medium">{product.collection}</p>
                <h3 className="font-serif text-4xl drop-shadow-md mb-2">{product.name}</h3>
                <p className="text-gray-300 text-sm tracking-wide opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">Temukan Keindahan &rarr;</p>
            </div>
        </div>
    );
}

const CategoryGrid: React.FC = () => {
    const { setCurrentPage } = useUIStore();
    return (
        <div className="py-32 bg-black relative">
            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-20">
                    <span className="text-[#D4AF37] text-sm uppercase tracking-[0.2em] font-medium">Kurasi Eksklusif</span>
                    <h2 className="font-serif text-4xl md:text-5xl font-medium text-white mt-4 tracking-wide">Kategori Pilihan</h2>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
                    {categories.filter(c => c !== 'Cincin Tunangan Custom' && c !== 'Cincin Pasangan' && c !== 'Cincin Tunangan').map(category => (
                        <div key={category} className="text-center group cursor-pointer relative" onClick={() => setCurrentPage('collections', category)}>
                            <div className="aspect-[3/4] bg-gray-900 border border-gray-800 flex items-center justify-center overflow-hidden relative">
                                <div className="absolute inset-0 bg-black/30 group-hover:bg-transparent transition-all duration-700 z-10"></div>
                                <img 
                                    src={categoryImages[category]} 
                                    alt={category} 
                                    className="w-full h-full object-cover transition-transform duration-[1.2s] group-hover:scale-110 opacity-90 group-hover:opacity-100"
                                    loading="lazy"
                                    onError={(e) => {
                                        const target = e.target as HTMLImageElement;
                                        // Fallback if image fails
                                        target.src = "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=800&q=80";
                                        target.onerror = null;
                                    }}
                                />
                                <div className="absolute inset-0 flex items-center justify-center z-20">
                                    <h3 className="text-xl md:text-2xl font-serif text-white tracking-wider group-hover:scale-110 transition-transform duration-500 drop-shadow-lg">{category}</h3>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
};

const NewArrivals: React.FC = () => {
    const { setCurrentPage } = useUIStore();
    const newProducts = products.slice(0, 4);

    return (
        <div className="py-24 bg-[#0A0A0A] border-t border-gray-900">
            <div className="container mx-auto px-4">
                 <div className="flex justify-between items-end mb-16 px-2">
                    <div>
                        <h2 className="font-serif text-3xl md:text-4xl font-medium text-white tracking-wide">Koleksi Terbaru</h2>
                        <p className="text-gray-500 mt-2 font-light">Karya terbaru dari atelier kami.</p>
                    </div>
                    <button 
                        onClick={() => useUIStore.getState().setCurrentPage('collections', 'all')}
                        className="hidden md:block text-[#D4AF37] text-sm uppercase tracking-widest hover:text-white transition-colors"
                    >
                        Lihat Semua
                    </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
                    {newProducts.map(product => (
                        <div key={product.id} className="group text-center cursor-pointer" onClick={() => setCurrentPage('product', product.id)}>
                            <div className="bg-black aspect-square overflow-hidden border border-gray-800 relative mb-6">
                                <img 
                                    src={product.images[0]} 
                                    alt={product.name} 
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 opacity-90 group-hover:opacity-100"
                                    loading="lazy"
                                />
                                <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                     <span className="text-xs text-[#D4AF37] uppercase tracking-widest">Lihat Detail</span>
                                </div>
                            </div>
                            <h3 className="text-lg font-medium text-gray-200 group-hover:text-[#D4AF37] transition-colors font-serif tracking-wide">{product.name}</h3>
                            <p className="text-[#D4AF37] mt-2 font-light">{formatCurrency(product.price)}</p>
                        </div>
                    ))}
                </div>
                 <button 
                    onClick={() => useUIStore.getState().setCurrentPage('collections', 'all')}
                    className="md:hidden w-full mt-12 py-3 border border-gray-700 text-gray-300 text-sm uppercase tracking-widest"
                >
                    Lihat Semua
                </button>
            </div>
        </div>
    )
}


export const HomePage: React.FC = () => {
  return (
    <div className="animate-fade-in">
      <Hero />
      <div className="bg-[#050505] relative z-20 -mt-20 pt-20"> {/* Negative margin to blend hero */}
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 -mt-20 md:-mt-32 relative z-30 pb-24">
            <FeaturedCollection product={products[0]} />
            <FeaturedCollection product={products[1]} />
        </div>
      </div>
      <CategoryGrid />
      <NewArrivals />
    </div>
  );
};
