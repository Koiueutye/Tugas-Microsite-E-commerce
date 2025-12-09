
import React from 'react';

interface InfoPageProps {
    section: string;
}

const ContentSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="mb-12 animate-fade-in">
        <h2 className="font-serif text-3xl text-[#D4AF37] mb-6">{title}</h2>
        <div className="text-gray-300 leading-relaxed space-y-4 text-justify md:text-left">
            {children}
        </div>
    </div>
);

export const InfoPage: React.FC<InfoPageProps> = ({ section }) => {
    
    const renderContent = () => {
        switch (section) {
            case 'contact':
                return (
                    <ContentSection title="Hubungi Kami">
                        <p>Di Sasméva, kami berdedikasi untuk memberikan pengalaman yang luar biasa. Duta Layanan Klien kami siap membantu Anda dengan pertanyaan pesanan, panduan ukuran, atau rekomendasi hadiah.</p>
                        <div className="mt-8 p-6 border border-[#D4AF37]/20 bg-[#111]">
                            <h3 className="text-white font-medium text-lg mb-4">Layanan Concierge</h3>
                            <p className="mb-2"><span className="text-[#D4AF37]">Email:</span> concierge@sasmeva.com</p>
                            <p className="mb-2"><span className="text-[#D4AF37]">Telepon:</span> +62 21 5555 8888</p>
                            <p className="mb-2"><span className="text-[#D4AF37]">WhatsApp:</span> +62 812 3456 7890</p>
                            <p className="mt-4 text-sm text-gray-500">Jam Operasional: Senin sampai Minggu, 09:00 – 21:00 WIB</p>
                        </div>
                        <p className="mt-6">Untuk pertanyaan pers atau hadiah perusahaan, silakan hubungi kantor pusat kami secara langsung. Kami berusaha menanggapi semua korespondensi digital dalam waktu 2 jam selama jam operasional.</p>
                    </ContentSection>
                );
            case 'faq':
                return (
                    <div className="mb-16 animate-fade-in max-w-3xl mx-auto">
                        <h2 className="font-serif text-4xl md:text-5xl text-[#D4AF37] mb-12 leading-tight">Pertanyaan Umum</h2>
                        
                        <div className="space-y-12">
                            <div>
                                <h4 className="font-serif text-xl text-gray-100 mb-3">Apakah produk Sasméva asli?</h4>
                                <p className="text-gray-300 leading-relaxed">
                                    Tentu saja. Setiap perhiasan Sasméva dibuat dengan tangan oleh pengrajin ahli dan dilengkapi dengan Sertifikat Keaslian, memverifikasi kualitas logam dan batu permata yang digunakan.
                                </p>
                            </div>
                            <div>
                                <h4 className="font-serif text-xl text-gray-100 mb-3">Metode pembayaran apa yang Anda terima?</h4>
                                <p className="text-gray-300 leading-relaxed">
                                    Kami menerima semua kartu kredit utama (Visa, MasterCard, JCB), Transfer Bank Langsung (BCA, Mandiri), dan QRIS untuk transaksi yang lancar.
                                </p>
                            </div>
                            <div>
                                <h4 className="font-serif text-xl text-gray-100 mb-3">Bagaimana cara mengetahui ukuran cincin saya?</h4>
                                <p className="text-gray-300 leading-relaxed">
                                    Kami menyarankan untuk mengunjungi toko perhiasan lokal untuk pengukuran yang paling akurat. Sebagai alternatif, Anda dapat merujuk pada Panduan Ukuran Cincin kami yang tersedia berdasarkan permintaan dari concierge kami.
                                </p>
                            </div>
                             <div>
                                <h4 className="font-serif text-xl text-gray-100 mb-3">Apakah Anda menyediakan pembungkus kado?</h4>
                                <p className="text-gray-300 leading-relaxed">
                                    Setiap pembelian Sasméva tiba dalam kemasan hitam dan emas khas kami, diikat dengan pita sutra, memastikan momen keajaiban bahkan sebelum kotak dibuka.
                                </p>
                            </div>
                        </div>
                    </div>
                );
            case 'shipping':
                return (
                    <ContentSection title="Pengiriman & Pengembalian">
                        <h3 className="text-xl text-white mb-4 font-serif">Kebijakan Pengiriman</h3>
                        <p>Kami dengan senang hati menawarkan pengiriman berasuransi gratis untuk semua pesanan domestik di seluruh Indonesia.</p>
                        <ul className="list-disc pl-5 mt-4 space-y-2 text-gray-400">
                            <li><strong>Jakarta & Jawa:</strong> 1-3 Hari Kerja</li>
                            <li><strong>Luar Pulau Jawa:</strong> 3-5 Hari Kerja</li>
                        </ul>
                        
                        <h3 className="text-xl text-white mt-12 mb-4 font-serif">Kebijakan Pengembalian</h3>
                        <p>Kami menerima pengembalian atau penukaran dalam waktu 14 hari setelah pengiriman untuk barang dalam kondisi asli, belum dipakai, dengan semua label dan segel keamanan utuh. Barang pesanan khusus (bespoke) atau ukiran tidak dapat dikembalikan.</p>
                        <p className="mt-4">Untuk memulai pengembalian, silakan hubungi Concierge kami untuk menerima label pengiriman pengembalian gratis dan instruksi.</p>
                    </ContentSection>
                );
            case 'care':
                return (
                    <ContentSection title="Perawatan Perhiasan">
                        <p>Jaga kilau perhiasan Sasméva Anda dengan perawatan yang tepat. Perhiasan mewah itu halus dan membutuhkan penanganan yang hati-hati.</p>
                        
                        <div className="grid md:grid-cols-2 gap-8 mt-8">
                            <div>
                                <h4 className="text-white font-serif text-lg mb-2">Emas & Platinum</h4>
                                <p className="text-sm">Bersihkan dengan kain lembut bebas serat. Untuk pembersihan lebih dalam, gunakan air sabun lembut dan sikat lembut. Hindari paparan klorin atau bahan kimia keras.</p>
                            </div>
                            <div>
                                <h4 className="text-white font-serif text-lg mb-2">Berlian & Batu Permata</h4>
                                <p className="text-sm">Berlian menarik minyak; bersihkan secara teratur untuk menjaga kilau. Zamrud dan mutiara berpori—hindari pembersih ultrasonik dan kontak langsung dengan parfum atau hairspray.</p>
                            </div>
                            <div>
                                <h4 className="text-white font-serif text-lg mb-2">Penyimpanan</h4>
                                <p className="text-sm">Simpan setiap bagian secara terpisah di dalam kantong beludru atau kotak Sasméva yang disediakan untuk mencegah goresan dan kekusutan.</p>
                            </div>
                             <div>
                                <h4 className="text-white font-serif text-lg mb-2">Servis Profesional</h4>
                                <p className="text-sm">Kami merekomendasikan pemeriksaan dan pembersihan profesional tahunan, gratis untuk semua klien Sasméva di butik kami.</p>
                            </div>
                        </div>
                    </ContentSection>
                );
             case 'warranty':
                 return (
                    <ContentSection title="Garansi & Perbaikan">
                        <p>Sasméva menjamin kualitas luar biasa dari keahlian kami. Kami menawarkan <strong>Garansi Seumur Hidup</strong> terhadap cacat produksi pada semua perhiasan berlian dan batu permata.</p>
                        <p className="mt-4">Garansi ini mencakup:</p>
                         <ul className="list-disc pl-5 mt-2 space-y-1 text-gray-400">
                            <li>Pengencangan prong gratis</li>
                            <li>Pemolesan ulang dan pelapisan rhodium (sekali setahun)</li>
                            <li>Penggantian berlian aksen yang hilang (hingga 0.05ct) jika karena cacat produksi</li>
                        </ul>
                        <p className="mt-6">Untuk perbaikan karena kerusakan yang tidak disengaja atau pemakaian normal, pengrajin ahli kami menawarkan layanan restorasi dengan biaya tertentu. Silakan hubungi Concierge kami untuk penilaian.</p>
                    </ContentSection>
                 );
             case 'sustainability':
                 return (
                     <ContentSection title="Komitmen Kami terhadap Keberlanjutan">
                         <p>Kemewahan sejati menghormati bumi. Di Sasméva, kami berkomitmen pada pengadaan etis dan pemeliharaan lingkungan.</p>
                         <h3 className="text-xl text-white mt-8 mb-4 font-serif">Bahan Bebas Konflik</h3>
                         <p>Kami mematuhi Proses Kimberley dan melampauinya, memastikan setiap berlian dapat dilacak ke tambang yang menjunjung tinggi hak asasi manusia dan standar lingkungan.</p>
                         <h3 className="text-xl text-white mt-8 mb-4 font-serif">Emas Daur Ulang</h3>
                         <p>Di mana pun memungkinkan, kami menggunakan emas 18k dan platinum daur ulang 100%, secara signifikan mengurangi jejak karbon kami tanpa mengorbankan kemurnian atau kualitas logam.</p>
                         <h3 className="text-xl text-white mt-8 mb-4 font-serif">Komunitas</h3>
                         <p>Kami secara aktif mendukung komunitas pengrajin di Indonesia, melestarikan teknik pembuatan perhiasan tradisional dan menyediakan upah yang adil serta kondisi kerja yang aman.</p>
                     </ContentSection>
                 );
            case 'terms':
                return (
                    <div className="mb-16 animate-fade-in max-w-3xl mx-auto">
                        <h2 className="font-serif text-4xl md:text-5xl text-[#D4AF37] mb-4 leading-tight">Syarat & Ketentuan</h2>
                        <p className="text-sm text-gray-500 mb-10 tracking-widest uppercase">Terakhir Diperbarui: Oktober 2023</p>
                        
                        <div className="text-gray-300 leading-loose space-y-10">
                            <p className="text-lg text-gray-200">
                                Selamat datang di Sasméva. Dengan mengakses situs web kami dan membeli produk kami, Anda setuju untuk terikat oleh syarat dan ketentuan berikut.
                            </p>

                            <div className="space-y-4">
                                <h4 className="font-serif text-2xl text-gray-100">1. Ketentuan Umum</h4>
                                <p className="text-gray-400">
                                    Kami berhak menolak layanan kepada siapa pun dengan alasan apa pun kapan saja. Anda memahami bahwa konten Anda (tidak termasuk informasi kartu kredit) dapat ditransfer tanpa enkripsi.
                                </p>
                            </div>

                            <div className="space-y-4">
                                <h4 className="font-serif text-2xl text-gray-100">2. Produk & Harga</h4>
                                <p className="text-gray-400">
                                    Harga produk kami dapat berubah tanpa pemberitahuan. Kami telah melakukan segala upaya untuk menampilkan seakurat mungkin warna dan gambar produk kami.
                                </p>
                            </div>

                            <div className="space-y-4">
                                <h4 className="font-serif text-2xl text-gray-100">3. Hukum yang Berlaku</h4>
                                <p className="text-gray-400">
                                    Ketentuan Layanan ini diatur oleh dan ditafsirkan sesuai dengan hukum Indonesia.
                                </p>
                            </div>
                        </div>
                    </div>
                );
            case 'privacy':
                return (
                    <div className="mb-16 animate-fade-in max-w-3xl mx-auto">
                        <h2 className="font-serif text-4xl md:text-5xl text-[#D4AF37] mb-12 leading-tight">Kebijakan Privasi</h2>
                        
                        <div className="text-gray-300 leading-loose space-y-12">
                            <p className="text-lg text-gray-200">
                                Sasméva menghormati privasi Anda dan berkomitmen untuk melindungi data pribadi Anda. Kebijakan ini menguraikan bagaimana kami mengumpulkan, menggunakan, dan menjaga informasi Anda.
                            </p>

                            <div className="space-y-4">
                                <h4 className="font-serif text-2xl text-gray-100">Pengumpulan Data</h4>
                                <p className="text-gray-400">
                                    Kami mengumpulkan informasi yang Anda berikan langsung kepada kami, seperti saat Anda membuat akun, melakukan pembelian, atau mendaftar untuk buletin kami.
                                </p>
                            </div>

                            <div className="space-y-4">
                                <h4 className="font-serif text-2xl text-gray-100">Penggunaan Informasi</h4>
                                <p className="text-gray-400">
                                    Kami menggunakan informasi Anda untuk memproses transaksi, menyediakan dukungan pelanggan, dan mengirimi Anda pembaruan eksklusif (dengan persetujuan Anda).
                                </p>
                            </div>

                            <div className="space-y-4">
                                <h4 className="font-serif text-2xl text-gray-100">Keamanan</h4>
                                <p className="text-gray-400">
                                    Kami menerapkan langkah-langkah keamanan standar industri, termasuk enkripsi SSL, untuk melindungi data pribadi Anda selama transmisi dan penyimpanan.
                                </p>
                            </div>
                        </div>
                    </div>
                );
            default:
                return <div>Konten tidak ditemukan.</div>;
        }
    };

    return (
        <div className="bg-[#0A0A0A] min-h-screen py-24 animate-fade-in">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto">
                    {renderContent()}
                </div>
            </div>
        </div>
    );
};
