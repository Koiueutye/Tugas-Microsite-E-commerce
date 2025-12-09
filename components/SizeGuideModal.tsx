
import React from 'react';
import { XIcon } from './icons';

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  category: string;
}

export const SizeGuideModal: React.FC<SizeGuideModalProps> = ({ isOpen, onClose, category }) => {
  if (!isOpen) return null;

  const renderContent = () => {
    const normalizedCategory = category.toLowerCase();

    if (normalizedCategory.includes('cincin')) {
      return (
        <div className="space-y-6">
          <p className="text-gray-300">Ukuran cincin Sasméva mengikuti standar US. Gunakan panduan di bawah ini untuk menemukan ukuran yang pas.</p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-gray-400">
              <thead className="text-xs text-[#D4AF37] uppercase bg-white/5">
                <tr>
                  <th className="px-4 py-3">Ukuran US</th>
                  <th className="px-4 py-3">Diameter (mm)</th>
                  <th className="px-4 py-3">Keliling (mm)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800">
                <tr><td className="px-4 py-3">5</td><td className="px-4 py-3">15.7</td><td className="px-4 py-3">49.3</td></tr>
                <tr><td className="px-4 py-3">6</td><td className="px-4 py-3">16.5</td><td className="px-4 py-3">51.9</td></tr>
                <tr><td className="px-4 py-3">7</td><td className="px-4 py-3">17.3</td><td className="px-4 py-3">54.4</td></tr>
                <tr><td className="px-4 py-3">8</td><td className="px-4 py-3">18.1</td><td className="px-4 py-3">57.0</td></tr>
                <tr><td className="px-4 py-3">9</td><td className="px-4 py-3">18.9</td><td className="px-4 py-3">59.5</td></tr>
                <tr><td className="px-4 py-3">10</td><td className="px-4 py-3">19.8</td><td className="px-4 py-3">62.1</td></tr>
              </tbody>
            </table>
          </div>
          <div>
            <h4 className="text-[#D4AF37] font-medium mb-2">Cara Mengukur:</h4>
            <p className="text-sm text-gray-400">Lingkarkan seutas benang atau kertas di pangkal jari Anda. Tandai titik pertemuan, lalu ukur panjangnya dengan penggaris untuk mendapatkan keliling jari.</p>
          </div>
        </div>
      );
    }

    if (normalizedCategory.includes('kalung')) {
      return (
        <div className="space-y-6">
          <p className="text-gray-300">Panjang kalung menentukan di mana liontin akan jatuh pada dada Anda.</p>
          <div className="space-y-4">
            <div className="flex justify-between border-b border-gray-800 pb-2">
              <span className="text-white">40 cm (Choker)</span>
              <span className="text-gray-400 text-sm">Jatuh tepat di lekukan leher.</span>
            </div>
            <div className="flex justify-between border-b border-gray-800 pb-2">
              <span className="text-white">45 cm (Princess)</span>
              <span className="text-gray-400 text-sm">Jatuh di tulang selangka. Paling populer.</span>
            </div>
            <div className="flex justify-between border-b border-gray-800 pb-2">
              <span className="text-white">50 cm (Matinee)</span>
              <span className="text-gray-400 text-sm">Jatuh di bawah tulang selangka.</span>
            </div>
            <div className="flex justify-between border-b border-gray-800 pb-2">
              <span className="text-white">60 cm (Opera)</span>
              <span className="text-gray-400 text-sm">Jatuh di bagian tengah dada.</span>
            </div>
          </div>
        </div>
      );
    }

    if (normalizedCategory.includes('gelang')) {
      return (
        <div className="space-y-6">
          <p className="text-gray-300">Pilih ukuran gelang berdasarkan lingkar pergelangan tangan Anda agar nyaman dipakai.</p>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/5 p-4 border border-gray-800 text-center">
              <span className="block text-[#D4AF37] font-bold text-lg">S</span>
              <span className="text-sm text-gray-400">15 - 16 cm</span>
            </div>
            <div className="bg-white/5 p-4 border border-gray-800 text-center">
              <span className="block text-[#D4AF37] font-bold text-lg">M</span>
              <span className="text-sm text-gray-400">16 - 17 cm</span>
            </div>
            <div className="bg-white/5 p-4 border border-gray-800 text-center">
              <span className="block text-[#D4AF37] font-bold text-lg">L</span>
              <span className="text-sm text-gray-400">17 - 18 cm</span>
            </div>
            <div className="bg-white/5 p-4 border border-gray-800 text-center">
              <span className="block text-[#D4AF37] font-bold text-lg">XL</span>
              <span className="text-sm text-gray-400">18 - 19 cm</span>
            </div>
          </div>
          <p className="text-sm text-gray-500 italic">*Jika Anda suka longgar, pilih satu ukuran di atas ukuran pas pergelangan tangan.</p>
        </div>
      );
    }

    if (normalizedCategory.includes('jam')) {
      return (
        <div className="space-y-6">
          <p className="text-gray-300">Jam tangan Sasméva dirancang dengan strap yang dapat disesuaikan (Adjustable).</p>
          <ul className="list-disc pl-5 space-y-2 text-gray-400 text-sm">
            <li><strong className="text-white">Strap Kulit:</strong> Memiliki lubang standar yang cocok untuk pergelangan tangan 15cm hingga 21cm.</li>
            <li><strong className="text-white">Rantai Logam:</strong> Link dapat ditambah atau dikurangi. Kami menyertakan alat penyesuaian atau link ekstra dalam kotak.</li>
          </ul>
          <div className="bg-[#D4AF37]/10 border border-[#D4AF37]/30 p-4 mt-4">
            <p className="text-[#D4AF37] text-sm">Butuh ukuran khusus? Hubungi concierge kami setelah pemesanan untuk penyesuaian rantai gratis.</p>
          </div>
        </div>
      );
    }

    // Default (Anting / Lainnya)
    return (
      <div className="space-y-6">
        <p className="text-gray-300">Produk ini hadir dalam ukuran standar (One Size) yang dirancang untuk cocok bagi sebagian besar pengguna.</p>
        <div className="mt-4">
          <h4 className="text-[#D4AF37] font-medium mb-2">Anting:</h4>
          <p className="text-sm text-gray-400">Silakan lihat bagian "Rincian Produk" untuk dimensi spesifik (panjang/lebar) anting guna memperkirakan tampilan saat dipakai.</p>
        </div>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in">
      <div className="bg-[#0A0A0A] border border-[#D4AF37] w-full max-w-lg p-8 relative shadow-2xl max-h-[90vh] overflow-y-auto custom-scrollbar">
        <button 
            onClick={onClose} 
            className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"
        >
            <XIcon className="w-6 h-6" />
        </button>
        
        <h3 className="font-serif text-2xl text-[#D4AF37] mb-2">Panduan Ukuran</h3>
        <p className="text-sm text-gray-500 uppercase tracking-widest mb-6 border-b border-gray-800 pb-4">
            Kategori: {category}
        </p>

        {renderContent()}

        <button 
            onClick={onClose}
            className="w-full mt-8 border border-gray-700 text-white py-3 text-sm font-bold tracking-widest uppercase hover:border-[#D4AF37] transition-colors"
        >
            Tutup Panduan
        </button>
      </div>
    </div>
  );
};
