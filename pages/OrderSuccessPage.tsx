
import React from 'react';
import { useOrderStore } from '../store/orderStore';
import { useUIStore } from '../store/uiStore';
import { formatCurrency } from '../lib/utils';
import { CheckCircleIcon } from '../components/icons';

interface OrderSuccessPageProps {
  orderId: string;
}

export const OrderSuccessPage: React.FC<OrderSuccessPageProps> = ({ orderId }) => {
  const { getOrder } = useOrderStore();
  const { setCurrentPage } = useUIStore();
  const order = getOrder(orderId);

  if (!order) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center text-white">
        Pesanan tidak ditemukan.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#FAF9F6] py-20 animate-fade-in">
      <div className="container mx-auto px-4 max-w-4xl">
        
        <div className="text-center mb-16">
          <CheckCircleIcon className="w-24 h-24 text-[#D4AF37] mx-auto mb-6" />
          <h1 className="font-serif text-5xl text-white mb-4">Terima Kasih</h1>
          <p className="text-xl text-gray-400">Pesanan Anda telah dikonfirmasi.</p>
        </div>

        <div className="bg-[#111] border border-gray-800 p-8 md:p-12 shadow-2xl">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-gray-800 pb-8 mb-8">
            <div>
              <p className="text-sm text-gray-500 uppercase tracking-widest">Nomor Pesanan</p>
              <p className="text-2xl text-[#D4AF37] font-serif">{order.id}</p>
            </div>
            <div className="mt-4 md:mt-0 text-left md:text-right">
              <p className="text-sm text-gray-500 uppercase tracking-widest">Tanggal</p>
              <p className="text-white">{new Date(order.date).toLocaleDateString()}</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-12">
            <div>
              <h3 className="text-[#D4AF37] font-serif text-xl mb-4">Detail Pengiriman</h3>
              <p className="font-bold text-white mb-1">{order.shipping.address.fullName}</p>
              <div className="text-gray-400 leading-relaxed">
                <p>{order.shipping.address.address}</p>
                {(order.shipping.address.rt || order.shipping.address.rw) && (
                    <p>RT {order.shipping.address.rt || '-'} / RW {order.shipping.address.rw || '-'}</p>
                )}
                <p>{order.shipping.address.city}, {order.shipping.address.state} {order.shipping.address.zip}</p>
                <p>{order.shipping.address.country}</p>
                <p className="mt-2">{order.shipping.address.phone}</p>
              </div>
              <div className="mt-6">
                  <p className="text-sm text-gray-500 uppercase tracking-wide">Metode</p>
                  <p className="text-white">{order.shipping.method}</p>
              </div>
            </div>
            
            <div>
               <h3 className="text-[#D4AF37] font-serif text-xl mb-4">Ringkasan Pembayaran</h3>
               <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                      <span className="text-gray-400">Subtotal</span>
                      <span className="text-white">{formatCurrency(order.payment.subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                      <span className="text-gray-400">Pengiriman</span>
                      <span className="text-white">{formatCurrency(order.shipping.cost)}</span>
                  </div>
                  {order.payment.discount > 0 && (
                      <div className="flex justify-between text-green-400">
                          <span>Diskon</span>
                          <span>-{formatCurrency(order.payment.discount)}</span>
                      </div>
                  )}
                  <div className="flex justify-between">
                      <span className="text-gray-400">Pajak</span>
                      <span className="text-white">{formatCurrency(order.payment.tax)}</span>
                  </div>
                  <div className="flex justify-between border-t border-gray-700 pt-3 mt-2">
                      <span className="text-lg font-serif text-white">Total</span>
                      <span className="text-xl font-bold text-[#D4AF37]">{formatCurrency(order.payment.total)}</span>
                  </div>
               </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 mb-8">
             <h3 className="text-[#D4AF37] font-serif text-xl mb-6">Barang Dipesan</h3>
             <div className="space-y-4">
                {order.items.map((item) => (
                    <div key={item.id} className="flex items-center justify-between">
                         <div className="flex items-center space-x-4">
                             <div className="w-16 h-16 bg-gray-900 border border-gray-800">
                                <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                             </div>
                             <div>
                                 <p className="text-white font-medium">{item.name}</p>
                                 <p className="text-xs text-gray-500">Jml: {item.quantity}</p>
                             </div>
                         </div>
                         <p className="text-gray-300">{formatCurrency(item.price * item.quantity)}</p>
                    </div>
                ))}
             </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-12">
            <button 
                onClick={() => setCurrentPage('order-tracking', order.id)}
                className="flex-1 bg-[#D4AF37] text-black py-4 font-bold tracking-widest uppercase hover:bg-[#C5A572] transition-colors"
            >
                Lacak Pesanan Saya
            </button>
            <button 
                onClick={() => setCurrentPage('home')}
                className="flex-1 border border-gray-700 text-gray-300 py-4 font-bold tracking-widest uppercase hover:border-[#D4AF37] hover:text-white transition-colors"
            >
                Kembali ke Butik
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};