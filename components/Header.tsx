
import React, { useState, useEffect } from 'react';
import { useUIStore } from '../store/uiStore';
import { useCartStore } from '../store/cartStore';
import { useWishlistStore } from '../store/wishlistStore';
import { useAuthStore } from '../store/authStore';
import { SearchIcon, UserIcon, HeartIcon, ShoppingBagIcon, MenuIcon, XIcon, ChevronDownIcon, ChevronUpIcon } from './icons';
import { Page } from '../types';

// Navigation Data Structure
const NAV_STRUCTURE = {
    jewelry: {
        label: 'Perhiasan',
        page: 'jewelry' as Page,
        items: [
            { label: 'Cincin', payload: 'Cincin' },
            { label: 'Anting', payload: 'Anting' },
            { label: 'Kalung & Liontin', payload: 'Kalung & Liontin' },
            { label: 'Gelang', payload: 'Gelang' },
            { label: 'Jam Tangan', payload: 'Jam Tangan' },
        ]
    },
    collections: {
        label: 'Koleksi',
        page: 'collections' as Page,
        items: [
            { label: 'Koleksi Minimalis', payload: 'Koleksi Minimalis' },
            { label: 'Warisan Kerajaan', payload: 'Warisan Kerajaan' },
            { label: 'Kemewahan Sehari-hari', payload: 'Kemewahan Sehari-hari' },
            { label: 'Koleksi Pernikahan', payload: 'Koleksi Pernikahan' },
            { label: 'Emas Perayaan', payload: 'Emas Perayaan' },
            { label: 'Karya Signature', payload: 'Karya Signature' },
        ]
    },
    engagement: {
        label: 'Tunangan',
        page: 'engagement' as Page,
        items: [
            { label: 'Cincin Tunangan', payload: 'Cincin Tunangan' },
            { label: 'Cincin Pasangan', payload: 'Cincin Pasangan' },
            { label: 'Cincin Custom', payload: 'Cincin Tunangan Custom' },
        ]
    },
    gifts: {
        label: 'Hadiah',
        page: 'gifts' as Page,
        items: [
            { label: 'Hadiah untuk Wanita', payload: 'gift-her' },
            { label: 'Hadiah untuk Pria', payload: 'gift-him' },
            { label: 'Hadiah Anniversary', payload: 'anniversary' },
            { label: 'Hadiah Ulang Tahun', payload: 'birthday' },
        ]
    }
};

const NavLinkDesktop: React.FC<{ 
    label: string; 
    page: Page; 
    items?: { label: string; payload: string }[];
}> = ({ label, page, items }) => {
  const { setCurrentPage } = useUIStore();
  const [isHovered, setIsHovered] = useState(false);

  const handleMainClick = () => {
      setCurrentPage(page, 'all');
      setIsHovered(false);
  };

  const handleSubClick = (payload: string) => {
      setCurrentPage(page, payload);
      setIsHovered(false);
  };

  return (
    <div 
        className="relative group h-full flex items-center"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
    >
        <button
            onClick={handleMainClick}
            className={`py-2 text-xs font-medium tracking-wider uppercase transition-colors duration-300 ${isHovered ? 'text-[#D4AF37]' : 'text-[#FAF9F6]'}`}
        >
            {label}
        </button>
        
        {/* Mega Menu Dropdown */}
        {items && (
            <div 
                className={`absolute top-full left-1/2 -translate-x-1/2 min-w-[200px] w-max bg-[#0A0A0A]/95 backdrop-blur-md border border-[#D4AF37]/20 shadow-xl py-4 px-6 transition-all duration-300 transform origin-top z-50 ${isHovered ? 'opacity-100 scale-y-100 translate-y-0' : 'opacity-0 scale-y-0 -translate-y-2 pointer-events-none'}`}
            >
                <div className="flex flex-col space-y-3">
                    {items.map((item) => (
                        <button
                            key={item.label}
                            onClick={(e) => { e.stopPropagation(); handleSubClick(item.payload); }}
                            className="text-left text-sm text-gray-400 hover:text-[#D4AF37] transition-colors whitespace-nowrap"
                        >
                            {item.label}
                        </button>
                    ))}
                </div>
            </div>
        )}
    </div>
  );
};

const NavLinkMobile: React.FC<{
    label: string;
    page: Page;
    items?: { label: string; payload: string }[];
    onClose: () => void;
}> = ({ label, page, items, onClose }) => {
    const { setCurrentPage } = useUIStore();
    const [isOpen, setIsOpen] = useState(false);

    const handleMainClick = () => {
        if (!items) {
            setCurrentPage(page, 'all');
            onClose();
        } else {
            setIsOpen(!isOpen);
        }
    };

    return (
        <div className="w-full flex flex-col items-center">
            <button 
                onClick={handleMainClick}
                className="py-2 text-sm font-medium tracking-wider uppercase text-[#FAF9F6] hover:text-[#D4AF37] flex items-center gap-2"
            >
                {label}
                {items && (isOpen ? <ChevronUpIcon className="w-4 h-4" /> : <ChevronDownIcon className="w-4 h-4" />)}
            </button>
            {items && isOpen && (
                <div className="flex flex-col items-center space-y-4 mt-2 mb-4 animate-fade-in bg-white/5 w-full py-4 rounded">
                    <button 
                         onClick={() => { setCurrentPage(page, 'all'); onClose(); }}
                         className="text-xs text-[#D4AF37] uppercase tracking-widest"
                    >
                        Lihat Semua {label}
                    </button>
                    {items.map(item => (
                        <button
                            key={item.label}
                            onClick={() => { setCurrentPage(page, item.payload); onClose(); }}
                            className="text-sm text-gray-300 hover:text-white"
                        >
                            {item.label}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}

export const Header: React.FC = () => {
  const { setCurrentPage, toggleCart, openSearch } = useUIStore();
  const { totalItems: totalCartItems } = useCartStore();
  const { totalItems: totalWishlistItems } = useWishlistStore();
  const { isAuthenticated, user } = useAuthStore();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const Logo = () => (
     <button 
        onClick={() => setCurrentPage('home')} 
        className="font-serif text-[32px] font-bold text-[#F0C96A] transition-all duration-500 ease-in-out hover:text-white hover:scale-105 hover:tracking-[2.5px] hover:drop-shadow-[0_0_8px_rgba(240,201,106,0.7)]"
        style={{
            transform: `scale(${isScrolled ? 0.95 : 1})`,
            letterSpacing: isScrolled ? '1.5px' : '2px'
        }}
      >
        SASMÉVA
      </button>
  );

  // Banner logic: Show if user is logged in but hasn't used the voucher
  const showVoucherBanner = isAuthenticated && user && !user.hasUsedWelcomeVoucher;

  return (
    <>
      {showVoucherBanner && (
          <div className="bg-[#D4AF37] text-black py-2 text-center px-4 z-50 relative">
              <p className="text-xs font-bold tracking-widest uppercase">
                  Eksklusif: Voucher 8% untuk pengguna baru — hanya berlaku satu kali.
              </p>
          </div>
      )}

      <header className={ `sticky top-0 z-40 w-full transition-all duration-300 ${isScrolled ? 'bg-black/80 backdrop-blur-md shadow-[0_4px_12px_rgba(0,0,0,0.4)]' : 'bg-transparent'}` }>
        <div className="container mx-auto px-6 lg:px-24">
          
          {/* Desktop Header */}
           <div className={`hidden md:flex flex-col items-center justify-center transition-all duration-300 ${isScrolled ? 'py-4' : 'py-6'}`}>
            <div className="w-full flex items-center justify-center relative mb-2">
              <div className="flex-grow flex justify-center">
                <Logo />
              </div>
              <div className="absolute right-0 flex items-center space-x-6">
                <button aria-label="Cari" onClick={openSearch} className="text-[#FAF9F6] hover:text-[#D4AF37] transition-colors"><SearchIcon className="w-5 h-5" /></button>
                <button aria-label="Akun Saya" onClick={() => setCurrentPage('account')} className="text-[#FAF9F6] hover:text-[#D4AF37] transition-colors"><UserIcon className="w-5 h-5" /></button>
                <button aria-label="Wishlist" onClick={() => setCurrentPage('wishlist')} className="relative text-[#FAF9F6] hover:text-[#D4AF37] transition-colors">
                    <HeartIcon className="w-5 h-5" />
                    {totalWishlistItems > 0 && (
                        <span className="absolute -top-2 -right-2 flex items-center justify-center w-4 h-4 text-xs font-bold text-black bg-[#D4AF37] rounded-full">
                            {totalWishlistItems}
                        </span>
                    )}
                </button>
                <button aria-label="Tas Belanja" onClick={toggleCart} className="relative text-[#FAF9F6] hover:text-[#D4AF37] transition-colors">
                    <ShoppingBagIcon className="w-5 h-5" />
                    {totalCartItems > 0 && (
                        <span className="absolute -top-2 -right-2 flex items-center justify-center w-4 h-4 text-xs font-bold text-black bg-[#D4AF37] rounded-full">
                            {totalCartItems}
                        </span>
                    )}
                </button>
              </div>
            </div>
            
            {/* Navigation Links */}
            <nav className="flex items-center space-x-8 h-10">
              <NavLinkDesktop {...NAV_STRUCTURE.jewelry} />
              <NavLinkDesktop {...NAV_STRUCTURE.collections} />
              <NavLinkDesktop {...NAV_STRUCTURE.engagement} />
              <NavLinkDesktop {...NAV_STRUCTURE.gifts} />
              <NavLinkDesktop label="Dunia Sasméva" page="about" />
            </nav>
          </div>

          {/* Mobile Header */}
          <div className="md:hidden flex w-full justify-between items-center h-20">
              <button onClick={() => setIsMobileMenuOpen(true)} className="text-[#FAF9F6] hover:text-[#D4AF37] transition-colors z-10">
                  <MenuIcon className="w-6 h-6" />
              </button>
              <div className="absolute left-1/2 -translate-x-1/2">
                  <Logo />
              </div>
              <button onClick={toggleCart} className="relative text-[#FAF9F6] hover:text-[#D4AF37] transition-colors z-10">
                  <ShoppingBagIcon className="w-6 h-6" />
                  {totalCartItems > 0 && <span className="absolute -top-1 -right-1 flex items-center justify-center w-4 h-4 text-xs font-bold text-black bg-[#D4AF37] rounded-full">{totalCartItems}</span>}
              </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-50 bg-black/95 backdrop-blur-lg transition-opacity duration-300 ${isMobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col overflow-y-auto">
              <div className="flex items-center justify-between h-24 flex-shrink-0">
                <span className="font-serif text-[32px] font-bold tracking-[2px] text-[#F0C96A]">SASMÉVA</span>
                <button onClick={() => setIsMobileMenuOpen(false)}>
                  <XIcon className="w-6 h-6 text-[#D4AF37]" />
                </button>
              </div>
              <nav className="flex flex-col items-center space-y-6 pb-12">
                <NavLinkMobile {...NAV_STRUCTURE.jewelry} onClose={() => setIsMobileMenuOpen(false)} />
                <NavLinkMobile {...NAV_STRUCTURE.collections} onClose={() => setIsMobileMenuOpen(false)} />
                <NavLinkMobile {...NAV_STRUCTURE.engagement} onClose={() => setIsMobileMenuOpen(false)} />
                <NavLinkMobile {...NAV_STRUCTURE.gifts} onClose={() => setIsMobileMenuOpen(false)} />
                <NavLinkMobile label="Dunia Sasméva" page="about" onClose={() => setIsMobileMenuOpen(false)} />

                <div className="flex space-x-8 pt-8 border-t border-gray-800 w-full justify-center">
                  <button aria-label="Cari" onClick={() => { openSearch(); setIsMobileMenuOpen(false); }} className="text-[#FAF9F6] hover:text-[#D4AF37] transition-colors"><SearchIcon className="w-6 h-6" /></button>
                  <button aria-label="Akun Saya" onClick={() => { setCurrentPage('account'); setIsMobileMenuOpen(false); }} className="text-[#FAF9F6] hover:text-[#D4AF37] transition-colors"><UserIcon className="w-6 h-6" /></button>
                  <button aria-label="Wishlist" onClick={() => { setCurrentPage('wishlist'); setIsMobileMenuOpen(false); }} className="relative text-[#FAF9F6] hover:text-[#D4AF37] transition-colors">
                      <HeartIcon className="w-6 h-6" />
                      {totalWishlistItems > 0 && (
                          <span className="absolute -top-1 -right-1 flex items-center justify-center w-4 h-4 text-xs font-bold text-black bg-[#D4AF37] rounded-full">
                              {totalWishlistItems}
                          </span>
                      )}
                  </button>
                </div>
              </nav>
          </div>
      </div>
    </>
  );
};
