"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Package, Truck, Printer, ArrowRight, MapPin } from "lucide-react";

interface OrderData {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  apartment?: string;
  city: string;
  postalCode: string;
  country: string;
  phone?: string;
  shippingMethod: string;
  shippingCost: string;
  subtotal: string;
  total: string;
  status: string;
  trackingNumber: string;
  items: Array<{
    productId: string;
    productName: string;
    productSlug: string;
    size: string;
    quantity: number;
    price: number;
    image: string;
  }>;
  createdAt: string;
}

export default function OrderConfirmationPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [order, setOrder] = useState<OrderData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/orders/${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.order) {
          setOrder(data.order);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen pt-36 px-8 text-center font-mono text-xs text-zinc-500 flex flex-col items-center justify-center space-y-4">
        <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
        <p className="tracking-widest uppercase">LOCATING ORDER DISPATCH RECORD...</p>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen pt-36 px-8 text-center font-mono text-white flex flex-col items-center justify-center space-y-4">
        <h1 className="text-xl font-bold uppercase">ORDER RECORD NOT FOUND</h1>
        <p className="text-xs text-zinc-500">Order ID: {id}</p>
        <Link href="/shop" className="px-6 py-3 bg-white text-black font-bold text-xs uppercase">
          RETURN TO STORE
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-28 md:pt-36 pb-24 px-4 md:px-8 max-w-[1200px] mx-auto min-h-screen text-white">
      <div className="bg-zinc-950 border border-zinc-900 rounded p-6 md:p-12 space-y-8 shadow-2xl">
        {/* Top Success Banner */}
        <div className="text-center space-y-4 border-b border-zinc-900 pb-8">
          <div className="w-16 h-16 bg-emerald-950/80 border border-emerald-900 rounded-full flex items-center justify-center text-emerald-400 mx-auto">
            <CheckCircle2 size={32} />
          </div>
          <span className="text-[10px] font-mono text-emerald-400 tracking-[0.35em] uppercase block">
            DISPATCH CONFIRMED // NOCTURNAL WAREHOUSE
          </span>
          <h1 className="text-3xl md:text-5xl font-black font-mono tracking-tighter uppercase">
            ORDER {order.id}
          </h1>
          <p className="text-xs font-mono text-zinc-400 tracking-wider">
            A confirmation email has been dispatched to <span className="text-white font-bold">{order.email}</span>.
          </p>
        </div>

        {/* Order Meta Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-zinc-900/60 border border-zinc-850 rounded text-xs font-mono">
          <div>
            <span className="text-zinc-500 block text-[9px] uppercase tracking-widest">ORDER NUMBER</span>
            <span className="font-bold text-white uppercase">{order.id}</span>
          </div>
          <div>
            <span className="text-zinc-500 block text-[9px] uppercase tracking-widest">TRACKING CODE</span>
            <span className="font-bold text-emerald-400 uppercase">{order.trackingNumber}</span>
          </div>
          <div>
            <span className="text-zinc-500 block text-[9px] uppercase tracking-widest">CURRENT STATUS</span>
            <span className="font-bold text-white uppercase">{order.status}</span>
          </div>
          <div>
            <span className="text-zinc-500 block text-[9px] uppercase tracking-widest">TOTAL AUTHORIZED</span>
            <span className="font-bold text-white">${parseFloat(order.total).toFixed(2)}</span>
          </div>
        </div>

        {/* Dispatch Timeline */}
        <div className="border border-zinc-900 p-6 rounded space-y-4 bg-black">
          <h3 className="text-xs font-mono font-bold tracking-widest uppercase text-zinc-300">
            NOCTURNAL DISPATCH TIMELINE
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono">
            <div className="p-3 bg-zinc-900/60 border border-zinc-800 rounded space-y-1">
              <div className="flex items-center gap-2 text-emerald-400 font-bold">
                <Package size={14} />
                <span>01. ORDER QUEUED</span>
              </div>
              <p className="text-[10px] text-zinc-500">Order recorded into nocturnal queue.</p>
            </div>

            <div className="p-3 bg-zinc-900/60 border border-zinc-800 rounded space-y-1">
              <div className="flex items-center gap-2 text-zinc-400 font-bold">
                <Truck size={14} />
                <span>02. QUALITY SPEC CHECK</span>
              </div>
              <p className="text-[10px] text-zinc-500">500GSM garment inspection & seal.</p>
            </div>

            <div className="p-3 bg-zinc-900/60 border border-zinc-800 rounded space-y-1">
              <div className="flex items-center gap-2 text-zinc-400 font-bold">
                <MapPin size={14} />
                <span>03. NIGHT COURIER DISPATCH</span>
              </div>
              <p className="text-[10px] text-zinc-500">En route to {order.city}, {order.country}.</p>
            </div>
          </div>
        </div>

        {/* Address and Items Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-zinc-900 pt-8">
          {/* Address */}
          <div className="space-y-3 text-xs font-mono">
            <h3 className="font-bold tracking-widest uppercase text-zinc-300 border-b border-zinc-900 pb-2">
              DESTINATION ADDRESS
            </h3>
            <p className="text-white font-bold uppercase">
              {order.firstName} {order.lastName}
            </p>
            <p className="text-zinc-400 uppercase">
              {order.address} {order.apartment ? `, ${order.apartment}` : ""}
            </p>
            <p className="text-zinc-400 uppercase">
              {order.city}, {order.postalCode}
            </p>
            <p className="text-zinc-400 uppercase">{order.country}</p>
          </div>

          {/* Items Summary */}
          <div className="space-y-3 text-xs font-mono">
            <h3 className="font-bold tracking-widest uppercase text-zinc-300 border-b border-zinc-900 pb-2">
              DISPATCHED GARMENTS
            </h3>
            <div className="space-y-3">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center border-b border-zinc-900/60 pb-2">
                  <div className="flex items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.productName}
                      className="w-10 h-12 object-cover bg-zinc-900 rounded border border-zinc-800"
                    />
                    <div>
                      <span className="font-bold text-white uppercase block">{item.productName}</span>
                      <span className="text-[10px] text-zinc-500 uppercase">SIZE: {item.size} // QTY: {item.quantity}</span>
                    </div>
                  </div>
                  <span className="font-bold text-white">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Printable Button & Navigation */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-6 border-t border-zinc-900">
          <button
            onClick={() => window.print()}
            className="px-6 py-3 border border-zinc-800 rounded text-xs font-mono tracking-widest uppercase text-zinc-300 hover:border-zinc-500 transition-colors flex items-center gap-2"
          >
            <Printer size={14} />
            <span>PRINT ORDER RECEIPT</span>
          </button>

          <Link
            href="/shop"
            className="px-8 py-3 bg-white text-black font-mono text-xs font-bold tracking-widest uppercase rounded hover:bg-zinc-200 transition-colors flex items-center gap-2"
          >
            <span>RETURN TO STORE</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}
