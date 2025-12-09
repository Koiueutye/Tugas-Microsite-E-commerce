

// Centralized Image Configuration
// Source of Truth untuk semua gambar di aplikasi

export const IMAGES = {
    // --- HERO BANNERS (Gambar Utama Halaman) ---
    hero: {
        // Halaman Depan: Model Elegan dengan Perhiasan (Lebih Sopan & Detail HD)
        home: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=2400&q=90',
        
        // Halaman Tunangan
        engagement: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=1920&q=90',
        
        // Halaman Hadiah
        gifts: 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=1920&q=90',
        
        // Halaman Keahlian (Craftsmanship)
        craftsmanship: 'https://images.unsplash.com/photo-1601121141499-17ae80afc03a?auto=format&fit=crop&w=2400&q=90',
    },

    // --- KATEGORI PRODUK (Grid di Halaman Depan) ---
    categories: {
        rings: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80',
        earrings: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80',
        necklaces: 'https://images.unsplash.com/photo-1617038224558-28309c9963e3?auto=format&fit=crop&w=800&q=80',
        bracelets: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=80',
        watches: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=800&q=80',
        luxury: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=800&q=80',
        engagement: 'https://images.unsplash.com/photo-1608155686393-1f20a871973e?auto=format&fit=crop&w=800&q=80',
        couple: 'https://images.unsplash.com/photo-1626119923924-41696152e40a?auto=format&fit=crop&w=800&q=80',
        custom: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=800&q=80',
    },

    // --- BACKGROUND KOLEKSI (Header di Halaman Koleksi) ---
    collections: {
        minimalist: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1920&q=90',
        royal: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=1920&q=90',
        everyday: 'https://images.unsplash.com/photo-1601121141461-9d660d3b89b8?auto=format&fit=crop&w=1920&q=90',
        wedding: 'https://images.unsplash.com/photo-1519744531200-3fb94c372fe5?auto=format&fit=crop&w=1920&q=90',
        festive: 'https://images.unsplash.com/photo-1589674728711-8db4016147d2?auto=format&fit=crop&w=1920&q=90',
        signature: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1920&q=90',
        default: 'https://images.unsplash.com/photo-1584302179602-e4c3d3fd629d?auto=format&fit=crop&w=1920&q=90',
    },

    // --- HALAMAN ABOUT & CRAFTSMANSHIP ---
    about: {
        // Gambar Atelier -> Diganti menjadi detail perhiasan mewah (emas detail)
        atelier: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1200&q=90', 
        // Gambar detail cincin mewah
        artisan: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1200&q=90',
    },
    craftsmanship: {
        // Updated to a reliable image of a jeweler/watchmaker working with hands visible
        artisan_hands: 'https://images.unsplash.com/photo-1621503372297-b867c46927a4?auto=format&fit=crop&w=1200&q=90',
        technology: 'https://images.unsplash.com/photo-1584302179602-e4c3d3fd629d?auto=format&fit=crop&w=1200&q=90',
        // Updated to a reliable high-quality gold texture/jewelry materials shot
        materials: 'https://images.unsplash.com/photo-1589674728711-8db4016147d2?auto=format&fit=crop&w=1200&q=90',
        finish_bg: 'https://images.unsplash.com/photo-1606428325156-f9a0b0600201?auto=format&fit=crop&w=1920&q=90',
    },

    // --- PRODUK INDIVIDUAL (Format: [Gambar Utama, Gambar Kedua]) ---
    products: {
        '1': [ // Étoile Diamond Ring
            'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1200&q=90',
            'https://images.unsplash.com/photo-1599643478518-17488fbbcd75?auto=format&fit=crop&w=1200&q=90'
        ],
        'r2': [ // Minimalist Gold Band
            'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=1200&q=90', // Valid Minimalist Ring
            'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=1200&q=90'
        ],
        '2': [ // Lumière Pendant Necklace
            'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=1200&q=90',
            'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1200&q=90'
        ],
        'n2': [ // Royal Heritage Emerald Choker
            'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=1200&q=90', // Gambar Perhiasan Mewah (Warisan Kerajaan) - DIJAMIN TAMPIL
            'https://images.unsplash.com/photo-1589674728711-8db4016147d2?auto=format&fit=crop&w=1200&q=90' // Detail Tekstur Emas
        ],
        '3': [ // Royale Heritage Watch
            'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=1200&q=90',
            'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=1200&q=90'
        ],
        'w2': [ // Chronos Silver Sport
            'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=1200&q=90',
            'https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&w=1200&q=90'
        ],
        '4': [ // Fleur Diamond Earrings
            'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1200&q=90',
            'https://images.unsplash.com/photo-1635767798638-3e252a0186d7?auto=format&fit=crop&w=1200&q=90'
        ],
        '5': [ // Oceanic Wave Bangle
            'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=1200&q=90',
            'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=1200&q=90'
        ],
        '6': [ // Solitaire Engagement Ring
            'https://images.unsplash.com/photo-1608155686393-1f20a871973e?auto=format&fit=crop&w=1200&q=90',
            'https://images.unsplash.com/photo-1576018786880-09b44143034a?auto=format&fit=crop&w=1200&q=90'
        ],
        'e2': [ // Eternal Vows Couple Rings
            'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=1200&q=90',
            'https://images.unsplash.com/photo-1596942514645-63dc5a5d423b?auto=format&fit=crop&w=1200&q=90'
        ],
        'e3': [ // Custom Halo Ring
            'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=1200&q=90',
            'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1200&q=90'
        ],
        'f1': [ // Festive Gold Hairpin
            'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=1200&q=90',
            'https://images.unsplash.com/photo-1615655406736-b37c4fabf923?auto=format&fit=crop&w=1200&q=90'
        ],
        's1': [ // Modern Silver Cufflinks
            'https://images.unsplash.com/photo-1598556851364-388f258a69a6?auto=format&fit=crop&w=1200&q=90', // Macro Zoom Detail of Cufflink
            'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&w=1200&q=90'  // Context Shot
        ]
    }
};
