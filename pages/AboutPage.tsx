

import React from 'react';
import { IMAGES } from '../data/images';

export const AboutPage: React.FC = () => {
  return (
    <div className="bg-[#0A0A0A] text-[#FAF9F6] animate-fade-in">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24">

        {/* Header Section */}
        <div className="text-center mb-20">
          <h1 className="font-serif text-5xl md:text-6xl font-semibold text-[#D4AF37]">Dunia Sasméva</h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg text-gray-300 font-light">
            Temukan kisah, hasrat, dan keahlian tak tertandingi di balik setiap karya abadi.
          </p>
        </div>

        {/* History Section - Symmetrical Layout */}
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center mb-24">
          <div className="order-2 md:order-1">
            <h2 className="font-serif text-4xl text-white mb-6">Warisan Keanggunan</h2>
            <p className="text-gray-400 leading-relaxed mb-4">
              Didirikan di jantung seni, Sasméva berawal dari visi tunggal: menciptakan perhiasan yang melampaui tren dan menjadi bagian dari warisan pribadi seseorang. Perjalanan kami dimulai sebagai atelier keluarga kecil, di mana setiap desain lahir dari apresiasi mendalam terhadap keindahan alam dan daya tarik abadi dari bahan-bahan berharga.
            </p>
            <p className="text-gray-400 leading-relaxed">
              Selama beberapa dekade, kami tetap setia pada asal-usul kami, memadukan teknik tradisional yang diwariskan dari generasi ke generasi dengan estetika kontemporer. Sasméva bukan hanya sebuah merek; ini adalah janji kualitas abadi dan perayaan momen paling berharga dalam hidup.
            </p>
          </div>
          <div className="order-1 md:order-2 h-[600px] overflow-hidden border border-[#D4AF37]/20 bg-gray-900">
             <img 
                key={IMAGES.about.atelier} // Force re-render if URL changes
                src={IMAGES.about.atelier}
                alt="Detail Perhiasan Mewah Sasméva" 
                className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity duration-700" 
                loading="eager"
                onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.onerror = null; // Prevent infinite loop
                    // Fallback to a reliable luxury jewelry image
                    target.src = "https://images.unsplash.com/photo-1602751584552-8ba43d4c3120?auto=format&fit=crop&w=1200&q=90"; 
                    target.alt = "Jewelry Detail Fallback";
                }}
            />
          </div>
        </div>

        {/* Our Philosophy/Values Section */}
        <div className="text-center mb-24 py-16 bg-black border-y border-[#D4AF37]/20">
          <h2 className="font-serif text-4xl text-white mb-12">Filosofi Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto">
            <div>
              <h3 className="font-serif text-2xl text-[#D4AF37] mb-3">Desain Abadi</h3>
              <p className="text-gray-400 font-light">Kami menciptakan karya yang modern namun klasik, dirancang untuk dipakai dan dihargai seumur hidup dan seterusnya.</p>
            </div>
            <div>
              <h3 className="font-serif text-2xl text-[#D4AF37] mb-3">Keahlian Luar Biasa</h3>
              <p className="text-gray-400 font-light">Pengrajin ahli kami membuat setiap bagian dengan tangan secara teliti, memastikan perhatian yang tak tertandingi terhadap detail dan kualitas.</p>
            </div>
            <div>
              <h3 className="font-serif text-2xl text-[#D4AF37] mb-3">Pengadaan Etis</h3>
              <p className="text-gray-400 font-light">Kami berkomitmen pada pengadaan bahan yang bertanggung jawab, menjunjung tinggi standar integritas dan keberlanjutan tertinggi.</p>
            </div>
          </div>
        </div>

        {/* Craftsmanship Section */}
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
           <div className="h-[600px] overflow-hidden border border-[#D4AF37]/20 bg-gray-900">
             <img 
                src={IMAGES.about.artisan}
                alt="Detail Cincin Mewah Sasméva" 
                className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity duration-700" 
                loading="eager"
                onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.onerror = null;
                    target.src = "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1200&q=90"; // Fallback ring
                    target.alt = "Cincin Mewah Fallback";
                }}
            />
          </div>
          <div>
            <h2 className="font-serif text-4xl text-white mb-6">Seni Penciptaan</h2>
            <p className="text-gray-400 leading-relaxed mb-4">
              Penciptaan karya Sasméva adalah simfoni seni dan presisi. Dimulai dengan inspirasi—momen sekilas, bentuk alami, keajaiban arsitektur. Ide ini diterjemahkan ke dalam sketsa detail oleh desainer kami, yang kemudian menjadi cetak biru bagi pengrajin kami.
            </p>
            <p className="text-gray-400 leading-relaxed">
              Menggunakan hanya logam terbaik dan batu permata yang bersumber secara etis, pengrajin kami menggunakan teknik kuno bersama inovasi modern. Dari pengecoran awal hingga pemolesan akhir yang melelahkan, setiap langkah dilakukan dengan hasrat akan kesempurnaan, menghasilkan karya seni yang dapat dipakai yang unik Sasméva.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};
