
import React, { useEffect, useState } from 'react';
import { useOrderStore } from '../store/orderStore';
import { useUIStore } from '../store/uiStore';
import { Order, OrderStatus } from '../types';
import { cn } from '../lib/utils';
import { CheckCircleIcon, MapPinIcon } from '../components/icons';

interface OrderTrackingPageProps {
  orderId: string;
}

// Icons for statuses
const StatusIcon: React.FC<{ status: OrderStatus; current: OrderStatus; completed: boolean }> = ({ status, current, completed }) => {
    if (completed) return <div className="w-8 h-8 rounded-full bg-[#D4AF37] flex items-center justify-center text-black"><CheckCircleIcon className="w-5 h-5" /></div>;
    if (status === current) return <div className="w-8 h-8 rounded-full bg-[#D4AF37] border-4 border-black ring-2 ring-[#D4AF37] animate-pulse"></div>;
    return <div className="w-8 h-8 rounded-full bg-gray-800 border-2 border-gray-600"></div>;
};

export const OrderTrackingPage: React.FC<OrderTrackingPageProps> = ({ orderId }) => {
  const { getOrder, updateOrderStatus } = useOrderStore();
  const { setCurrentPage } = useUIStore();
  const [order, setOrder] = useState<Order | undefined>(getOrder(orderId));

  // Simulate live updates for the demo
  useEffect(() => {
    if (!order) return;

    const sequence: OrderStatus[] = ['confirmed', 'preparing', 'shipped', 'out-for-delivery', 'delivered'];
    let currentIndex = sequence.indexOf(order.status);

    // Just a mock interval to advance status for demonstration purposes if it's a new order
    const interval = setInterval(() => {
        if (currentIndex < 2) { // Advance only up to 'shipped' automatically for demo realism
             currentIndex++;
             const newStatus = sequence[currentIndex];
             updateOrderStatus(orderId, newStatus);
             setOrder(getOrder(orderId)); // Re-fetch
        }
    }, 5000);

    return () => clearInterval(interval);
  }, [orderId, updateOrderStatus]); // Removed 'order' dependency to prevent infinite loop on update

  if (!order) {
      return <div className="min-h-screen bg-[#0A0A0A] text-white flex items-center justify-center">Pesanan tidak ditemukan</div>;
  }

  const timelineSteps = [
      { id: 'confirmed', label: 'Pesanan Dikonfirmasi', desc: 'Kami telah menerima pesanan Anda.' },
      { id: 'preparing', label: 'Menyiapkan Pesanan', desc: 'Pemeriksaan kualitas & pengemasan premium.' },
      { id: 'shipped', label: 'Dikirim', desc: `${order.shipping.courier} telah mengambil paket Anda.` },
      { id: 'out-for-delivery', label: 'Sedang Diantar', desc: 'Harta karun Sasméva Anda akan tiba hari ini.' },
      { id: 'delivered', label: 'Terkirim', desc: 'Paket berhasil dikirim.' }
  ];

  const currentStepIndex = timelineSteps.findIndex(step => step.id === order.status);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#FAF9F6] py-20 animate-fade-in">
        <div className="container mx-auto px-4 lg:px-12">
            <div className="flex flex-col lg:flex-row gap-12">
                
                {/* LEFT: TRACKING INFO */}
                <div className="lg:w-2/3">
                    <div className="mb-12">
                        <button onClick={() => setCurrentPage('account')} className="text-gray-500 hover:text-[#D4AF37] mb-4 text-sm uppercase tracking-widest">← Kembali ke Akun</button>
                        <h1 className="font-serif text-4xl md:text-5xl text-[#D4AF37] mb-2">Lacak Pesanan Anda</h1>
                        <p className="text-gray-400">ID Pesanan: <span className="text-white font-mono">{order.id}</span></p>
                    </div>

                    <div className="bg-[#111] border border-gray-800 p-8 rounded-sm shadow-2xl mb-8">
                        <div className="flex flex-col md:flex-row justify-between md:items-center mb-8 pb-8 border-b border-gray-800">
                            <div>
                                <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Estimasi Pengiriman</p>
                                <p className="text-xl text-white font-serif">{order.shipping.estimatedDelivery}</p>
                            </div>
                            <div className="mt-4 md:mt-0">
                                <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Kurir</p>
                                <p className="text-lg text-[#D4AF37]">{order.shipping.courier}</p>
                                <p className="text-sm text-gray-400 tracking-wider">#{order.shipping.trackingNumber}</p>
                            </div>
                        </div>

                        {/* Vertical Timeline */}
                        <div className="relative">
                            {timelineSteps.map((step, index) => {
                                const isCompleted = index <= currentStepIndex;
                                const isCurrent = index === currentStepIndex;
                                
                                return (
                                    <div key={step.id} className="flex gap-6 mb-8 last:mb-0 relative">
                                        {/* Line connector */}
                                        {index !== timelineSteps.length - 1 && (
                                            <div className={cn(
                                                "absolute left-4 top-10 bottom-[-32px] w-0.5 transition-colors duration-500",
                                                isCompleted ? "bg-[#D4AF37]" : "bg-gray-800"
                                            )}></div>
                                        )}
                                        
                                        <div className="relative z-10">
                                            <StatusIcon status={step.id as OrderStatus} current={order.status} completed={index < currentStepIndex} />
                                        </div>
                                        
                                        <div className={cn("pt-1 transition-opacity duration-500", isCompleted ? "opacity-100" : "opacity-50")}>
                                            <h4 className={cn("text-lg font-medium", isCurrent ? "text-[#D4AF37]" : "text-white")}>{step.label}</h4>
                                            <p className="text-sm text-gray-400 mt-1">{step.desc}</p>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </div>

                {/* RIGHT: ORDER PREVIEW */}
                <div className="lg:w-1/3">
                    <div className="bg-[#111] border border-gray-800 p-6 sticky top-24">
                        <h3 className="font-serif text-xl text-white mb-6 border-b border-gray-800 pb-4">Isi Paket</h3>
                        <div className="space-y-4">
                            {order.items.map(item => (
                                <div key={item.id} className="flex gap-4">
                                    <div className="w-16 h-16 bg-gray-900 border border-gray-800 flex-shrink-0">
                                        <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                                    </div>
                                    <div>
                                        <p className="text-white text-sm font-medium line-clamp-1">{item.name}</p>
                                        <p className="text-gray-500 text-xs mt-1">Jml: {item.quantity}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="mt-8 pt-6 border-t border-gray-800">
                             <h4 className="text-sm text-gray-400 mb-2">Alamat Pengiriman</h4>
                             <p className="text-white text-sm leading-relaxed">
                                 {order.shipping.address.fullName}<br/>
                                 {order.shipping.address.address}<br/>
                                 {(order.shipping.address.rt || order.shipping.address.rw) && (
                                     <>RT {order.shipping.address.rt || '-'} / RW {order.shipping.address.rw || '-'}<br/></>
                                 )}
                                 {order.shipping.address.city}, {order.shipping.address.state} {order.shipping.address.zip}<br/>
                                 {order.shipping.address.country}
                             </p>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </div>
  );
};