"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { Trash2, Plus, Minus, ArrowRight, ShieldCheck, Tag, ArrowLeft } from "lucide-react";

export default function CartPage() {
  const { items, updateQuantity, removeFromCart, cartSubtotal, clearCart } = useCart();
  const [promoCode, setPromoCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState("");

  const freeShippingThreshold = 200;
  const progressPercent = Math.min(100, (cartSubtotal / freeShippingThreshold) * 100);
  const amountToFreeShipping = freeShippingThreshold - cartSubtotal;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoError("");
    if (promoCode.trim().toUpperCase() === "AFTERDARK") {
      setDiscount(0.1);
      setPromoApplied(true);
    } else {
      setPromoError("INVALID CODE. TRY 'AFTERDARK'");
    }
  };

  const discountAmount = cartSubtotal * discount;
  const finalTotal = cartSubtotal - discountAmount;

  return (
    <div className="pt-28 md:pt-36 pb-24 px-4 md:px-8 max-w-[1400px] mx-auto min-h-screen text-white">
      <div className="mb-8 flex justify-between items-center border-b border-zinc-900 pb-6">
        <div>
          <span className="text-[10px] font-mono text-zinc-500 tracking-[0.3em] uppercase block mb-1">
            SHOPPING BAG ARCHIVE
          </span>
          <h1 className="text-3xl md:text-5xl font-black font-mono tracking-tighter uppercase">
            YOUR CART
          </h1>
        </div>
        <Link
          href="/shop"
          className="text-xs font-mono text-zinc-400 hover:text-white flex items-center gap-2 uppercase tracking-widest"
        >
          <ArrowLeft size={14} />
          <span>CONTINUE SHOPPING</span>
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="py-24 text-center border border-zinc-900 bg-zinc-950 rounded p-12 space-y-4">
          <p className="text-xs font-mono text-zinc-400 tracking-widest uppercase">
            YOUR CART IS CURRENTLY EMPTY
          </p>
          <p className="text-xs text-zinc-600 max-w-sm mx-auto">
            Discover heavyweight streetwear pieces from the WINTER 001 collection.
          </p>
          <Link
            href="/shop"
            className="inline-block px-8 py-3 bg-white text-black font-mono text-xs font-bold tracking-widest uppercase rounded hover:bg-zinc-200 transition-colors"
          >
            EXPLORE STORE
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Items List */}
          <div className="lg:col-span-8 space-y-6">
            {/* Free Shipping Banner */}
            <div className="bg-zinc-950 border border-zinc-900 p-4 rounded text-xs font-mono space-y-2">
              {amountToFreeShipping <= 0 ? (
                <div className="text-emerald-400 flex items-center gap-2">
                  <ShieldCheck size={16} />
                  <span>FREE WORLDWIDE EXPRESS SHIPPING UNLOCKED</span>
                </div>
              ) : (
                <>
                  <div className="flex justify-between text-zinc-400">
                    <span>ADD ${amountToFreeShipping.toFixed(2)} FOR FREE WORLDWIDE SHIPPING</span>
                    <span>{progressPercent.toFixed(0)}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-white transition-all duration-300"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </>
              )}
            </div>

            <div className="border border-zinc-900 bg-zinc-950 rounded divide-y divide-zinc-900">
              {items.map((item) => (
                <div key={item.cartItemId} className="p-6 flex flex-col sm:flex-row gap-6 items-start sm:items-center justify-between">
                  <div className="flex gap-4 items-center">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-24 object-cover bg-zinc-900 rounded border border-zinc-800"
                    />
                    <div>
                      <h3 className="text-sm font-bold font-mono text-white uppercase tracking-wider">
                        {item.name}
                      </h3>
                      <p className="text-[10px] font-mono text-zinc-500 uppercase mt-1">
                        SIZE: <span className="text-zinc-300 font-bold">{item.size}</span> // {item.collection}
                      </p>
                      <p className="text-xs font-mono text-white font-bold mt-2 sm:hidden">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto">
                    <div className="flex items-center border border-zinc-800 rounded bg-black">
                      <button
                        onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                        className="px-2.5 py-1 text-zinc-400 hover:text-white"
                      >
                        -
                      </button>
                      <span className="px-3 text-xs font-mono">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                        className="px-2.5 py-1 text-zinc-400 hover:text-white"
                      >
                        +
                      </button>
                    </div>

                    <span className="text-sm font-mono font-bold text-white hidden sm:block">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>

                    <button
                      onClick={() => removeFromCart(item.cartItemId)}
                      className="text-zinc-600 hover:text-red-400 p-2"
                      title="Remove"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center pt-2">
              <button
                onClick={clearCart}
                className="text-xs font-mono text-zinc-600 hover:text-zinc-300 uppercase tracking-widest"
              >
                CLEAR BAG
              </button>
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-4 bg-zinc-950 border border-zinc-900 p-6 md:p-8 rounded space-y-6 h-fit">
            <h3 className="text-sm font-bold font-mono tracking-widest uppercase border-b border-zinc-900 pb-4">
              ORDER SUMMARY
            </h3>

            {/* Promo Code Form */}
            {!promoApplied ? (
              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <input
                  type="text"
                  placeholder="PROMO CODE (TRY: AFTERDARK)"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className="w-full bg-black border border-zinc-800 rounded px-3 py-2 text-xs font-mono text-white placeholder-zinc-600 focus:outline-none focus:border-zinc-500 uppercase tracking-wider"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-zinc-800 text-zinc-200 text-xs font-mono hover:bg-zinc-700 rounded uppercase"
                >
                  APPLY
                </button>
              </form>
            ) : (
              <div className="flex items-center justify-between text-xs font-mono text-emerald-400 bg-emerald-950/40 border border-emerald-900/60 px-3 py-2 rounded">
                <div className="flex items-center gap-1.5">
                  <Tag size={12} />
                  <span>AFTERDARK (10% OFF)</span>
                </div>
                <button
                  onClick={() => {
                    setPromoApplied(false);
                    setDiscount(0);
                  }}
                  className="text-zinc-500 hover:text-white text-[10px]"
                >
                  REMOVE
                </button>
              </div>
            )}
            {promoError && (
              <p className="text-[10px] font-mono text-red-400">{promoError}</p>
            )}

            <div className="space-y-3 text-xs font-mono border-t border-zinc-900 pt-4">
              <div className="flex justify-between text-zinc-400">
                <span>SUBTOTAL</span>
                <span>${cartSubtotal.toFixed(2)}</span>
              </div>
              {promoApplied && (
                <div className="flex justify-between text-emerald-400">
                  <span>PROMO DISCOUNT (10%)</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-zinc-400">
                <span>ESTIMATED SHIPPING</span>
                <span>{amountToFreeShipping <= 0 ? "FREE" : "$15.00"}</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-white pt-3 border-t border-zinc-900">
                <span>TOTAL</span>
                <span>${finalTotal.toFixed(2)}</span>
              </div>
            </div>

            <Link
              href="/checkout"
              className="w-full py-4 bg-white text-black font-mono text-xs font-bold tracking-[0.2em] uppercase rounded flex items-center justify-center gap-2 hover:bg-zinc-200 transition-colors shadow-xl"
            >
              <span>PROCEED TO CHECKOUT</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
