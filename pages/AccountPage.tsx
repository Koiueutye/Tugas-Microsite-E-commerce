
import React, { useState, useEffect } from 'react';
import { useAuthStore } from '../store/authStore';
import { useUIStore } from '../store/uiStore';
import { useOrderStore } from '../store/orderStore';
import { Trash2Icon, MapPinIcon, PlusIcon, CheckCircleIcon, XIcon } from '../components/icons';
import { cn, formatCurrency } from '../lib/utils';
import { Address } from '../types';

const InputField: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = (props) => (
    <input 
        {...props}
        className="w-full bg-[#0A0A0A] border border-gray-700 text-white px-4 py-3 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] outline-none transition-all placeholder-gray-600 font-sans"
    />
);

const FormButton: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'danger' }> = ({ className, children, variant = 'primary', ...props }) => {
    const baseStyles = "w-full py-3 text-sm font-bold tracking-[0.15em] uppercase transition-all duration-300 flex items-center justify-center";
    const variants = {
        primary: "bg-[#D4AF37] text-black hover:bg-[#C5A572] shadow-[0_0_15px_rgba(212,175,55,0.2)]",
        secondary: "bg-transparent border border-gray-600 text-gray-300 hover:border-white hover:text-white",
        danger: "bg-red-900/20 border border-red-900 text-red-500 hover:bg-red-900/40 hover:text-red-400"
    };

    return (
        <button 
            {...props}
            className={cn(baseStyles, variants[variant], className)}
        >
            {children}
        </button>
    );
};

const AddressFormModal: React.FC<{ 
    initialData?: Address | null; 
    onClose: () => void; 
    onSave: (address: Omit<Address, 'id'> | Address) => void 
}> = ({ initialData, onClose, onSave }) => {
    const [formData, setFormData] = useState({
        fullName: initialData?.fullName || '',
        phone: initialData?.phone || '',
        address: initialData?.address || '',
        city: initialData?.city || '',
        state: initialData?.state || '',
        zip: initialData?.zip || '',
        rt: initialData?.rt || '',
        rw: initialData?.rw || '',
        country: initialData?.country || 'Indonesia',
        isDefault: initialData?.isDefault || false
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (initialData) {
            onSave({ ...formData, id: initialData.id });
        } else {
            onSave(formData);
        }
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
            <div className="bg-[#111] border border-[#D4AF37] w-full max-w-lg p-8 relative animate-fade-in max-h-[90vh] overflow-y-auto custom-scrollbar">
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-white">
                    <XIcon />
                </button>
                <h3 className="font-serif text-2xl text-[#D4AF37] mb-6">{initialData ? 'Edit Alamat' : 'Tambah Alamat Baru'}</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <InputField 
                        placeholder="Nama Lengkap" 
                        value={formData.fullName} 
                        onChange={e => setFormData({...formData, fullName: e.target.value})}
                        required 
                    />
                    <InputField 
                        placeholder="Nomor Telepon" 
                        value={formData.phone} 
                        onChange={e => setFormData({...formData, phone: e.target.value})}
                        required 
                    />
                    <div className="grid grid-cols-2 gap-4">
                        <InputField 
                            placeholder="Kota / Kabupaten" 
                            value={formData.city} 
                            onChange={e => setFormData({...formData, city: e.target.value})}
                            required 
                        />
                        <InputField 
                            placeholder="Provinsi" 
                            value={formData.state} 
                            onChange={e => setFormData({...formData, state: e.target.value})}
                            required 
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                         <InputField 
                            placeholder="Kode Pos" 
                            value={formData.zip} 
                            onChange={e => setFormData({...formData, zip: e.target.value})}
                            required 
                        />
                        <InputField 
                            placeholder="Negara" 
                            value={formData.country} 
                            disabled
                            className="opacity-50 cursor-not-allowed"
                        />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                         <InputField 
                            placeholder="RT" 
                            value={formData.rt} 
                            onChange={e => setFormData({...formData, rt: e.target.value})}
                            maxLength={4}
                        />
                        <InputField 
                            placeholder="RW" 
                            value={formData.rw} 
                            onChange={e => setFormData({...formData, rw: e.target.value})}
                            maxLength={4}
                        />
                    </div>

                    <InputField 
                        placeholder="Alamat Lengkap (Jalan, No, dsb)" 
                        value={formData.address} 
                        onChange={e => setFormData({...formData, address: e.target.value})}
                        required 
                    />

                    <div className="flex items-center py-2">
                        <input 
                            type="checkbox" 
                            id="defaultAddr"
                            checked={formData.isDefault} 
                            onChange={e => setFormData({...formData, isDefault: e.target.checked})}
                            className="w-4 h-4 accent-[#D4AF37] bg-gray-800 border-gray-600"
                        />
                        <label htmlFor="defaultAddr" className="ml-2 text-gray-300 text-sm">Atur sebagai alamat utama</label>
                    </div>

                    <FormButton type="submit">{initialData ? 'Simpan Perubahan' : 'Simpan Alamat'}</FormButton>
                </form>
            </div>
        </div>
    );
};

const SignInForm: React.FC<{ onSwitch: () => void }> = ({ onSwitch }) => {
    const { login, isLoading } = useAuthStore();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        login(email, password);
    };

    return (
        <div className="w-full max-w-md p-8 border border-gray-800/50 bg-[#050505] shadow-2xl">
            <h2 className="font-serif text-3xl text-center text-[#D4AF37] mb-2">Selamat Datang Kembali</h2>
            <p className="text-center text-gray-500 mb-8 text-sm">Masuk untuk mengakses akun eksklusif Sasméva Anda.</p>
            
            <form onSubmit={handleSubmit} className="space-y-5">
                 <div>
                    <InputField 
                        type="email" 
                        placeholder="Alamat Email" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required 
                    />
                </div>
                <div>
                    <InputField 
                        type="password" 
                        placeholder="Kata Sandi" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                <FormButton type="submit" disabled={isLoading}>
                    {isLoading ? 'Sedang Masuk...' : 'Masuk'}
                </FormButton>
            </form>
            
            <div className="mt-6 text-center">
                <p className="text-sm text-gray-500">
                    Belum punya akun? <button onClick={onSwitch} className="font-semibold text-[#D4AF37] hover:underline ml-1">Buat akun</button>
                </p>
                <button className="mt-3 text-xs text-gray-600 hover:text-gray-400 underline">Lupa Kata Sandi?</button>
            </div>
        </div>
    );
};

const SignUpForm: React.FC<{ onSwitch: () => void }> = ({ onSwitch }) => {
    const { register, isLoading } = useAuthStore();
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        register(firstName, lastName, email, password);
    };

    return (
        <div className="w-full max-w-md p-8 border border-[#D4AF37]/30 bg-[#050505] shadow-[0_0_40px_rgba(0,0,0,0.8)] relative">
            <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-[#D4AF37]/20"></div>
            <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-[#D4AF37]/20"></div>

            <h2 className="font-serif text-3xl text-center text-[#D4AF37] mb-2">Buat Akun</h2>
            <p className="text-center text-gray-500 mb-8 text-sm">Bergabunglah dengan Sasméva untuk pengalaman eksklusif.</p>
            
             <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                    <InputField 
                        type="text" 
                        placeholder="Nama Depan" 
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        required 
                    />
                    <InputField 
                        type="text" 
                        placeholder="Nama Belakang" 
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        required 
                    />
                </div>
                <InputField 
                    type="email" 
                    placeholder="Alamat Email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required 
                />
                <InputField 
                    type="password" 
                    placeholder="Kata Sandi" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required 
                />

                <FormButton type="submit" disabled={isLoading}>
                    {isLoading ? 'Membuat Akun...' : 'Buat Akun'}
                </FormButton>
            </form>
            <p className="text-center mt-6 text-sm text-gray-500">
                Sudah punya akun? <button onClick={onSwitch} className="font-semibold text-[#D4AF37] hover:underline ml-1">Masuk</button>
            </p>
        </div>
    );
};

const AccountDashboard: React.FC = () => {
    const { user, logout, saveUserAddress, deleteUserAddress, updateUserAddress } = useAuthStore();
    const { orders, fetchUserOrders, isLoading: loadingOrders } = useOrderStore();
    const { setCurrentPage } = useUIStore();
    const [activeTab, setActiveTab] = useState('profile');
    const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
    const [editingAddress, setEditingAddress] = useState<Address | null>(null);
    
    const navItems = [
        { id: 'profile', label: 'Profil Saya'},
        { id: 'orders', label: 'Riwayat Pesanan'},
        { id: 'addresses', label: 'Alamat Tersimpan'},
    ];

    useEffect(() => {
        if (activeTab === 'orders' && user?.id) {
            fetchUserOrders(user.id);
        }
    }, [activeTab, user?.id]);

    const handleSaveAddress = async (data: any) => {
        if (data.id) {
            await updateUserAddress(data);
        } else {
            await saveUserAddress(data);
        }
        setIsAddressModalOpen(false);
        setEditingAddress(null);
    };

    const handleEditAddress = (address: Address) => {
        setEditingAddress(address);
        setIsAddressModalOpen(true);
    }

    const handleSetDefault = async (address: Address) => {
        await updateUserAddress({ ...address, isDefault: true });
    }

    return (
        <div className="w-full max-w-6xl container mx-auto animate-fade-in">
            <div className="flex items-center justify-between mb-12">
                <h1 className="font-serif text-4xl text-white">Akun Saya</h1>
                <p className="text-gray-400">Selamat datang, <span className="text-[#D4AF37]">{user?.firstName}</span></p>
            </div>
            
            <div className="md:grid md:grid-cols-4 md:gap-12">
                <aside className="md:col-span-1 mb-8 md:mb-0">
                    <nav className="flex flex-col space-y-2">
                        {navItems.map(item => (
                             <button 
                                key={item.id}
                                onClick={() => setActiveTab(item.id)}
                                className={cn("text-left p-4 text-xs font-bold tracking-widest uppercase border-l-2 transition-all duration-300", activeTab === item.id ? 'border-[#D4AF37] text-black bg-[#D4AF37]' : 'border-gray-800 text-gray-400 hover:border-[#D4AF37] hover:text-white bg-[#111]')}
                             >{item.label}</button>
                        ))}
                        <button 
                            onClick={logout}
                            className="text-left p-4 text-xs font-bold tracking-widest uppercase border-l-2 border-gray-800 text-red-400 hover:border-red-500 hover:text-white bg-[#111] hover:bg-red-900/20 mt-8"
                        >Keluar</button>
                    </nav>
                </aside>
                <main className="md:col-span-3">
                    {activeTab === 'profile' && (
                        <div className="animate-fade-in">
                            <h2 className="font-serif text-2xl text-[#D4AF37] mb-6">Informasi Profil</h2>
                             <div className="p-8 bg-[#111] border border-gray-800 space-y-6 relative overflow-hidden">
                                {user?.avatar && (
                                    <img src={user.avatar} alt="Profil" className="w-20 h-20 rounded-full border-2 border-[#D4AF37] mb-4" />
                                )}
                                <div className="grid grid-cols-2 gap-8">
                                    <div>
                                        <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Nama Depan</p>
                                        <p className="text-white text-lg">{user?.firstName}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Nama Belakang</p>
                                        <p className="text-white text-lg">{user?.lastName}</p>
                                    </div>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Alamat Email</p>
                                    <p className="text-white text-lg">{user?.email}</p>
                                </div>
                            </div>
                        </div>
                    )}
                    {activeTab === 'orders' && (
                         <div className="animate-fade-in">
                            <h2 className="font-serif text-2xl text-[#D4AF37] mb-6">Riwayat Pesanan</h2>
                            
                            {loadingOrders ? (
                                <div className="p-12 text-center text-gray-500">Memuat pesanan Anda...</div>
                            ) : orders.length > 0 ? (
                                <div className="space-y-6">
                                    {orders.map((order) => (
                                        <div key={order.id} className="bg-[#111] border border-gray-800 p-6 hover:border-[#D4AF37]/30 transition-colors">
                                            <div className="flex justify-between items-start mb-6 pb-6 border-b border-gray-800">
                                                <div>
                                                    <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">No. Pesanan</p>
                                                    <p className="text-[#D4AF37] font-serif text-xl">{order.id}</p>
                                                </div>
                                                <div className="text-right">
                                                    <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Tanggal</p>
                                                    <p className="text-white">{new Date(order.date).toLocaleDateString()}</p>
                                                </div>
                                            </div>
                                            
                                            <div className="flex flex-col md:flex-row gap-6 items-center">
                                                {/* Thumbnail Preview (First 3 items) */}
                                                <div className="flex -space-x-4 overflow-hidden">
                                                    {order.items.slice(0, 3).map((item, idx) => (
                                                        <img 
                                                            key={idx}
                                                            src={item.images[0]} 
                                                            alt={item.name} 
                                                            className="w-16 h-16 object-cover rounded-full border-2 border-[#111]"
                                                        />
                                                    ))}
                                                    {order.items.length > 3 && (
                                                        <div className="w-16 h-16 rounded-full border-2 border-[#111] bg-gray-800 flex items-center justify-center text-xs font-bold text-white">
                                                            +{order.items.length - 3}
                                                        </div>
                                                    )}
                                                </div>
                                                
                                                <div className="flex-grow text-center md:text-left md:pl-4">
                                                    <p className="text-white font-medium">{order.items.length} Barang</p>
                                                    <p className="text-sm text-gray-400 mt-1">Status: <span className="capitalize text-[#D4AF37]">{order.status.replace(/-/g, ' ')}</span></p>
                                                </div>

                                                <div className="text-center md:text-right min-w-[120px]">
                                                    <p className="text-lg font-bold text-white mb-3">{formatCurrency(order.payment.total)}</p>
                                                    <button 
                                                        onClick={() => setCurrentPage('order-tracking', order.id)}
                                                        className="px-6 py-2 text-xs font-bold border border-gray-600 text-gray-300 uppercase tracking-widest hover:border-[#D4AF37] hover:text-white transition-colors"
                                                    >
                                                        Lacak Pesanan
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="p-12 bg-[#111] border border-gray-800 text-center text-gray-400 flex flex-col items-center justify-center min-h-[300px]">
                                    <p>Anda tidak memiliki pesanan terbaru.</p>
                                    <button 
                                        onClick={() => setCurrentPage('collections', 'all')} 
                                        className="mt-6 text-[#D4AF37] border-b border-[#D4AF37] pb-1 hover:text-white hover:border-white transition-colors"
                                    >
                                        Mulai Berbelanja
                                    </button>
                                </div>
                            )}
                        </div>
                    )}
                     {activeTab === 'addresses' && (
                         <div className="animate-fade-in">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="font-serif text-2xl text-[#D4AF37]">Alamat Tersimpan</h2>
                                <button 
                                    onClick={() => { setEditingAddress(null); setIsAddressModalOpen(true); }}
                                    className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest border border-[#D4AF37] px-4 py-2 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-all"
                                >
                                    <PlusIcon className="w-4 h-4"/> Tambah Alamat
                                </button>
                            </div>
                            
                            {user?.addresses && user.addresses.length > 0 ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {user.addresses.map((addr) => (
                                        <div 
                                            key={addr.id} 
                                            className={cn(
                                                "p-6 border bg-[#111] relative transition-all duration-300 group flex flex-col justify-between min-h-[200px]",
                                                addr.isDefault ? "border-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.15)]" : "border-gray-800 hover:border-gray-600"
                                            )}
                                        >
                                            <div>
                                                <div className="flex items-center justify-between mb-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className={cn("p-2 rounded-full", addr.isDefault ? "bg-[#D4AF37] text-black" : "bg-gray-900 text-[#D4AF37]")}>
                                                            <MapPinIcon className="w-5 h-5" />
                                                        </div>
                                                        <div>
                                                             <p className="font-bold text-white text-lg">{addr.fullName}</p>
                                                             {addr.isDefault && <span className="text-[10px] uppercase tracking-widest font-bold text-[#D4AF37] block">Utama</span>}
                                                        </div>
                                                    </div>
                                                </div>
                                                
                                                <div className="text-gray-400 space-y-1 text-sm leading-relaxed pl-2 border-l-2 border-gray-800 ml-1">
                                                    <p>{addr.address}</p>
                                                    {(addr.rt || addr.rw) && (
                                                        <p>RT {addr.rt || '-'} / RW {addr.rw || '-'}</p>
                                                    )}
                                                    <p>{addr.city}, {addr.state} {addr.zip}</p>
                                                    <p className="uppercase tracking-wide text-xs pt-2 text-gray-500">{addr.country}</p>
                                                    <p className="pt-2 text-white">{addr.phone}</p>
                                                </div>
                                            </div>

                                            <div className="flex gap-2 mt-6 pt-4 border-t border-gray-900">
                                                {!addr.isDefault && (
                                                    <button 
                                                        onClick={() => handleSetDefault(addr)}
                                                        className="flex-1 text-xs text-gray-500 hover:text-[#D4AF37] uppercase tracking-wide"
                                                    >
                                                        Set Utama
                                                    </button>
                                                )}
                                                <button onClick={() => handleEditAddress(addr)} className="flex-1 text-xs text-gray-300 hover:text-white uppercase tracking-wide font-semibold">Edit</button>
                                                <button onClick={() => deleteUserAddress(addr.id)} className="text-gray-600 hover:text-red-500"><Trash2Icon className="w-4 h-4" /></button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="p-12 bg-[#111] border border-gray-800 text-center text-gray-400 flex flex-col items-center justify-center min-h-[300px]">
                                    <MapPinIcon className="w-12 h-12 text-gray-700 mb-4" />
                                    <p>Anda tidak memiliki alamat tersimpan.</p>
                                </div>
                            )}
                        </div>
                    )}
                </main>
            </div>
            {isAddressModalOpen && (
                <AddressFormModal 
                    initialData={editingAddress}
                    onClose={() => setIsAddressModalOpen(false)}
                    onSave={handleSaveAddress}
                />
            )}
        </div>
    );
};

export const AccountPage: React.FC = () => {
  const [isLoginView, setIsLoginView] = useState(false);
  const { isAuthenticated } = useAuthStore();

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0A0A0A] py-24 px-4 relative overflow-hidden">
      {/* Ambient Background Effect */}
      <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-[#D4AF37]/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-blue-900/5 rounded-full blur-[120px] pointer-events-none"></div>

      {isAuthenticated ? (
        <AccountDashboard />
      ) : (
        <div className="animate-fade-in relative z-10">
             {isLoginView ? (
                <SignInForm onSwitch={() => setIsLoginView(false)} />
            ) : (
                <SignUpForm onSwitch={() => setIsLoginView(true)} />
            )}
        </div>
      )}
    </div>
  );
};