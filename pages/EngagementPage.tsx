
import React, { useMemo } from 'react';
import { products } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { useUIStore } from '../store/uiStore';
import { IMAGES } from '../data/images';

interface EngagementPageProps {
    subCategory: string;
}

export const EngagementPage: React.FC<EngagementPageProps> = ({ subCategory }) => {
    const { setCurrentPage } = useUIStore();

    const filteredProducts = useMemo(() => {
        if (subCategory === 'all') return products.filter(p => p.category === 'Cincin Tunangan' || p.category === 'Cincin Pasangan' || p.category === 'Cincin Tunangan Custom');
        return products.filter(p => p.category === subCategory);
    }, [subCategory]);

    const title = subCategory === 'all' ? 'Pertunangan & Pernikahan' : subCategory;

    return (
        <div className="bg-[#0A0A0A] animate-fade-in">
             {/* Hero Section - Centralized Image */}
             <div className="relative h-[50vh] flex items-center justify-center text-white text-center bg-black overflow-hidden">
                <div className="absolute inset-0 w-full h-full">
                    <img 
                        src={IMAGES.hero.engagement} 
                        alt="Engagement Rings" 
                        className="w-full h-full object-cover opacity-60"
                        loading="eager"
                    />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-black/30 to-[#0A0A0A]/40"></div>
                <div className="relative z-10 px-4 max-w-4xl mx-auto">
                  <p className="text-[#D4AF37] tracking-[0.2em] uppercase text-sm mb-4 font-medium drop-shadow-md">Keabadian Dimulai Di Sini</p>
                  <h1 className="font-serif text-5xl md:text-6xl font-semibold tracking-wider text-white mb-6 drop-shadow-2xl">{title}</h1>
                  <p className="text-lg text-gray-100 drop-shadow-md font-light">Rayakan cinta Anda dengan simbol komitmen abadi yang dibuat dengan sempurna.</p>
                </div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
                 {/* Category Filter */}
                <div className="flex flex-wrap justify-center gap-6 mb-16">
                     <button 
                        onClick={() => setCurrentPage('engagement', 'all')}
                        className={`text-sm uppercase tracking-widest transition-all ${subCategory === 'all' ? 'text-[#D4AF37] font-bold border-b border-[#D4AF37]' : 'text-gray-400 hover:text-white'}`}
                     >
                         Lihat Semua
                     </button>
                     {['Cincin Tunangan', 'Cincin Pasangan', 'Cincin Tunangan Custom'].map(cat => (
                         <button 
                            key={cat}
                            onClick={() => setCurrentPage('engagement', cat)}
                            className={`text-sm uppercase tracking-widest transition-all ${subCategory === cat ? 'text-[#D4AF37] font-bold border-b border-[#D4AF37]' : 'text-gray-400 hover:text-white'}`}
                         >
                             {cat}
                         </button>
                     ))}
                </div>

                 <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
                    {filteredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>

                {filteredProducts.length === 0 && (
                     <div className="text-center py-20 text-gray-500">
                        <p>Belum ada produk dalam kategori ini.</p>
                        <button onClick={() => setCurrentPage('engagement', 'all')} className="mt-4 text-[#D4AF37] underline">Lihat semua koleksi</button>
                    </div>
                )}
            </div>
        </div>
    );
};
