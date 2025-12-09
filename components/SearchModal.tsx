import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useUIStore } from '../store/uiStore';
import { products } from '../data/products';
import { formatCurrency } from '../lib/utils';
import { XIcon, SearchIcon } from './icons';

export const SearchModal: React.FC = () => {
  const { isSearchOpen, closeSearch, setCurrentPage } = useUIStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      // Prevent body scroll when modal is open
      document.body.style.overflow = 'hidden';
      // Focus input after a short delay to allow for animation
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      document.body.style.overflow = 'unset';
      // Optional: Clear query on close, or keep it. Clearing it usually feels cleaner.
      setTimeout(() => setQuery(''), 300);
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isSearchOpen]);

  // Close on Escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
        if (e.key === 'Escape' && isSearchOpen) closeSearch();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isSearchOpen, closeSearch]);

  const filteredProducts = useMemo(() => {
    if (!query) return [];
    const lowerQuery = query.toLowerCase();
    return products.filter(p =>
      p.name.toLowerCase().includes(lowerQuery) ||
      p.collection.toLowerCase().includes(lowerQuery) ||
      p.category.toLowerCase().includes(lowerQuery) ||
      p.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
    ).slice(0, 6); // Limit to 6 results for design balance
  }, [query]);

  const handleProductClick = (productId: string) => {
    setCurrentPage('product', productId);
    // closeSearch is handled by setCurrentPage in store, but let's be explicit if needed
    closeSearch();
  };

  const handleCategoryClick = (cat: string) => {
    setCurrentPage('jewelry', cat);
    closeSearch();
  };

  const handleQuickLink = (page: any, payload: string) => {
      setCurrentPage(page, payload);
      closeSearch();
  };

  if (!isSearchOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] bg-[#0A0A0A]/98 backdrop-blur-md animate-fade-in flex flex-col">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-8 h-full flex flex-col">
        {/* Modal Header / Close */}
        <div className="flex justify-end mb-8">
          <button 
            onClick={closeSearch} 
            className="group flex items-center text-gray-400 hover:text-[#D4AF37] transition-colors"
            aria-label="Tutup Pencarian"
          >
            <span className="mr-3 text-xs uppercase tracking-widest font-medium hidden sm:block group-hover:mr-4 transition-all duration-300">Tutup</span>
            <div className="border border-gray-700 rounded-full p-2 group-hover:border-[#D4AF37] transition-colors">
                <XIcon className="w-5 h-5" />
            </div>
          </button>
        </div>

        {/* Search Input Section */}
        <div className="max-w-4xl mx-auto w-full flex-shrink-0">
          <div className="relative flex items-center border-b border-gray-800 focus-within:border-[#D4AF37] transition-colors duration-500 pb-4">
            <SearchIcon className="w-8 h-8 text-gray-600 mr-6" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari perhiasan, koleksi..."
              className="w-full bg-transparent text-2xl md:text-5xl font-serif text-[#FAF9F6] placeholder-gray-700 outline-none h-16 md:h-20"
            />
          </div>
        </div>

        {/* Dynamic Content Area */}
        <div className="max-w-4xl mx-auto w-full mt-12 flex-grow overflow-y-auto pb-12 scrollbar-hide">
            {query ? (
                // SEARCH RESULTS VIEW
                <div className="animate-fade-in">
                    {filteredProducts.length > 0 ? (
                        <>
                            <div className="flex items-center justify-between mb-8">
                                <h3 className="text-xs uppercase tracking-widest text-[#D4AF37]">
                                    {filteredProducts.length} Hasil Ditemukan
                                </h3>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {filteredProducts.map(product => (
                                    <div
                                        key={product.id}
                                        onClick={() => handleProductClick(product.id)}
                                        className="group flex items-start p-4 border border-transparent hover:border-[#D4AF37]/30 hover:bg-white/5 rounded-sm cursor-pointer transition-all duration-300"
                                    >
                                        <div className="w-24 h-24 bg-gray-900 flex-shrink-0 overflow-hidden border border-gray-800 group-hover:border-[#D4AF37]/50 transition-colors">
                                            <img 
                                                src={product.images[0]} 
                                                alt={product.name} 
                                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                                            />
                                        </div>
                                        <div className="ml-6 flex flex-col justify-center h-24">
                                            <h4 className="font-serif text-xl text-gray-200 group-hover:text-[#D4AF37] transition-colors">{product.name}</h4>
                                            <p className="text-xs text-gray-500 uppercase tracking-wider mt-1">{product.collection}</p>
                                            <p className="text-[#D4AF37] mt-2 text-sm font-medium">{formatCurrency(product.price)}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </>
                    ) : (
                         <div className="text-center py-20">
                            <p className="font-serif text-2xl text-gray-500">Tidak ada hasil untuk "{query}"</p>
                            <p className="text-gray-600 mt-2 text-sm uppercase tracking-wide">Silakan coba ejaan atau kata kunci lain.</p>
                        </div>
                    )}
                </div>
            ) : (
                // DEFAULT SUGGESTIONS VIEW
                <div className="grid md:grid-cols-2 gap-16 animate-fade-in delay-100">
                    {/* Top Categories */}
                    <div>
                         <h3 className="text-xs uppercase tracking-[0.2em] text-[#D4AF37] mb-8 border-b border-gray-800 pb-4">Kategori Teratas</h3>
                         <div className="grid grid-cols-2 gap-y-4 gap-x-8">
                             {['Cincin', 'Kalung & Liontin', 'Gelang', 'Anting', 'Jam Tangan', 'Cincin Tunangan'].map(cat => (
                                 <button
                                    key={cat}
                                    onClick={() => handleCategoryClick(cat === 'Cincin Tunangan' ? 'all' : cat)}
                                    className="text-left text-gray-400 hover:text-white hover:translate-x-1 transition-all duration-300 py-2 text-lg font-serif"
                                 >
                                     {cat}
                                 </button>
                             ))}
                         </div>
                    </div>

                    {/* Trending & Gifts */}
                    <div>
                        <h3 className="text-xs uppercase tracking-[0.2em] text-[#D4AF37] mb-8 border-b border-gray-800 pb-4">Hadiah Populer</h3>
                        <div className="space-y-2">
                             {[
                                 { label: 'Hadiah Anniversary', page: 'gifts', payload: 'anniversary' },
                                 { label: 'Hadiah untuk Pria', page: 'gifts', payload: 'gift-him' },
                                 { label: 'Hadiah untuk Wanita', page: 'gifts', payload: 'gift-her' },
                                 { label: 'Koleksi Pernikahan', page: 'collections', payload: 'Koleksi Pernikahan' }
                             ].map(item => (
                                 <button
                                     key={item.label}
                                     onClick={() => handleQuickLink(item.page, item.payload)}
                                     className="block w-full text-left group py-3 border-b border-gray-900 hover:border-gray-800 transition-colors"
                                 >
                                     <div className="flex items-center justify-between text-gray-300 group-hover:text-white transition-colors">
                                         <span className="font-serif text-xl">{item.label}</span>
                                         <span className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 text-[#D4AF37] transition-all duration-300 text-lg">→</span>
                                     </div>
                                 </button>
                             ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};