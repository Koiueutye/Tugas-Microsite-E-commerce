


import React, { useEffect, useRef, useState } from 'react';
import { cn } from '../lib/utils';
import { IMAGES } from '../data/images';

// Helper for scroll reveal animation
const RevealOnScroll: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => {
    const ref = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setIsVisible(true);
                observer.disconnect(); // Only animate once
            }
        }, { threshold: 0.1 });

        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    return (
        <div ref={ref} className={cn("transition-all duration-1000 transform", isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12", className)}>
            {children}
        </div>
    );
};

export const CraftsmanshipPage: React.FC = () => {
    return (
        <div className="bg-[#0A0A0A] text-[#FAF9F6] overflow-x-hidden">
            {/* 1. Hero Section - Centralized Image */}
            <div className="relative h-[90vh] flex items-center justify-center overflow-hidden bg-black">
                <div className="absolute inset-0 w-full h-full">
                    <img 
                        src={IMAGES.hero.craftsmanship} 
                        alt="Craftsmanship Hero" 
                        className="w-full h-full object-cover opacity-60 scale-105"
                        loading="eager"
                    />
                </div>
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-[#0A0A0A]"></div>
                
                <div className="relative z-10 text-center px-6 max-w-4xl mx-auto animate-fade-in">
                    <h1 className="font-serif text-5xl md:text-7xl text-[#D4AF37] mb-6 tracking-wide drop-shadow-lg">
                        Keahlian Pengrajin
                    </h1>
                    <h2 className="font-serif text-2xl md:text-3xl text-white mb-8 font-light tracking-wider drop-shadow-md">
                        Di Mana Seni Abadi Bertemu Presisi Modern
                    </h2>
                    <p className="text-gray-200 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto drop-shadow-sm font-light">
                        Setiap karya Sasméva diciptakan melalui harmoni keterampilan pengrajin tradisional dan teknologi presisi modern.
                    </p>
                </div>
            </div>

            {/* 2. Handmade by Master Artisans */}
            <section className="py-24 md:py-32 container mx-auto px-6 lg:px-12">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    <RevealOnScroll className="order-2 md:order-1">
                        <h3 className="font-serif text-4xl text-[#F0C96A] mb-6">Buatan Tangan oleh Pengrajin Ahli</h3>
                        <p className="text-gray-400 text-lg leading-loose text-justify">
                            Pengrajin ahli kami membentuk, memotong, dan memoles setiap perhiasan dengan tangan dengan akurasi dan kepekaan yang luar biasa. Pengalaman puluhan tahun dicurahkan ke dalam setiap lekukan, memastikan bahwa sentuhan manusia tetap menjadi inti dari kreasi kami.
                        </p>
                    </RevealOnScroll>
                    <RevealOnScroll className="order-1 md:order-2 h-[500px] relative overflow-hidden border border-[#D4AF37]/20 group bg-gray-900">
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500"></div>
                        <img 
                            key={IMAGES.craftsmanship.artisan_hands}
                            src={IMAGES.craftsmanship.artisan_hands}
                            alt="Pengrajin Ahli" 
                            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000" 
                            onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                // Fallback to a valid jewelry workshop image/tools
                                target.src = "https://images.unsplash.com/photo-1601121141499-17ae80afc03a?auto=format&fit=crop&w=1200&q=90"; 
                                target.onerror = null;
                            }}
                        />
                    </RevealOnScroll>
                </div>
            </section>

            {/* 3. Precision Technology */}
            <section className="py-24 bg-[#0F0F0F]">
                 <div className="container mx-auto px-6 lg:px-12">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        <RevealOnScroll className="h-[500px] relative overflow-hidden border border-[#D4AF37]/20 group bg-gray-900">
                             <img 
                                src={IMAGES.craftsmanship.technology}
                                alt="Teknologi Presisi" 
                                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000" 
                            />
                        </RevealOnScroll>
                        <RevealOnScroll>
                            <h3 className="font-serif text-4xl text-white mb-6">Teknologi Presisi</h3>
                            <p className="text-gray-400 text-lg leading-loose text-justify">
                                Pemindaian 3D canggih dan pemolesan mikro memastikan simetri sempurna dan detail tanpa cacat di setiap sudut. Kami merangkul inovasi untuk mencapai tingkat kerumitan yang menghormati kemurnian desain.
                            </p>
                        </RevealOnScroll>
                    </div>
                </div>
            </section>

            {/* 4. Ethical & Premium Materials */}
            <section className="py-24 md:py-32 container mx-auto px-6 lg:px-12">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    <RevealOnScroll className="order-2 md:order-1">
                        <h3 className="font-serif text-4xl text-[#F0C96A] mb-6">Bahan Etis & Premium</h3>
                        <p className="text-gray-400 text-lg leading-loose text-justify">
                            Sasméva hanya menggunakan bahan premium bersertifikat: emas 24K/18K, emas putih, titanium, berlian, mutiara, safir, zamrud, dan batu permata halus lainnya. Setiap batu dipilih karena kecemerlangan dan asal-usul etisnya.
                        </p>
                    </RevealOnScroll>
                    <RevealOnScroll className="order-1 md:order-2 h-[500px] relative overflow-hidden border border-[#D4AF37]/20 group bg-gray-900">
                         <img 
                            key={IMAGES.craftsmanship.materials}
                            src={IMAGES.craftsmanship.materials}
                            alt="Bahan Premium Emas dan Berlian" 
                            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000"
                            onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                // Fallback to a guaranteed working Unsplash image for jewelry texture
                                target.src = "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=1200&q=90";
                                target.onerror = null;
                            }} 
                        />
                    </RevealOnScroll>
                </div>
            </section>

            {/* 5. Luxury Finish */}
            <section className="relative py-32 bg-fixed bg-center bg-cover bg-no-repeat" style={{ backgroundImage: `url('${IMAGES.craftsmanship.finish_bg}')` }}>
                <div className="absolute inset-0 bg-black/80"></div>
                <div className="container mx-auto px-6 relative z-10 text-center">
                     <RevealOnScroll>
                        <h3 className="font-serif text-4xl md:text-5xl text-[#D4AF37] mb-8 drop-shadow-lg">Hasil Akhir Mewah</h3>
                        <p className="text-gray-200 text-xl max-w-2xl mx-auto leading-relaxed drop-shadow-md font-light">
                            Setiap bagian melalui proses pemolesan multi-tahap untuk mencapai kilau yang elegan dan tahan lama. Cerminan kesempurnaan yang abadi.
                        </p>
                     </RevealOnScroll>
                </div>
            </section>

            {/* 6. Closing Section */}
            <section className="py-24 text-center bg-[#0A0A0A]">
                <RevealOnScroll className="max-w-3xl mx-auto px-6">
                    <div className="w-px h-16 bg-[#D4AF37] mx-auto mb-8"></div>
                    <p className="font-serif text-2xl md:text-4xl text-white leading-tight italic">
                        “Keahlian Sasméva memadukan seni dan sains—dirancang bagi mereka yang menghargai keindahan tanpa kompromi.”
                    </p>
                    <div className="w-px h-16 bg-[#D4AF37] mx-auto mt-8"></div>
                </RevealOnScroll>
            </section>
        </div>
    );
};
