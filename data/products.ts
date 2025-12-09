
import { Product } from '../types';
import { IMAGES } from './images';

export const products: Product[] = [
  // --- RINGS ---
  {
    id: '1',
    name: 'Étoile Diamond Ring',
    collection: 'Karya Signature',
    price: 18500000, // Kategori Berlian (10JT+)
    description: 'Perwujudan keindahan surgawi, cincin ini menampilkan berlian brilliant-cut yang dipasang pada emas 18k. Desain ini menangkap cahaya dari segala sudut, menciptakan kilau yang memukau.',
    details: ['Berlian Brilliant-Cut 1.0 Karat', 'Cincin Emas Kuning 18k', 'Hasil akhir polesan tangan'],
    materials: 'Emas Kuning 18k, Berlian',
    weight: 4.5,
    care: 'Bersihkan dengan kain lembut bebas serat.',
    images: IMAGES.products['1'],
    category: 'Cincin',
    tags: ['gift-her', 'anniversary', 'gold-series']
  },
  {
    id: 'r2',
    name: 'Minimalist Gold Band',
    collection: 'Koleksi Minimalis',
    price: 2850000, // Kategori Emas (1.5JT - 25JT)
    description: 'Cincin emas yang ramping dan sederhana, sempurna untuk ditumpuk atau dipakai sendiri. Klasik, elegan, dan abadi.',
    details: ['Emas Kuning 18k', 'Lebar 2mm', 'Hasil akhir mengkilap'],
    materials: 'Emas Kuning 18k',
    weight: 3.2,
    care: 'Poles dengan lembut.',
    images: IMAGES.products['r2'],
    category: 'Cincin',
    tags: ['gift-her', 'everyday', 'gold-series']
  },
  
  // --- NECKLACES ---
  {
    id: '2',
    name: 'Lumière Pendant Necklace',
    collection: 'Kemewahan Sehari-hari',
    price: 8500000, // Kategori Emas/Platinum (2JT - 35JT)
    description: 'Rantai platinum halus yang menahan satu mutiara bercahaya. Simbol kemurnian dan keanggunan yang bersahaja.',
    details: ['Mutiara Laut Selatan 10mm', 'Rantai Platinum, 18"', 'Pengait lobster'],
    materials: 'Platinum, Mutiara Laut Selatan',
    weight: 8.5,
    care: 'Lap mutiara dengan lembut.',
    images: IMAGES.products['2'],
    category: 'Kalung & Liontin',
    tags: ['gift-her', 'birthday', 'silver-series']
  },
  {
    id: 'n2',
    name: 'Royal Heritage Emerald Choker',
    collection: 'Warisan Kerajaan',
    price: 24900000, // Kategori Emas High-end (2JT - 35JT)
    description: 'Terinspirasi oleh bangsawan Jawa, menampilkan zamrud hijau tua yang dikelilingi oleh kerrawang emas yang rumit.',
    details: ['Zamrud Kolombia', 'Struktur Emas 18k', 'Lapisan beludru'],
    materials: 'Emas 18k, Zamrud',
    weight: 45.0,
    care: 'Pembersihan profesional saja.',
    images: IMAGES.products['n2'],
    category: 'Kalung & Liontin',
    tags: ['gift-her', 'anniversary', 'gold-series']
  },

  // --- WATCHES ---
  {
    id: '3',
    name: 'Royale Heritage Watch',
    collection: 'Warisan Kerajaan',
    price: 3250000, // Kategori Jam Tangan Premium Rendah (Affordable Luxury)
    description: 'Mahakarya horologi dengan gaya berlapis emas. Menggabungkan presisi Swiss dengan estetika kerajaan.',
    details: ['Gerakan Otomatis Swiss', 'Casing 40mm', 'Tali Kulit'],
    materials: 'Baja Berlapis Emas, Kulit',
    weight: 120.0,
    care: 'Servis setiap 3-5 tahun.',
    images: IMAGES.products['3'],
    category: 'Jam Tangan',
    tags: ['gift-him', 'anniversary', 'gold-series']
  },
  {
    id: 'w2',
    name: 'Chronos Silver Sport',
    collection: 'Kemewahan Sehari-hari',
    price: 850000, // Kategori Jam Tangan Mid (Affordable)
    description: 'Elegan dan tangguh untuk pria modern. Tahan air dan dibangun untuk gaya hidup aktif.',
    details: ['Fungsi Chronograph', 'Baja Tahan Karat', 'Tahan air 100m'],
    materials: 'Baja Tahan Karat',
    weight: 150.0,
    care: 'Bilas setelah berenang.',
    images: IMAGES.products['w2'],
    category: 'Jam Tangan',
    tags: ['gift-him', 'birthday', 'silver-series']
  },

  // --- EARRINGS ---
  {
    id: '4',
    name: 'Fleur Diamond Earrings',
    collection: 'Karya Signature',
    price: 9250000, // Kategori Anting Berlian (5JT+)
    description: 'Anting berlian indah berbentuk bunga yang sedang mekar. Menangkap cahaya dengan setiap gerakan.',
    details: ['Berat Total 0.8 Karat', 'Emas Mawar 18k'],
    materials: 'Emas Mawar 18k, Berlian',
    weight: 3.8,
    care: 'Aman untuk pembersih ultrasonik.',
    images: IMAGES.products['4'],
    category: 'Anting',
    tags: ['gift-her', 'anniversary', 'fine-jewelry']
  },

  // --- BRACELETS ---
  {
    id: '5',
    name: 'Oceanic Wave Bangle',
    collection: 'Koleksi Minimalis',
    price: 7800000, // Kategori Gelang Platinum/Emas (1.8JT - 30JT)
    description: 'Desain platinum cair yang meniru ombak laut. Modern, artistik, dan sangat nyaman dipakai.',
    details: ['Platinum Padat', 'Pengait engsel'],
    materials: 'Platinum',
    weight: 22.0,
    care: 'Poles dengan kain.',
    images: IMAGES.products['5'],
    category: 'Gelang',
    tags: ['gift-her', 'silver-series']
  },

  // --- ENGAGEMENT ---
  {
    id: '6',
    name: 'Solitaire Engagement Ring',
    collection: 'Koleksi Pernikahan',
    price: 19500000, // Kategori Cincin Berlian (10JT+)
    description: 'Simbol cinta tertinggi. Berlian 2.0 karat dengan kejernihan sempurna dalam setting platinum klasik.',
    details: ['Berlian GIA 2.0 Karat', 'Cincin Platinum'],
    materials: 'Platinum, Berlian',
    weight: 5.2,
    care: 'Pembersihan profesional.',
    images: IMAGES.products['6'],
    category: 'Cincin Tunangan',
    tags: ['engagement', 'fine-jewelry']
  },
  {
    id: 'e2',
    name: 'Eternal Vows Couple Rings',
    collection: 'Koleksi Pernikahan',
    price: 6500000, // Kategori Cincin Emas (1.5JT - 25JT)
    description: 'Cincin pasangan dengan berlian tersembunyi di bagian dalam. Ikatan rahasia yang hanya diketahui oleh Anda berdua.',
    details: ['Set 2 cincin', 'Bisa diukir', 'Emas Putih 18k'],
    materials: 'Emas Putih 18k',
    weight: 9.0,
    care: 'Poles secara teratur.',
    images: IMAGES.products['e2'],
    category: 'Cincin Pasangan',
    tags: ['engagement', 'wedding']
  },
  {
    id: 'e3',
    name: 'Custom Halo Ring',
    collection: 'Koleksi Pernikahan',
    price: 14800000, // Kategori Cincin Berlian (10JT+)
    description: 'Safir tengah dikelilingi oleh halo berlian micro-pavé. Desain vintage yang abadi.',
    details: ['Safir Biru', 'Halo Berlian 0.5ct', 'Platinum'],
    materials: 'Platinum, Safir, Berlian',
    weight: 6.0,
    care: 'Pembersihan profesional.',
    images: IMAGES.products['e3'],
    category: 'Cincin Tunangan Custom',
    tags: ['engagement', 'custom']
  },
  
  // --- FESTIVE / SILVER / GOLD ---
  {
    id: 'f1',
    name: 'Festive Gold Hairpin',
    collection: 'Emas Perayaan',
    price: 4200000, // Kategori Emas (Setara Aksesori/Anting)
    description: 'Elegansi tradisional untuk acara spesial. Terinspirasi oleh motif bunga nusantara.',
    details: ['Daun Emas 22k', 'Ditempa tangan'],
    materials: 'Emas 22k',
    weight: 15.0,
    care: 'Simpan di kotak beludru.',
    images: IMAGES.products['f1'],
    category: 'Perhiasan Mewah',
    tags: ['gold-series', 'gift-her']
  }
];

export const collections = [
  'Koleksi Minimalis', 
  'Warisan Kerajaan', 
  'Kemewahan Sehari-hari', 
  'Koleksi Pernikahan', 
  'Emas Perayaan', 
  'Karya Signature'
];

export const categories = [
  'Cincin', 
  'Anting', 
  'Kalung & Liontin', 
  'Gelang', 
  'Jam Tangan', 
  'Cincin Tunangan',
  'Cincin Pasangan',
  'Cincin Tunangan Custom'
];
