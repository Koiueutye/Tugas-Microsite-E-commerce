
import React, { useMemo } from 'react';
import { products, categories } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { useUIStore } from '../store/uiStore';

interface JewelryPageProps {
  category: string; // 'all', 'Rings', 'Earrings', etc.
}

export const JewelryPage: React.FC<JewelryPageProps> = ({ category }) => {
  const { setCurrentPage } = useUIStore();

  const filteredProducts = useMemo(() => {
      if (category === 'all') return products.filter(p => p.category !== 'Cincin Tunangan' && p.category !== 'Cincin Pasangan' && p.category !== 'Cincin Tunangan Custom'); // Exclude engagement rings from general jewelry
      if (category === 'Gold Series') return products.filter(p => p.tags.includes('gold-series'));
      if (category === 'Silver Series') return products.filter(p => p.tags.includes('silver-series'));
      return products.filter(product => product.category === category);
  }, [category]);

  const title = category === 'all' ? 'Perhiasan Mewah' : (category === 'Gold Series' ? 'Seri Emas' : (category === 'Silver Series' ? 'Seri Perak' : category));
  const description = "Temukan berbagai macam perhiasan buatan tangan kami, memadukan seni tradisional Indonesia dengan keanggunan modern.";

  return (
    <div className="bg-[#0A0A0A] animate-fade-in">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-12">
            <h1 className="font-serif text-[40px] font-semibold text-[#D4AF37]">{title}</h1>
            <p className="mt-4 max-w-2xl mx-auto text-gray-300">{description}</p>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
            <button 
                onClick={() => setCurrentPage('jewelry', 'all')}
                className={`px-4 py-2 text-sm uppercase tracking-wider border transition-colors ${category === 'all' ? 'border-[#D4AF37] text-[#D4AF37]' : 'border-gray-800 text-gray-500 hover:border-gray-600'}`}
            >
                Semua Perhiasan
            </button>
            {categories.filter(c => c !== 'Cincin Tunangan' && c !== 'Cincin Pasangan' && c !== 'Cincin Tunangan Custom').map(cat => (
                <button 
                    key={cat}
                    onClick={() => setCurrentPage('jewelry', cat)}
                    className={`px-4 py-2 text-sm uppercase tracking-wider border transition-colors ${category === cat ? 'border-[#D4AF37] text-[#D4AF37]' : 'border-gray-800 text-gray-500 hover:border-gray-600'}`}
                >
                    {cat}
                </button>
            ))}
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
             <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
                {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        ) : (
            <div className="text-center py-20 text-gray-500">
                <p>Tidak ada produk ditemukan dalam kategori ini.</p>
                <button onClick={() => setCurrentPage('jewelry', 'all')} className="mt-4 text-[#D4AF37] underline">Lihat semua perhiasan</button>
            </div>
        )}
      </div>
    </div>
  );
};
