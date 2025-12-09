
import React, { useState, useEffect } from 'react';
import { useAuthStore } from '../store/authStore';
import { useCartStore } from '../store/cartStore';
import { useUIStore } from '../store/uiStore';
import { useOrderStore } from '../store/orderStore';
import { formatCurrency, cn } from '../lib/utils';
import { CopyIcon, VisaIcon, MastercardIcon, CheckCircleIcon, MapPinIcon, LockIcon, ChevronDownIcon } from '../components/icons';
import { Order, OrderStatus, Address } from '../types';

// Mock function to estimate distance from Jakarta based on city input
const getDistanceFromJakarta = (city: string): number => {
    const normalizedCity = city.trim().toLowerCase();
    if (normalizedCity.includes('jakarta')) return 10;
    if (normalizedCity.includes('bogor') || normalizedCity.includes('depok') || normalizedCity.includes('tangerang') || normalizedCity.includes('bekasi')) return 40;
    if (normalizedCity.includes('bandung')) return 150;
    if (normalizedCity.includes('semarang')) return 450;
    if (normalizedCity.includes('yogyakarta')) return 560;
    if (normalizedCity.includes('surabaya')) return 780;
    if (normalizedCity.includes('bali') || normalizedCity.includes('denpasar')) return 1150;
    if (normalizedCity.includes('medan')) return 1890;
    if (normalizedCity.includes('makassar')) return 1600;
    return 500; // Default Java avg
};

export const CheckoutPage: React.FC = () => {
    const { isAuthenticated, user, markVoucherUsed, saveUserAddress, updateUserAddress } = useAuthStore();
    const { setCurrentPage, addNotification } = useUIStore();
    const { items, totalPrice, clearCart } = useCartStore();
    const { placeOrder, isLoading: isProcessingOrder } = useOrderStore();
    
    // --- FORM STATE ---
    const [formData, setFormData] = useState({
        fullName: '',
        phone: '',
        country: 'Indonesia', // Hardcoded to Indonesia
        state: '',
        city: '',
        zip: '',
        rt: '',
        rw: '',
        address: '',
        billingSame: true
    });

    const [saveInfoToAccount, setSaveInfoToAccount] = useState(false);
    const [selectedAddressId, setSelectedAddressId] = useState<string>('');
    const [isAddressSelectorOpen, setIsAddressSelectorOpen] = useState(false);

    // --- SHIPPING & CALCULATION STATE ---
    const [shippingMethod, setShippingMethod] = useState<'standard' | 'express'>('standard');
    const [distance, setDistance] = useState<number>(0);
    const [shippingCost, setShippingCost] = useState<number>(0);
    const [voucherApplied, setVoucherApplied] = useState(false); 
    const [paymentMethod, setPaymentMethod] = useState('qris');

    // Voucher Eligibility Check
    const isEligibleForVoucher = isAuthenticated && user && !user.hasUsedWelcomeVoucher;

    // Pre-fill user data logic
    useEffect(() => {
        if (user) {
            // If not yet filled, set name
            if (!formData.fullName) {
                setFormData(prev => ({...prev, fullName: `${user.firstName} ${user.lastName}`, phone: '+62 '}));
            }
            
            // Auto-select default address
            if (user.addresses && user.addresses.length > 0 && !selectedAddressId) {
                const defaultAddr = user.addresses.find(a => a.isDefault) || user.addresses[0];
                populateForm(defaultAddr);
            }

            // Auto-apply voucher if eligible
            if (isEligibleForVoucher && !voucherApplied) {
                setVoucherApplied(true);
            }
        }
    }, [user, isEligibleForVoucher]);

    const populateForm = (addr: Address) => {
        setFormData({
            fullName: addr.fullName,
            phone: addr.phone,
            country: addr.country,
            state: addr.state,
            city: addr.city,
            zip: addr.zip,
            rt: addr.rt || '',
            rw: addr.rw || '',
            address: addr.address,
            billingSame: true // Reset to default behavior
        });
        setSelectedAddressId(addr.id);
        setSaveInfoToAccount(false); // Don't check save initially when selecting existing
    };

    const handleAddressSelect = (addr: Address) => {
        populateForm(addr);
        setIsAddressSelectorOpen(false);
    };

    // --- CALCULATION LOGIC ---
    useEffect(() => {
        // 1. Calculate Distance
        const dist = getDistanceFromJakarta(formData.city);
        setDistance(dist);

        // 2. Calculate Cost
        let baseRate = 0;
        let surcharge = 0;

        // Domestic Rates Only
        const isJabodetabek = dist < 100;
        baseRate = isJabodetabek ? 25000 : 40000; // Base Jakarta vs Islands

        if (dist < 200) surcharge = 0;
        else if (dist < 1000) surcharge = 10000;
        else surcharge = 25000;

        let total = baseRate + surcharge;
        if (shippingMethod === 'express') {
            total = total * 2; // 2x multiplier
        }

        setShippingCost(total);
    }, [formData.city, shippingMethod]);


    // --- TOTALS ---
    const voucherDiscount = (isEligibleForVoucher && voucherApplied) ? totalPrice * 0.08 : 0;
    const taxRate = 0.11;
    const taxAmount = (totalPrice - voucherDiscount) * taxRate;
    const finalTotal = (totalPrice - voucherDiscount) + taxAmount + shippingCost;


    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // NOTE: We DO NOT clear selectedAddressId here anymore.
        // This allows the user to "Edit" the currently selected address ID
        // and save those changes if they check the box.
    };

    const handlePlaceOrder = async () => {
        if (!formData.fullName || !formData.address || !formData.city) {
            addNotification({ type: 'error', message: 'Harap lengkapi detail pengiriman Anda.' });
            return;
        }

        const orderId = `SAS-${Math.floor(100000 + Math.random() * 900000)}`;
        const now = new Date();
        
        const deliveryDays = shippingMethod === 'express' ? 2 : 4;
        const deliveryDate = new Date();
        deliveryDate.setDate(deliveryDate.getDate() + deliveryDays);

        const courierName = shippingMethod === 'express' ? 'Sasméva Express Concierge' : 'Sasméva Prime Delivery';

        const newOrder: Order = {
            id: orderId,
            userId: user?.id,
            date: now.toISOString(),
            items: [...items],
            shipping: {
                method: courierName,
                cost: shippingCost,
                address: {
                    fullName: formData.fullName,
                    phone: formData.phone,
                    address: formData.address,
                    city: formData.city,
                    state: formData.state,
                    country: formData.country,
                    zip: formData.zip,
                    rt: formData.rt,
                    rw: formData.rw
                },
                trackingNumber: `TRK-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
                courier: 'Logistik Sasméva',
                estimatedDelivery: deliveryDate.toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
            },
            payment: {
                method: paymentMethod,
                total: finalTotal,
                subtotal: totalPrice,
                tax: taxAmount,
                discount: voucherDiscount
            },
            status: 'confirmed',
            timeline: [
                {
                    status: 'confirmed',
                    date: now.toLocaleString('id-ID'),
                    title: 'Pesanan Dikonfirmasi',
                    description: 'Pesanan Anda telah diterima dan pembayaran dikonfirmasi.',
                    completed: true
                },
                {
                    status: 'preparing',
                    date: '',
                    title: 'Menyiapkan Pesanan Anda',
                    description: 'Pemeriksaan kualitas, pembersihan, pemolesan, dan pengemasan premium.',
                    completed: false
                },
                {
                    status: 'shipped',
                    date: '',
                    title: 'Dikirim',
                    description: `Pesanan Anda telah meninggalkan atelier Jakarta kami melalui ${courierName}.`,
                    completed: false
                },
                {
                    status: 'out-for-delivery',
                    date: '',
                    title: 'Sedang Diantar',
                    description: 'Kurir sedang dalam perjalanan ke lokasi Anda.',
                    completed: false
                },
                {
                    status: 'delivered',
                    date: '',
                    title: 'Terkirim',
                    description: 'Paket berhasil dikirim.',
                    completed: false
                }
            ]
        };

        await placeOrder(newOrder);
        
        markVoucherUsed();

        // Logic: User checkbox "Simpan alamat ini"
        // Supports both Saving NEW address AND Updating EXISTING address
        if (saveInfoToAccount && isAuthenticated) {
             const addressPayload = {
                 fullName: formData.fullName,
                 phone: formData.phone,
                 address: formData.address,
                 city: formData.city,
                 state: formData.state,
                 country: formData.country,
                 zip: formData.zip,
                 rt: formData.rt,
                 rw: formData.rw,
                 isDefault: false // By default, checkout saves are not set as default unless explicit in account settings
             };

             if (selectedAddressId) {
                 // UPDATE EXISTING ADDRESS
                 // We need to preserve the 'isDefault' status of the existing address to avoid accidental reset
                 const existingAddress = user?.addresses.find(a => a.id === selectedAddressId);
                 const isDefault = existingAddress ? existingAddress.isDefault : false;

                 await updateUserAddress({
                     id: selectedAddressId,
                     ...addressPayload,
                     isDefault: isDefault || false
                 });
             } else {
                 // SAVE AS NEW ADDRESS
                 await saveUserAddress(addressPayload);
             }
        }

        clearCart();
        addNotification({ type: 'success', message: 'Pesanan berhasil dibuat!' });
        setCurrentPage('order-success', orderId);
        window.scrollTo(0,0);
    };

    if (items.length === 0) {
        return (
            <div className="container mx-auto text-center py-40 bg-[#0A0A0A] min-h-screen animate-fade-in">
                <h1 className="font-serif text-3xl text-[#D4AF37]">Tas Belanja Anda Kosong</h1>
                <p className="text-gray-400 mt-4">Tidak ada barang di tas Anda untuk checkout.</p>
                <button onClick={() => setCurrentPage('collections', 'all')} className="mt-8 px-8 py-3 border border-[#D4AF37] text-[#D4AF37] font-semibold tracking-widest uppercase text-sm hover:bg-[#D4AF37] hover:text-black transition-all duration-300">
                    Lanjut Berbelanja
                </button>
            </div>
        );
    }

    return (
        <div className="bg-[#0A0A0A] min-h-screen text-[#FAF9F6] animate-fade-in">
            <div className="container mx-auto px-4 lg:px-12 py-12">
                
                <h1 className="font-serif text-4xl md:text-5xl text-center text-[#D4AF37] mb-12 tracking-wide">Checkout Aman</h1>

                <div className="grid lg:grid-cols-12 gap-12">
                    
                    {/* LEFT COLUMN: INPUTS */}
                    <div className="lg:col-span-7 space-y-10">
                        
                        {/* 1. Recipient Info */}
                        <section>
                            <div className="flex justify-between items-center border-b border-gray-800 pb-4 mb-6">
                                <h2 className="font-serif text-2xl text-white">1. Informasi Penerima</h2>
                                
                                {/* Saved Address Selector */}
                                {isAuthenticated && user?.addresses && user.addresses.length > 0 && (
                                    <div className="relative">
                                        <button 
                                            onClick={() => setIsAddressSelectorOpen(!isAddressSelectorOpen)}
                                            className="text-sm text-[#D4AF37] flex items-center hover:underline uppercase tracking-wider font-bold"
                                        >
                                            Pilih Alamat Tersimpan <ChevronDownIcon className="ml-1 w-4 h-4" />
                                        </button>
                                        {isAddressSelectorOpen && (
                                            <div className="absolute right-0 top-full mt-2 w-72 bg-[#111] border border-[#D4AF37] shadow-xl z-50 max-h-60 overflow-y-auto">
                                                {user.addresses.map(addr => (
                                                    <div 
                                                        key={addr.id}
                                                        onClick={() => handleAddressSelect(addr)}
                                                        className="p-4 hover:bg-white/5 cursor-pointer border-b border-gray-800 last:border-0"
                                                    >
                                                        <div className="flex justify-between items-center mb-1">
                                                            <span className="font-bold text-white text-sm">{addr.fullName}</span>
                                                            {addr.isDefault && <span className="text-[10px] bg-[#D4AF37] text-black px-1">UTAMA</span>}
                                                        </div>
                                                        <p className="text-xs text-gray-400 line-clamp-2">{addr.address}</p>
                                                        <p className="text-xs text-gray-500 mt-1">{addr.city}, {addr.state}</p>
                                                    </div>
                                                ))}
                                                <div 
                                                    onClick={() => { setSelectedAddressId(''); setIsAddressSelectorOpen(false); setFormData({...formData, fullName: '', address: '', city: '', zip: '', state: '', phone: '', rt: '', rw: ''}); }}
                                                    className="p-3 text-center text-xs uppercase tracking-widest text-gray-400 hover:text-white cursor-pointer bg-gray-900"
                                                >
                                                    + Alamat Baru
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label htmlFor="fullName" className="text-xs uppercase tracking-wider text-gray-500">Nama Lengkap</label>
                                    <input 
                                        id="fullName"
                                        type="text" 
                                        name="fullName" 
                                        value={formData.fullName} 
                                        onChange={handleInputChange}
                                        autoComplete="name"
                                        className="w-full bg-white/5 border border-gray-700 p-4 focus:border-[#D4AF37] outline-none text-white transition-colors"
                                        placeholder="John Doe"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="phone" className="text-xs uppercase tracking-wider text-gray-500">Nomor Telepon</label>
                                    <input 
                                        id="phone"
                                        type="tel" 
                                        name="phone" 
                                        value={formData.phone} 
                                        onChange={handleInputChange}
                                        autoComplete="tel"
                                        className="w-full bg-white/5 border border-gray-700 p-4 focus:border-[#D4AF37] outline-none text-white transition-colors"
                                        placeholder="+62..."
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="country" className="text-xs uppercase tracking-wider text-gray-500">Negara</label>
                                    <input 
                                        id="country"
                                        type="text" 
                                        value="Indonesia" 
                                        disabled
                                        className="w-full bg-white/5 border border-gray-700 p-4 text-gray-400 cursor-not-allowed"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="state" className="text-xs uppercase tracking-wider text-gray-500">Provinsi</label>
                                    <input 
                                        id="state"
                                        type="text" 
                                        name="state" 
                                        value={formData.state} 
                                        onChange={handleInputChange}
                                        autoComplete="address-level1"
                                        className="w-full bg-white/5 border border-gray-700 p-4 focus:border-[#D4AF37] outline-none text-white transition-colors"
                                        placeholder="Jawa Barat, Bali, dll."
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="city" className="text-xs uppercase tracking-wider text-gray-500">Kota / Kabupaten</label>
                                    <input 
                                        id="city"
                                        type="text" 
                                        name="city" 
                                        value={formData.city} 
                                        onChange={handleInputChange}
                                        autoComplete="address-level2"
                                        className="w-full bg-white/5 border border-gray-700 p-4 focus:border-[#D4AF37] outline-none text-white transition-colors"
                                        placeholder="Masukkan Kota untuk Tarif"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="zip" className="text-xs uppercase tracking-wider text-gray-500">Kode Pos</label>
                                    <input 
                                        id="zip"
                                        type="text" 
                                        name="zip" 
                                        value={formData.zip} 
                                        onChange={handleInputChange}
                                        autoComplete="postal-code"
                                        className="w-full bg-white/5 border border-gray-700 p-4 focus:border-[#D4AF37] outline-none text-white transition-colors"
                                        placeholder="12345"
                                    />
                                </div>
                                
                                {/* RT / RW Fields */}
                                <div className="md:col-span-2 grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label htmlFor="rt" className="text-xs uppercase tracking-wider text-gray-500">RT</label>
                                        <input 
                                            id="rt"
                                            type="text" 
                                            name="rt" 
                                            value={formData.rt} 
                                            onChange={handleInputChange}
                                            className="w-full bg-white/5 border border-gray-700 p-4 focus:border-[#D4AF37] outline-none text-white transition-colors"
                                            placeholder="000"
                                            maxLength={4}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label htmlFor="rw" className="text-xs uppercase tracking-wider text-gray-500">RW</label>
                                        <input 
                                            id="rw"
                                            type="text" 
                                            name="rw" 
                                            value={formData.rw} 
                                            onChange={handleInputChange}
                                            className="w-full bg-white/5 border border-gray-700 p-4 focus:border-[#D4AF37] outline-none text-white transition-colors"
                                            placeholder="000"
                                            maxLength={4}
                                        />
                                    </div>
                                </div>

                                <div className="md:col-span-2 space-y-2">
                                    <label htmlFor="address" className="text-xs uppercase tracking-wider text-gray-500">Alamat Lengkap</label>
                                    <input 
                                        id="address"
                                        type="text" 
                                        name="address" 
                                        value={formData.address} 
                                        onChange={handleInputChange}
                                        autoComplete="street-address"
                                        className="w-full bg-white/5 border border-gray-700 p-4 focus:border-[#D4AF37] outline-none text-white transition-colors"
                                        placeholder="Jalan, Apartemen, Unit..."
                                    />
                                </div>
                            </div>
                            
                            {/* Option to save/update address */}
                            {isAuthenticated && (
                                <div className="mt-4 flex items-center animate-fade-in">
                                    <input 
                                        type="checkbox"
                                        id="saveAddress" 
                                        checked={saveInfoToAccount} 
                                        onChange={(e) => setSaveInfoToAccount(e.target.checked)}
                                        className="w-4 h-4 accent-[#D4AF37] bg-gray-800 border-gray-600 cursor-pointer"
                                    />
                                    <label htmlFor="saveAddress" className="ml-3 text-sm text-[#D4AF37] font-medium cursor-pointer">
                                        {selectedAddressId ? "Simpan alamat ini ke akun saya (Perbarui Data)" : "Simpan alamat ini ke akun saya"}
                                    </label>
                                </div>
                            )}

                            <div className="mt-4 flex items-center border-t border-gray-800 pt-4">
                                <input 
                                    type="checkbox" 
                                    id="billingSame"
                                    checked={formData.billingSame} 
                                    onChange={(e) => setFormData(prev => ({...prev, billingSame: e.target.checked}))}
                                    className="w-4 h-4 accent-[#D4AF37] bg-gray-800 border-gray-600 cursor-pointer"
                                />
                                <label htmlFor="billingSame" className="ml-3 text-sm text-gray-400 cursor-pointer">
                                    Gunakan alamat yang sama untuk penagihan
                                </label>
                            </div>
                        </section>

                        {/* 2. Shipping Options */}
                        <section>
                            <h2 className="font-serif text-2xl text-white mb-6 border-b border-gray-800 pb-4">2. Metode Pengiriman</h2>
                            
                            {/* Auto Calculation Display */}
                            <div className="bg-gradient-to-r from-[#111] to-[#0A0A0A] border border-[#D4AF37]/30 p-6 mb-6 rounded-sm relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-2 opacity-10">
                                    <MapPinIcon className="w-24 h-24 text-[#D4AF37]" />
                                </div>
                                <h3 className="text-[#D4AF37] text-sm font-bold uppercase tracking-widest mb-4">Biaya Pengiriman (Otomatis)</h3>
                                <div className="grid grid-cols-2 gap-4 text-sm">
                                    <div>
                                        <p className="text-gray-500">Tujuan</p>
                                        <p className="text-white font-medium">{formData.city || '-'}, Indonesia</p>
                                    </div>
                                    <div>
                                        <p className="text-gray-500">Jarak dari Jakarta</p>
                                        <p className="text-white font-medium">{distance > 0 ? `${distance.toLocaleString()} km` : 'Menghitung...'}</p>
                                    </div>
                                    <div>
                                        <p className="text-gray-500">Metode</p>
                                        <p className="text-white font-medium">{shippingMethod === 'standard' ? 'Sasméva Prime' : 'Sasméva Express'}</p>
                                    </div>
                                    <div>
                                        <p className="text-gray-500">Estimasi Biaya</p>
                                        <p className="text-[#D4AF37] font-bold text-lg">{formatCurrency(shippingCost)}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                {/* Option 1: Standard */}
                                <div 
                                    onClick={() => setShippingMethod('standard')}
                                    className={cn(
                                        "relative p-6 border cursor-pointer transition-all duration-300 flex justify-between items-center",
                                        shippingMethod === 'standard' ? "border-[#D4AF37] bg-[#D4AF37]/5" : "border-gray-800 bg-white/5 hover:border-gray-600"
                                    )}
                                >
                                    <div className="flex items-center">
                                        <div className={cn("w-5 h-5 rounded-full border-2 flex items-center justify-center mr-4", shippingMethod === 'standard' ? "border-[#D4AF37]" : "border-gray-500")}>
                                            {shippingMethod === 'standard' && <div className="w-2.5 h-2.5 rounded-full bg-[#D4AF37]" />}
                                        </div>
                                        <div>
                                            <h4 className="text-white font-medium text-lg">
                                                Sasméva Prime Delivery
                                            </h4>
                                            <p className="text-gray-400 text-sm mt-1">
                                                3-5 Hari Kerja
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Option 2: Express */}
                                <div 
                                    onClick={() => setShippingMethod('express')}
                                    className={cn(
                                        "relative p-6 border cursor-pointer transition-all duration-300 flex justify-between items-center",
                                        shippingMethod === 'express' ? "border-[#D4AF37] bg-[#D4AF37]/5" : "border-gray-800 bg-white/5 hover:border-gray-600"
                                    )}
                                >
                                     <div className="flex items-center">
                                        <div className={cn("w-5 h-5 rounded-full border-2 flex items-center justify-center mr-4", shippingMethod === 'express' ? "border-[#D4AF37]" : "border-gray-500")}>
                                            {shippingMethod === 'express' && <div className="w-2.5 h-2.5 rounded-full bg-[#D4AF37]" />}
                                        </div>
                                        <div>
                                            <h4 className="text-white font-medium text-lg">
                                                Sasméva Express Concierge
                                            </h4>
                                            <p className="text-gray-400 text-sm mt-1">
                                                1-2 Hari Kerja • Layanan prioritas eksklusif
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* 3. Payment Method */}
                         <section>
                            <h2 className="font-serif text-2xl text-white mb-6 border-b border-gray-800 pb-4">3. Informasi Pembayaran</h2>
                            <div className="space-y-4">
                                <button onClick={() => setPaymentMethod('qris')} className={cn('w-full text-left p-6 border transition-colors flex items-center justify-between', paymentMethod === 'qris' ? 'border-[#D4AF37] bg-[#D4AF37]/5' : 'border-gray-700 hover:border-gray-500')}>
                                    <span className="font-medium text-lg">Pembayaran QRIS</span>
                                    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/QRIS_logo.svg/1200px-QRIS_logo.svg.png" alt="QRIS" className="h-6 opacity-80 invert" />
                                </button>
                                {paymentMethod === 'qris' && (
                                    <div className="p-6 bg-white rounded-lg flex justify-center">
                                        <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=SasmévaLuxury" alt="QR Code" className="w-40 h-40" />
                                    </div>
                                )}

                                <button onClick={() => setPaymentMethod('card')} className={cn('w-full text-left p-6 border transition-colors flex items-center justify-between', paymentMethod === 'card' ? 'border-[#D4AF37] bg-[#D4AF37]/5' : 'border-gray-700 hover:border-gray-500')}>
                                     <span className="font-medium text-lg">Kartu Kredit / Debit</span>
                                     <div className="flex space-x-2">
                                         <VisaIcon className="h-6 w-auto" />
                                         <MastercardIcon className="h-6 w-auto" />
                                     </div>
                                </button>
                                {paymentMethod === 'card' && (
                                    <div className="p-6 border border-gray-700 bg-white/5 space-y-4 animate-fade-in">
                                        <input type="text" placeholder="Nomor Kartu" className="w-full bg-black border border-gray-700 p-3 rounded-sm text-white" />
                                        <div className="grid grid-cols-2 gap-4">
                                            <input type="text" placeholder="BB / TT" className="w-full bg-black border border-gray-700 p-3 rounded-sm text-white" />
                                            <input type="text" placeholder="CVC" className="w-full bg-black border border-gray-700 p-3 rounded-sm text-white" />
                                        </div>
                                    </div>
                                )}

                                <button onClick={() => setPaymentMethod('transfer')} className={cn('w-full text-left p-6 border transition-colors flex items-center justify-between', paymentMethod === 'transfer' ? 'border-[#D4AF37] bg-[#D4AF37]/5' : 'border-gray-700 hover:border-gray-500')}>
                                    <span className="font-medium text-lg">Transfer Bank</span>
                                    <span className="text-gray-400 text-sm">BCA, Mandiri</span>
                                </button>
                                {paymentMethod === 'transfer' && (
                                    <div className="p-6 border border-gray-700 bg-white/5 space-y-3 animate-fade-in">
                                        <div className="flex justify-between text-sm text-gray-300 border-b border-gray-800 pb-2"><span>Bank Mandiri</span> <span className="flex items-center">123-456-7890 <CopyIcon className="ml-2 w-4 h-4 cursor-pointer text-[#D4AF37]" /></span></div>
                                        <div className="flex justify-between text-sm text-gray-300"><span>Bank BCA</span> <span className="flex items-center">098-765-4321 <CopyIcon className="ml-2 w-4 h-4 cursor-pointer text-[#D4AF37]" /></span></div>
                                    </div>
                                )}
                            </div>
                        </section>

                    </div>

                    {/* RIGHT COLUMN: SUMMARY */}
                    <div className="lg:col-span-5">
                        <div className="sticky top-24 bg-[#111] border border-gray-800 p-8 rounded-sm shadow-2xl">
                            <h2 className="font-serif text-2xl text-[#D4AF37] mb-6">Ringkasan Pesanan</h2>
                            
                            {/* Product List */}
                            <div className="space-y-6 mb-8 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                                {items.map(item => (
                                    <div key={item.id} className="flex gap-4">
                                        <div className="w-20 h-20 bg-gray-900 border border-gray-800 flex-shrink-0">
                                            <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                                        </div>
                                        <div className="flex-grow">
                                            <h3 className="text-white font-medium text-sm">{item.name}</h3>
                                            <p className="text-gray-500 text-xs mt-1">{item.materials} • {item.weight}g</p>
                                            <div className="flex justify-between items-center mt-2">
                                                <p className="text-gray-400 text-xs">Jml: {item.quantity}</p>
                                                <p className="text-[#D4AF37] text-sm">{formatCurrency(item.price * item.quantity)}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Voucher - ONLY SHOW IF ELIGIBLE */}
                            {isEligibleForVoucher ? (
                                <div className="mb-8 animate-fade-in">
                                    <div 
                                        className={cn(
                                            "flex items-center justify-between p-4 border rounded-sm transition-colors", 
                                            voucherApplied ? "border-[#D4AF37] bg-[#D4AF37]/10" : "border-gray-700"
                                        )}
                                    >
                                        <div className="flex items-center">
                                            <div className={cn("w-5 h-5 rounded-full border flex items-center justify-center mr-3", voucherApplied ? "border-[#D4AF37] bg-[#D4AF37]" : "border-gray-500")}>
                                                {voucherApplied && <CheckCircleIcon className="w-3 h-3 text-black" />}
                                            </div>
                                            <div>
                                                <p className={cn("text-sm font-medium", voucherApplied ? "text-[#D4AF37]" : "text-gray-300")}>Penawaran Selamat Datang</p>
                                                <p className="text-xs text-gray-500">Diskon 8% Pembelian Pertama</p>
                                            </div>
                                        </div>
                                        <button 
                                            onClick={() => setVoucherApplied(!voucherApplied)} 
                                            className="text-xs uppercase font-bold tracking-wider underline hover:text-[#D4AF37]"
                                        >
                                            {voucherApplied ? 'Hapus' : 'Pakai'}
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                null
                            )}

                            {/* Financials */}
                            <div className="space-y-3 pt-6 border-t border-gray-800">
                                <div className="flex justify-between text-gray-400 text-sm">
                                    <span>Subtotal</span>
                                    <span>{formatCurrency(totalPrice)}</span>
                                </div>
                                <div className="flex justify-between text-gray-400 text-sm">
                                    <span>Pengiriman</span>
                                    <span>{formatCurrency(shippingCost)}</span>
                                </div>
                                {isEligibleForVoucher && voucherApplied && (
                                    <div className="flex justify-between text-green-400 text-sm">
                                        <span>Voucher Pengguna Baru (8%)</span>
                                        <span>-{formatCurrency(voucherDiscount)}</span>
                                    </div>
                                )}
                                <div className="flex justify-between text-gray-400 text-sm">
                                    <span>Pajak (11%) & Admin</span>
                                    <span>{formatCurrency(taxAmount)}</span>
                                </div>
                                
                                <div className="flex justify-between items-end pt-6 mt-4 border-t border-gray-800">
                                    <span className="text-lg font-serif text-white">Total Pembayaran</span>
                                    <span className="text-2xl font-bold text-[#D4AF37]">{formatCurrency(finalTotal)}</span>
                                </div>
                            </div>

                            <button 
                                onClick={handlePlaceOrder}
                                disabled={isProcessingOrder}
                                className={cn(
                                    "w-full mt-8 bg-[#D4AF37] text-black py-4 text-md font-bold tracking-widest uppercase transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.3)]",
                                    isProcessingOrder ? "opacity-70 cursor-wait" : "hover:bg-[#C5A572] hover:scale-[1.02]"
                                )}
                            >
                                {isProcessingOrder ? 'Memproses...' : 'Bayar Sekarang'}
                            </button>
                            <p className="text-center text-xs text-gray-600 mt-4 flex justify-center items-center gap-2">
                                <LockIcon className="w-3 h-3" /> Pembayaran Terenkripsi & Aman
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};
