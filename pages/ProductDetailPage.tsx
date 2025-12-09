
import React, { useState, useEffect, useRef } from 'react';
import { products } from '../data/products';
import { formatCurrency, cn } from '../lib/utils';
import { useCartStore } from '../store/cartStore';
import { useWishlistStore } from '../store/wishlistStore';
import { useUIStore } from '../store/uiStore';
import { HeartIcon, ChevronDownIcon, ChevronUpIcon, HeartIconFilled, PlusIcon, MinusIcon, XIcon, ArrowLeftIcon } from '../components/icons';
import { SizeGuideModal } from '../components/SizeGuideModal';

interface ProductDetailPageProps {
  productId: string;
}

// --- COMPONENTS ---

const AccordionItem: React.FC<{ title: string; children: React.ReactNode; defaultOpen?: boolean }> = ({ title, children, defaultOpen = false }) => {
    const [isOpen, setIsOpen] = useState(defaultOpen);
    return (
        <div className="border-b border-gray-700">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex justify-between items-center w-full py-4 text-left"
            >
                <span className="text-lg tracking-wider text-gray-200">{title}</span>
                {isOpen ? <ChevronUpIcon className="text-[#D4AF37]" /> : <ChevronDownIcon className="text-[#D4AF37]" />}
            </button>
            {isOpen && <div className="pb-4 text-gray-400 text-sm prose prose-invert max-w-none">{children}</div>}
        </div>
    );
};

// --- SINGLE IMAGE VIEWER COMPONENT ---

const ProductImageViewer: React.FC<{ image: string, productName: string }> = ({ image, productName }) => {
    const [isFullscreen, setIsFullscreen] = useState(false);
    
    // Inline Zoom State (Desktop Hover)
    const [isHovering, setIsHovering] = useState(false);
    const imageContainerRef = useRef<HTMLDivElement>(null);
    const imageRef = useRef<HTMLImageElement>(null);

    // Fullscreen Zoom/Pan State
    const [zoomLevel, setZoomLevel] = useState(1);
    const [panPosition, setPanPosition] = useState({ x: 0, y: 0 });
    const [isDragging, setIsDragging] = useState(false);
    const dragStartRef = useRef({ x: 0, y: 0 });
    
    // Touch/Pinch State
    const touchStartDist = useRef<number>(0);
    const touchStartZoom = useRef<number>(1);

    // Reset states when opening/closing fullscreen
    useEffect(() => {
        if (!isFullscreen) {
            setZoomLevel(1);
            setPanPosition({ x: 0, y: 0 });
        }
    }, [isFullscreen]);

    // --- INLINE HOVER LOGIC (Magnifier) ---
    const handleMouseEnter = () => setIsHovering(true);
    const handleMouseLeave = () => setIsHovering(false);
    
    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!imageContainerRef.current || !imageRef.current) return;
        
        const { left, top, width, height } = imageContainerRef.current.getBoundingClientRect();
        const x = ((e.clientX - left) / width) * 100;
        const y = ((e.clientY - top) / height) * 100;

        // Set transform origin to cursor position for "lens" effect
        imageRef.current.style.transformOrigin = `${x}% ${y}%`;
    };

    // --- FULLSCREEN ZOOM/PAN LOGIC ---

    const handleZoom = (delta: number) => {
        setZoomLevel(prev => {
            const newZoom = Math.min(Math.max(1, prev + delta), 4); // Min 1x, Max 4x
            if (newZoom === 1) setPanPosition({ x: 0, y: 0 }); // Reset pan on zoom out
            return newZoom;
        });
    };

    // Pan (Drag) - Mouse
    const handleMouseDown = (e: React.MouseEvent | React.TouchEvent) => {
        if (zoomLevel > 1) {
            setIsDragging(true);
            const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
            const clientY = 'touches' in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY;
            dragStartRef.current = { x: clientX - panPosition.x, y: clientY - panPosition.y };
        }
    };

    const handleDragMove = (e: React.MouseEvent | React.TouchEvent) => {
        if (isDragging && zoomLevel > 1) {
            e.preventDefault(); // Prevent scrolling while dragging
            const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
            const clientY = 'touches' in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY;
            
            setPanPosition({
                x: clientX - dragStartRef.current.x,
                y: clientY - dragStartRef.current.y
            });
        }
    };

    const handleDragEnd = () => setIsDragging(false);

    // Touch Gestures (Pinch Only - No Swipe Navigation)
    const handleTouchStart = (e: React.TouchEvent) => {
        if (e.touches.length === 2) {
            // Pinch Start
            const dist = Math.hypot(
                e.touches[0].clientX - e.touches[1].clientX,
                e.touches[0].clientY - e.touches[1].clientY
            );
            touchStartDist.current = dist;
            touchStartZoom.current = zoomLevel;
        } else if (e.touches.length === 1) {
            // Drag Start (only for panning if zoomed)
            handleMouseDown(e);
        }
    };

    const handleTouchMove = (e: React.TouchEvent) => {
        if (e.touches.length === 2) {
            // Pinch Zooming
            e.preventDefault();
            const dist = Math.hypot(
                e.touches[0].clientX - e.touches[1].clientX,
                e.touches[0].clientY - e.touches[1].clientY
            );
            const scaleFactor = dist / touchStartDist.current;
            const newZoom = Math.min(Math.max(1, touchStartZoom.current * scaleFactor), 4);
            setZoomLevel(newZoom);
        } else if (e.touches.length === 1) {
            if (zoomLevel > 1) {
                // Pan logic
                handleDragMove(e);
            }
        }
    };

    // Keyboard Support (Escape only)
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (!isFullscreen) return;
            if (e.key === 'Escape') setIsFullscreen(false);
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isFullscreen]);

    return (
        <>
            <div className="w-full h-full">
                {/* Main Image Viewer - Strictly Single Image */}
                <div 
                    className="relative bg-gray-900 border border-[#D4AF37]/20 overflow-hidden cursor-zoom-in group h-[500px] md:h-[600px] lg:h-[700px] w-full"
                    ref={imageContainerRef}
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                    onMouseMove={handleMouseMove}
                    onClick={() => setIsFullscreen(true)}
                >
                    <img 
                        ref={imageRef}
                        src={image} 
                        alt={productName} 
                        className={cn(
                            "w-full h-full object-cover transition-transform duration-100 ease-out origin-center will-change-transform",
                            isHovering ? "scale-[1.5]" : "scale-100"
                        )}
                    />
                </div>
            </div>

            {/* FULLSCREEN MODAL */}
            {isFullscreen && (
                <div className="fixed inset-0 z-[100] bg-black/95 animate-fade-in flex flex-col">
                    
                    {/* Header Controls */}
                    <div className="absolute top-0 left-0 right-0 p-4 flex justify-end items-center z-50 bg-gradient-to-b from-black/80 to-transparent">
                         <div className="flex items-center gap-4">
                             {/* Zoom Controls */}
                             <div className="flex items-center bg-white/10 rounded-full px-2 py-1 border border-white/20">
                                 <button onClick={(e) => { e.stopPropagation(); handleZoom(-0.5); }} className="p-2 hover:text-[#D4AF37] text-white"><MinusIcon className="w-4 h-4"/></button>
                                 <span className="text-xs w-10 text-center text-white select-none">{Math.round(zoomLevel * 100)}%</span>
                                 <button onClick={(e) => { e.stopPropagation(); handleZoom(0.5); }} className="p-2 hover:text-[#D4AF37] text-white"><PlusIcon className="w-4 h-4"/></button>
                             </div>
                             <button 
                                 onClick={() => setIsFullscreen(false)} 
                                 className="p-2 bg-white/10 rounded-full hover:bg-[#D4AF37] hover:text-black text-white transition-colors border border-white/20"
                             >
                                 <XIcon className="w-6 h-6" />
                             </button>
                         </div>
                    </div>

                    {/* Main Canvas */}
                    <div 
                        className="flex-grow flex items-center justify-center overflow-hidden touch-none relative w-full h-full"
                        onMouseDown={handleMouseDown}
                        onMouseMove={handleDragMove}
                        onMouseUp={handleDragEnd}
                        onMouseLeave={handleDragEnd}
                        onTouchStart={handleTouchStart}
                        onTouchMove={handleTouchMove}
                        onTouchEnd={handleDragEnd}
                        onWheel={(e) => {
                             if(e.ctrlKey || Math.abs(e.deltaY) > 0) {
                                handleZoom(e.deltaY > 0 ? -0.2 : 0.2);
                             }
                        }}
                    >   
                        {/* The Image */}
                        <div 
                            style={{ 
                                transform: `scale(${zoomLevel}) translate(${panPosition.x / zoomLevel}px, ${panPosition.y / zoomLevel}px)`,
                                transition: isDragging ? 'none' : 'transform 0.2s ease-out',
                                cursor: zoomLevel > 1 ? (isDragging ? 'grabbing' : 'grab') : 'default'
                            }}
                            className="will-change-transform"
                        >
                            <img 
                                src={image} 
                                alt="Fullscreen view" 
                                className="max-h-[85vh] max-w-[95vw] object-contain select-none pointer-events-none"
                            />
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

// --- HELPER FUNCTION FOR SIZES ---

const getSizeOptions = (category: string) => {
    const cat = category.toLowerCase();
    if (cat.includes('cincin')) {
        return ['5', '6', '7', '8', '9', '10', '11'];
    }
    if (cat.includes('kalung') || cat.includes('liontin')) {
        return ['40cm', '45cm', '50cm', '60cm'];
    }
    if (cat.includes('gelang')) {
        return ['S', 'M', 'L', 'XL'];
    }
    if (cat.includes('jam')) {
        return ['Standard'];
    }
    return ['Satu Ukuran']; // Anting, Aksesoris lainnya
};

// --- MAIN PAGE COMPONENT ---

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ productId }) => {
  const product = products.find((p) => p.id === productId);
  const { addToCart } = useCartStore();
  const { isWishlisted, toggleWishlist } = useWishlistStore();
  const { goBack } = useUIStore();
  
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);

  // Initialize size based on product category when product loads
  useEffect(() => {
    if (product) {
        const options = getSizeOptions(product.category);
        setSelectedSize(options[0]);
    }
  }, [product]);

  const wishlisted = product ? isWishlisted(product.id) : false;

  if (!product) {
    return <div>Produk tidak ditemukan</div>;
  }

  const handleAddToCart = () => {
    addToCart(product, selectedSize);
  };
  
  const handleWishlistToggle = () => {
    toggleWishlist(product);
  };

  const handleBack = () => {
      goBack();
  };

  const sizeOptions = getSizeOptions(product.category);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-fade-in">
        
      {/* Back Button */}
      <button
        onClick={handleBack}
        className="mb-8 inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#D4AF37] bg-black text-[#D4AF37] text-xs font-bold uppercase tracking-widest hover:bg-[#D4AF37] hover:text-black transition-all duration-300 hover:scale-105 group"
      >
        <ArrowLeftIcon className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
        Kembali
      </button>

      <div className="lg:grid lg:grid-cols-12 lg:gap-x-16 lg:items-start">
        
        {/* Single Image Viewer Section */}
        <div className="lg:col-span-7 mb-12 lg:mb-0">
             {/* STRICTLY SINGLE IMAGE (Hero Shot) */}
             <ProductImageViewer image={product.images[0]} productName={product.name} />
        </div>

        {/* Product info */}
        <div className="lg:col-span-5 mt-10 lg:mt-0 lg:sticky lg:top-24">
          <p className="text-sm uppercase tracking-widest text-[#D4AF37]">{product.collection}</p>
          <h1 className="font-serif text-[40px] mt-2 text-gray-100 leading-tight">{product.name}</h1>
          <p className="text-3xl mt-4 text-[#D4AF37]">{formatCurrency(product.price)}</p>

          <div className="mt-8">
            <p className="text-gray-300 leading-relaxed">{product.description}</p>
          </div>

          <div className="mt-8">
            <div className="flex justify-between items-end mb-2">
                <h3 className="text-sm font-medium text-gray-300 uppercase tracking-wide">
                    {product.category.toLowerCase().includes('jam') ? 'Ukuran Strap' : 'Pilihan Ukuran'}
                </h3>
                <button 
                    onClick={() => setIsSizeGuideOpen(true)}
                    className="text-xs text-[#D4AF37] underline hover:text-white"
                >
                    Panduan Ukuran
                </button>
            </div>
            <div className="flex flex-wrap gap-3">
                {sizeOptions.map(size => (
                    <button 
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`min-w-[48px] px-3 h-12 border flex items-center justify-center text-sm font-medium transition-all duration-300 ${selectedSize === size ? 'bg-[#D4AF37] text-black border-[#D4AF37] shadow-[0_0_10px_rgba(212,175,55,0.3)]' : 'border-gray-700 text-gray-400 hover:border-white hover:text-white'}`}
                    >
                        {size}
                    </button>
                ))}
            </div>
          </div>
          
          <div className="mt-10 flex flex-col gap-y-4">
            <button 
              onClick={handleAddToCart}
              className="w-full bg-[#D4AF37] text-black py-4 text-md font-bold tracking-[0.15em] uppercase hover:bg-[#C5A572] transition-all duration-300 shadow-lg hover:shadow-[#D4AF37]/20"
            >
              Masukkan Keranjang
            </button>
            <button 
                onClick={handleWishlistToggle}
                className="w-full border border-gray-700 text-gray-300 py-4 flex items-center justify-center gap-x-3 text-sm font-bold tracking-[0.15em] uppercase hover:border-[#D4AF37] hover:text-white transition-colors"
            >
              {wishlisted ? <HeartIconFilled className="w-5 h-5 text-[#D4AF37]"/> : <HeartIcon className="w-5 h-5"/>}
              {wishlisted ? 'Tersimpan' : 'Simpan ke Wishlist'}
            </button>
          </div>

          <div className="mt-12 border-t border-gray-800 pt-6">
            <AccordionItem title="Rincian Produk" defaultOpen={true}>
                <ul className="list-disc pl-5 space-y-2 text-gray-400">
                    {product.details.map(d => <li key={d}>{d}</li>)}
                </ul>
            </AccordionItem>
            <AccordionItem title="Bahan & Perawatan">
                <p className="font-semibold text-gray-200 mb-2">{product.materials}</p>
                <p className="text-gray-400 leading-relaxed">{product.care}</p>
            </AccordionItem>
            <AccordionItem title="Pengiriman & Pengembalian">
                <p className="text-gray-400 leading-relaxed">Pengiriman gratis berasuransi untuk seluruh pesanan domestik Indonesia. Kami menerima pengembalian dalam waktu 30 hari setelah pembelian untuk barang dalam kondisi asli.</p>
            </AccordionItem>
          </div>
        </div>
      </div>
      
      {/* Size Guide Modal */}
      <SizeGuideModal 
        isOpen={isSizeGuideOpen} 
        onClose={() => setIsSizeGuideOpen(false)} 
        category={product.category}
      />
    </div>
  );
};
