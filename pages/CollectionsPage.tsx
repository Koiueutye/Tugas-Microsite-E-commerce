
import React, { useMemo } from 'react';
import { products, collections } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { useUIStore } from '../store/uiStore';
import { IMAGES } from '../data/images';

interface CollectionsPageProps {
  collectionId: string;
}

export const CollectionsPage: React.FC<CollectionsPageProps> = ({ collectionId }) => {
  const { setCurrentPage } = useUIStore();

  const filteredProducts = useMemo(() => {
    if (collectionId === 'all') return products;
    
    let items = products.filter(product => product.collection === collectionId || product.category === collectionId);

    // Remove Solitaire Engagement Ring (id: '6') from Koleksi Pernikahan view as requested
    if (collectionId === 'Koleksi Pernikahan') {
        items = items.filter(p => p.id !== '6');
    }

    return items;
  }, [collectionId]);

  // Use centralized IMAGES
  const collectionDetails: Record<string, { desc: string, image: string }> = {
      'Koleksi Minimalis': { desc: 'Keindahan dalam kesederhanaan. Garis bersih dan elegan yang bersahaja untuk minimalis modern.', image: IMAGES.collections.minimalist },
      'Warisan Kerajaan': { desc: 'Terinspirasi oleh kemegahan keraton Jawa kuno. Berani, rumit, dan agung.', image: IMAGES.collections.royal },
      'Kemewahan Sehari-hari': { desc: 'Tingkatkan gaya harian Anda dengan perhiasan yang dirancang untuk dipakai, dicintai, dan dijalani.', image: IMAGES.collections.everyday },
      'Koleksi Pernikahan': { desc: 'Untuk awal keabadian Anda. Simbol cinta dan komitmen yang tak lekang oleh waktu.', image: IMAGES.collections.wedding },
      'Emas Perayaan': { desc: 'Perhiasan emas 22k yang bersinar, dibuat untuk perayaan, pernikahan, dan upacara budaya.', image: IMAGES.collections.festive },
      'Karya Signature': { desc: 'Puncak keahlian Sasméva. Desain ikonik yang mendefinisikan warisan kami.', image: IMAGES.collections.signature }
  };

  const currentDetail = collectionDetails[collectionId] || { desc: 'Jelajahi pilihan perhiasan mewah buatan tangan kami yang sangat indah.', image: IMAGES.collections.default };

  return (
    <div className="bg-[#0A0A0A] animate-fade-in">
       
       {/* Collection Hero */}
       <div className="relative w-full h-[40vh] lg:h-[50vh] overflow-hidden bg-black">
            <img 
                src={currentDetail.image} 
                alt={collectionId} 
                className="w-full h-full object-cover opacity-60" 
                loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-black/40 to-transparent flex items-end pb-12 justify-center">
                 <div className="text-center px-4">
                    <h1 className="font-serif text-4xl md:text-6xl text-[#D4AF37] mb-4 drop-shadow-lg">{collectionId === 'all' ? 'Koleksi' : collectionId}</h1>
                    <p className="text-gray-100 max-w-2xl mx-auto text-lg drop-shadow-md font-light">{currentDetail.desc}</p>
                 </div>
            </div>
       </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Collection Selector */}
        <div className="mb-16 overflow-x-auto pb-4 custom-scrollbar">
            <div className="flex space-x-8 min-w-max px-4 justify-center">
                 <button 
                    onClick={() => setCurrentPage('collections', 'all')}
                    className={`text-sm uppercase tracking-widest transition-colors ${collectionId === 'all' ? 'text-[#D4AF37] border-b border-[#D4AF37]' : 'text-gray-500 hover:text-white'}`}
                >
                    Lihat Semua
                </button>
                {collections.map(col => (
                     <button 
                        key={col}
                        onClick={() => setCurrentPage('collections', col)}
                        className={`text-sm uppercase tracking-widest transition-colors ${collectionId === col ? 'text-[#D4AF37] border-b border-[#D4AF37]' : 'text-gray-500 hover:text-white'}`}
                    >
                        {col}
                    </button>
                ))}
            </div>
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};
