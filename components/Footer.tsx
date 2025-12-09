
import React from 'react';
import { useUIStore } from '../store/uiStore';
import { Page } from '../types';
import { InstagramIcon, FacebookIcon, TwitterIcon } from './icons';

interface FooterLinkProps {
  label: string;
  page: Page;
  payload?: string;
}

const FooterLink: React.FC<FooterLinkProps> = ({ label, page, payload }) => {
  const { setCurrentPage } = useUIStore();
  
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setCurrentPage(page, payload);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <li>
      <a 
        href="#" 
        onClick={handleClick}
        className="relative text-sm text-gray-400 hover:text-[#D4AF37] transition-colors duration-300 w-fit block tracking-wide"
      >
        {label}
      </a>
    </li>
  );
};

export const Footer: React.FC = () => {
  const footerStructure = {
    'Layanan Pelanggan': [
      { label: 'Hubungi Kami', page: 'info' as Page, payload: 'contact' },
      { label: 'FAQ', page: 'info' as Page, payload: 'faq' },
      { label: 'Pengiriman & Pengembalian', page: 'info' as Page, payload: 'shipping' },
      { label: 'Perawatan Perhiasan', page: 'info' as Page, payload: 'care' },
      { label: 'Garansi & Perbaikan', page: 'info' as Page, payload: 'warranty' },
    ],
    'Tentang Sasméva': [
      { label: 'Cerita Kami', page: 'about' as Page }, 
      { label: 'Keahlian Pengrajin', page: 'craftsmanship' as Page }, 
      { label: 'Keberlanjutan', page: 'info' as Page, payload: 'sustainability' },
    ],
    'Legal': [
      { label: 'Syarat & Ketentuan', page: 'info' as Page, payload: 'terms' },
      { label: 'Kebijakan Privasi', page: 'info' as Page, payload: 'privacy' },
    ]
  };

  return (
    <footer className="bg-[#050505] border-t border-[#D4AF37]/30 pt-20 pb-12">
      <div className="container mx-auto px-6 lg:px-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          
          {/* Brand Column / Newsletter - Takes 4 cols */}
          <div className="lg:col-span-4 space-y-8">
            <h2 className="font-serif text-3xl text-[#F0C96A] tracking-wider">SASMÉVA</h2>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              Jadilah yang pertama menerima pembaruan tentang koleksi baru, inspirasi gaya, dan acara eksklusif.
            </p>
            <form className="flex flex-col space-y-4 max-w-sm" onSubmit={(e) => e.preventDefault()}>
              <div className="relative">
                <input 
                  type="email" 
                  placeholder="Alamat Email" 
                  className="w-full bg-transparent border-b border-gray-700 focus:border-[#D4AF37] text-white px-0 py-3 text-sm outline-none transition-colors placeholder-gray-600" 
                />
              </div>
              <button type="submit" className="self-start text-[#D4AF37] text-xs font-bold tracking-[0.2em] uppercase hover:text-white transition-colors">
                Berlangganan
              </button>
            </form>
            <div className="flex space-x-6 pt-4">
               <a href="#" aria-label="Instagram" className="text-gray-500 hover:text-[#D4AF37] transition-colors"><InstagramIcon className="w-5 h-5"/></a>
               <a href="#" aria-label="Facebook" className="text-gray-500 hover:text-[#D4AF37] transition-colors"><FacebookIcon className="w-5 h-5"/></a>
               <a href="#" aria-label="Twitter" className="text-gray-500 hover:text-[#D4AF37] transition-colors"><TwitterIcon className="w-5 h-5"/></a>
            </div>
          </div>

          {/* Navigation Columns - Takes 8 cols */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-8 lg:pl-12">
             {/* Layanan Pelanggan */}
             <div>
                <h3 className="font-serif text-lg text-white mb-6 tracking-wider">Layanan Pelanggan</h3>
                <ul className="space-y-3">
                  {footerStructure['Layanan Pelanggan'].map((link) => (
                    <FooterLink key={link.label} {...link} />
                  ))}
                </ul>
             </div>

             {/* Tentang */}
             <div>
                <h3 className="font-serif text-lg text-white mb-6 tracking-wider">Tentang Sasméva</h3>
                <ul className="space-y-3">
                  {footerStructure['Tentang Sasméva'].map((link) => (
                    <FooterLink key={link.label} {...link} />
                  ))}
                </ul>
             </div>

             {/* Legal */}
             <div>
                <h3 className="font-serif text-lg text-white mb-6 tracking-wider">Legal</h3>
                <ul className="space-y-3">
                  {footerStructure['Legal'].map((link) => (
                    <FooterLink key={link.label} {...link} />
                  ))}
                </ul>
             </div>
          </div>

        </div>

        <div className="mt-20 pt-8 border-t border-gray-900 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600 tracking-wide">
          <p>&copy; {new Date().getFullYear()} Sasméva. Hak Cipta Dilindungi.</p>
          <p className="mt-2 md:mt-0">Dibuat untuk Keabadian.</p>
        </div>
      </div>
    </footer>
  );
};
