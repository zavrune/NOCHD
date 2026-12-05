"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { X, Plus, Minus, Trash2, ArrowRight, ShieldCheck, Tag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function CartDrawer() {
  const { isCartOpen, closeCart, items, updateQuantity, removeFromCart, cartSubtotal } = useCart();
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
      setDiscount(0.1); // 10% off
      setPromoApplied(true);
    } else {
      setPromoError("INVALID CODE. TRY 'AFTERDARK'");
    }
  };

  const discountAmount = cartSubtotal * discount;
  const finalTotal = cartSubtotal - discountAmount;

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm"
          />

          {/* Drawer Container */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-zinc-950 border-l border-zinc-900 text-white flex flex-col justify-between shadow-2xl"
          >
            {/* Header */}
            <div className="p-6 border-b border-zinc-900 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-sm font-mono tracking-[0.25em] font-bold uppercase text-zinc-200">
                  CART // [{items.reduce((acc, i) => acc + i.quantity, 0)}]
                </span>
              </div>
              <button
                onClick={closeCart}
                className="p-2 text-zinc-400 hover:text-white transition-colors"
                aria-label="Close Cart"
              >
                <X size={20} />
              </button>
            </div>

            {/* Free Shipping Progress */}
            <div className="bg-zinc-900/50 px-6 py-3 border-b border-zinc-900 text-xs font-mono">
              {amountToFreeShipping <= 0 ? (
                <div className="text-emerald-400 flex items-center gap-2">
                  <ShieldCheck size={14} />
                  <span>FREE WORLDWIDE EXPRESS SHIPPING UNLOCKED</span>
                </div>
              ) : (
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[11px] text-zinc-400">
                    <span>ADD ${amountToFreeShipping.toFixed(2)} FOR FREE SHIPPING</span>
                    <span>{progressPercent.toFixed(0)}%</span>
                  </div>
                  <div className="w-full h-1 bg-zinc-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-white transition-all duration-300"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 divide-y divide-zinc-900/60">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-600 font-mono text-2xl font-bold">
                    00
                  </div>
                  <p className="text-xs font-mono text-zinc-400 tracking-widest uppercase">
                    YOUR CART IS EMPTY
                  </p>
                  <p className="text-xs text-zinc-600 max-w-xs font-sans">
                    The night is young. Discover the WINTER 001 — AFTER DARK collection.
                  </p>
                  <Link
                    href="/shop"
                    onClick={closeCart}
                    className="inline-block mt-4 px-6 py-3 bg-white text-black font-mono text-xs font-bold tracking-widest uppercase rounded hover:bg-zinc-200 transition-colors"
                  >
                    EXPLORE COLLECTION
                  </Link>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.cartItemId} className="pt-6 first:pt-0 flex gap-4">
                    <div className="w-20 h-24 bg-zinc-900 rounded overflow-hidden shrink-0 relative border border-zinc-850">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start gap-2">
                          <h4 className="text-xs font-bold tracking-wider font-mono text-white uppercase">
                            {item.name}
                          </h4>
                          <button
                            onClick={() => removeFromCart(item.cartItemId)}
                            className="text-zinc-600 hover:text-red-400 transition-colors"
                            title="Remove"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                        <div className="text-[10px] font-mono text-zinc-500 mt-1 uppercase flex items-center gap-2">
                          <span className="bg-zinc-900 border border-zinc-800 px-1.5 py-0.5 rounded text-zinc-300">
                            SIZE: {item.size}
                          </span>
                          <span>{item.collection}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center border border-zinc-800 rounded bg-zinc-900/60">
                          <button
                            onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                            className="p-1 text-zinc-400 hover:text-white"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="px-2 text-xs font-mono">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                            className="p-1 text-zinc-400 hover:text-white"
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                        <span className="text-xs font-mono font-bold text-white">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer / Summary */}
            {items.length > 0 && (
              <div className="p-6 border-t border-zinc-900 bg-zinc-950 space-y-4">
                {/* Promo Code input */}
                {!promoApplied ? (
                  <form onSubmit={handleApplyPromo} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="PROMO CODE (TRY: AFTERDARK)"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-1.5 text-xs font-mono text-white placeholder-zinc-600 focus:outline-none focus:border-zinc-500 uppercase tracking-wider"
                    />
                    <button
                      type="submit"
                      className="px-3 py-1.5 bg-zinc-800 text-zinc-200 text-xs font-mono hover:bg-zinc-700 rounded transition-colors"
                    >
                      APPLY
                    </button>
                  </form>
                ) : (
                  <div className="flex items-center justify-between text-xs font-mono text-emerald-400 bg-emerald-950/40 border border-emerald-900/60 px-3 py-2 rounded">
                    <div className="flex items-center gap-1.5">
                      <Tag size={12} />
                      <span>AFTERDARK (10% OFF APPLIED)</span>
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

                {/* Subtotal & Totals */}
                <div className="space-y-1.5 text-xs font-mono border-t border-zinc-900 pt-3">
                  <div className="flex justify-between text-zinc-400">
                    <span>SUBTOTAL</span>
                    <span>${cartSubtotal.toFixed(2)}</span>
                  </div>
                  {promoApplied && (
                    <div className="flex justify-between text-emerald-400">
                      <span>DISCOUNT (10%)</span>
                      <span>-${discountAmount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-zinc-400">
                    <span>SHIPPING</span>
                    <span>{amountToFreeShipping <= 0 ? "FREE" : "CALCULATED AT CHECKOUT"}</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-zinc-900">
                    <span>TOTAL</span>
                    <span>${finalTotal.toFixed(2)}</span>
                  </div>
                </div>

                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className="w-full py-4 bg-white text-black font-mono text-xs font-bold tracking-[0.2em] uppercase rounded flex items-center justify-center gap-2 hover:bg-zinc-200 transition-colors shadow-lg"
                >
                  <span>PROCEED TO CHECKOUT</span>
                  <ArrowRight size={16} />
                </Link>

                <p className="text-[10px] font-mono text-zinc-600 text-center tracking-widest uppercase">
                  TAXES INCLUDED // SECURE 256-BIT ENCRYPTION
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
