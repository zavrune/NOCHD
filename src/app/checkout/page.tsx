"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { ShieldCheck, Lock, CreditCard, Truck, Check, ArrowRight } from "lucide-react";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, cartSubtotal, clearCart } = useCart();

  const [formData, setFormData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    apartment: "",
    city: "",
    postalCode: "",
    country: "Algeria",
    phone: "",
    shippingMethod: "express",
    paymentMethod: "card",
    cardNumber: "4242 •••• •••2 4242",
    cardExp: "12/28",
    cardCvc: "888",
  });

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const shippingCost = formData.shippingMethod === "overnight" ? 25 : cartSubtotal >= 200 ? 0 : 15;
  const total = cartSubtotal + shippingCost;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!formData.email || !formData.firstName || !formData.lastName || !formData.address || !formData.city) {
      setErrorMessage("PLEASE COMPLETE ALL REQUIRED CONTACT AND SHIPPING FIELDS.");
      return;
    }

    if (items.length === 0) {
      setErrorMessage("YOUR CART IS EMPTY.");
      return;
    }

    setSubmitting(true);

    try {
      const payload = {
        email: formData.email,
        firstName: formData.firstName,
        lastName: formData.lastName,
        address: formData.address,
        apartment: formData.apartment,
        city: formData.city,
        postalCode: formData.postalCode,
        country: formData.country,
        phone: formData.phone,
        shippingMethod: formData.shippingMethod,
        shippingCost,
        subtotal: cartSubtotal,
        total,
        paymentMethod: formData.paymentMethod,
        items: items.map((i) => ({
          productId: i.productId,
          productName: i.name,
          productSlug: i.slug,
          size: i.size,
          quantity: i.quantity,
          price: i.price,
          image: i.image,
        })),
      };

      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (data.success && data.order) {
        clearCart();
        router.push(`/order/${data.order.id}`);
      } else {
        setErrorMessage(data.error || "FAILED TO PROCESS ORDER. PLEASE TRY AGAIN.");
      }
    } catch (err) {
      setErrorMessage("NETWORK ERROR OCCURRED. PLEASE TRY AGAIN.");
    } finally {
      setSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="pt-36 pb-24 px-8 max-w-xl mx-auto text-center space-y-4 font-mono text-white">
        <h1 className="text-2xl font-bold uppercase">NO ITEMS IN BAG</h1>
        <p className="text-xs text-zinc-500">Please add items to your cart before proceeding to checkout.</p>
        <button
          onClick={() => router.push("/shop")}
          className="px-6 py-3 bg-white text-black font-bold text-xs uppercase"
        >
          GO TO STORE
        </button>
      </div>
    );
  }

  return (
    <div className="pt-28 md:pt-36 pb-24 px-4 md:px-8 max-w-[1500px] mx-auto min-h-screen text-white">
      {/* Checkout Title Header */}
      <div className="border-b border-zinc-900 pb-6 mb-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <span className="text-[10px] font-mono text-zinc-500 tracking-[0.3em] uppercase block mb-1">
            ENCRYPTED DISPATCH PROTOCOL
          </span>
          <h1 className="text-3xl md:text-5xl font-black font-mono tracking-tighter uppercase">
            A-NOCHD CHECKOUT
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 bg-emerald-950/40 border border-emerald-900 px-3 py-1.5 rounded">
          <Lock size={14} />
          <span>256-BIT SSL ENCRYPTED</span>
        </div>
      </div>

      <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Column: Contact & Shipping Form */}
        <div className="lg:col-span-7 space-y-8">
          {errorMessage && (
            <div className="p-4 bg-red-950/80 border border-red-900 text-red-300 text-xs font-mono rounded uppercase tracking-wider">
              {errorMessage}
            </div>
          )}

          {/* Section 1: Customer Info */}
          <div className="bg-zinc-950 border border-zinc-900 p-6 md:p-8 rounded space-y-4">
            <h2 className="text-xs font-mono font-bold tracking-[0.25em] text-zinc-300 uppercase border-b border-zinc-900 pb-3">
              01 // CONTACT INFORMATION
            </h2>
            <div className="space-y-4">
              <div>
                <label className="text-[10px] font-mono text-zinc-500 tracking-widest uppercase block mb-1">
                  EMAIL ADDRESS *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="NOCTURNAL@DOMAIN.COM"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full bg-black border border-zinc-800 rounded px-3 py-2.5 text-xs font-mono text-white placeholder-zinc-700 focus:outline-none focus:border-zinc-500 tracking-wider"
                />
              </div>

              <div>
                <label className="text-[10px] font-mono text-zinc-500 tracking-widest uppercase block mb-1">
                  PHONE NUMBER (FOR EXPRESS DISPATCH UPDATES)
                </label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="+213 555 0192"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full bg-black border border-zinc-800 rounded px-3 py-2.5 text-xs font-mono text-white placeholder-zinc-700 focus:outline-none focus:border-zinc-500 tracking-wider"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Delivery Address */}
          <div className="bg-zinc-950 border border-zinc-900 p-6 md:p-8 rounded space-y-4">
            <h2 className="text-xs font-mono font-bold tracking-[0.25em] text-zinc-300 uppercase border-b border-zinc-900 pb-3">
              02 // SHIPPING ADDRESS
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-mono text-zinc-500 tracking-widest uppercase block mb-1">
                  FIRST NAME *
                </label>
                <input
                  type="text"
                  name="firstName"
                  required
                  placeholder="KARIM"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className="w-full bg-black border border-zinc-800 rounded px-3 py-2.5 text-xs font-mono text-white placeholder-zinc-700 focus:outline-none focus:border-zinc-500 tracking-wider uppercase"
                />
              </div>
              <div>
                <label className="text-[10px] font-mono text-zinc-500 tracking-widest uppercase block mb-1">
                  LAST NAME *
                </label>
                <input
                  type="text"
                  name="lastName"
                  required
                  placeholder="BENALI"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className="w-full bg-black border border-zinc-800 rounded px-3 py-2.5 text-xs font-mono text-white placeholder-zinc-700 focus:outline-none focus:border-zinc-500 tracking-wider uppercase"
                />
              </div>
            </div>

            <div>
              <label className="text-[10px] font-mono text-zinc-500 tracking-widest uppercase block mb-1">
                STREET ADDRESS *
              </label>
              <input
                type="text"
                name="address"
                required
                placeholder="14 RUE ABANE RAMDANE"
                value={formData.address}
                onChange={handleInputChange}
                className="w-full bg-black border border-zinc-800 rounded px-3 py-2.5 text-xs font-mono text-white placeholder-zinc-700 focus:outline-none focus:border-zinc-500 tracking-wider uppercase"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-[10px] font-mono text-zinc-500 tracking-widest uppercase block mb-1">
                  APARTMENT / SUITE
                </label>
                <input
                  type="text"
                  name="apartment"
                  placeholder="APT 3B"
                  value={formData.apartment}
                  onChange={handleInputChange}
                  className="w-full bg-black border border-zinc-800 rounded px-3 py-2.5 text-xs font-mono text-white placeholder-zinc-700 focus:outline-none focus:border-zinc-500 tracking-wider uppercase"
                />
              </div>
              <div>
                <label className="text-[10px] font-mono text-zinc-500 tracking-widest uppercase block mb-1">
                  CITY *
                </label>
                <input
                  type="text"
                  name="city"
                  required
                  placeholder="CONSTANTINE"
                  value={formData.city}
                  onChange={handleInputChange}
                  className="w-full bg-black border border-zinc-800 rounded px-3 py-2.5 text-xs font-mono text-white placeholder-zinc-700 focus:outline-none focus:border-zinc-500 tracking-wider uppercase"
                />
              </div>
              <div>
                <label className="text-[10px] font-mono text-zinc-500 tracking-widest uppercase block mb-1">
                  POSTAL CODE
                </label>
                <input
                  type="text"
                  name="postalCode"
                  placeholder="25000"
                  value={formData.postalCode}
                  onChange={handleInputChange}
                  className="w-full bg-black border border-zinc-800 rounded px-3 py-2.5 text-xs font-mono text-white placeholder-zinc-700 focus:outline-none focus:border-zinc-500 tracking-wider uppercase"
                />
              </div>
            </div>

            <div>
              <label className="text-[10px] font-mono text-zinc-500 tracking-widest uppercase block mb-1">
                COUNTRY / REGION
              </label>
              <select
                name="country"
                value={formData.country}
                onChange={handleInputChange}
                className="w-full bg-black border border-zinc-800 rounded px-3 py-2.5 text-xs font-mono text-white focus:outline-none focus:border-zinc-500 uppercase cursor-pointer"
              >
                <option value="Algeria">ALGERIA</option>
                <option value="France">FRANCE</option>
                <option value="Germany">GERMANY</option>
                <option value="United Kingdom">UNITED KINGDOM</option>
                <option value="United States">UNITED STATES</option>
                <option value="Japan">JAPAN</option>
              </select>
            </div>
          </div>

          {/* Section 3: Shipping Method */}
          <div className="bg-zinc-950 border border-zinc-900 p-6 md:p-8 rounded space-y-4">
            <h2 className="text-xs font-mono font-bold tracking-[0.25em] text-zinc-300 uppercase border-b border-zinc-900 pb-3">
              03 // SHIPPING METHOD
            </h2>
            <div className="space-y-3">
              <label className={`flex items-center justify-between p-4 rounded border cursor-pointer transition-all ${
                formData.shippingMethod === "express"
                  ? "bg-zinc-900 border-white text-white"
                  : "bg-black border-zinc-850 text-zinc-400"
              }`}>
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="shippingMethod"
                    value="express"
                    checked={formData.shippingMethod === "express"}
                    onChange={handleInputChange}
                    className="accent-white"
                  />
                  <div>
                    <span className="text-xs font-bold font-mono uppercase block">NOCTURNAL EXPRESS DISPATCH</span>
                    <span className="text-[10px] font-mono text-zinc-500">2-4 BUSINESS DAYS // TRACKED</span>
                  </div>
                </div>
                <span className="text-xs font-mono font-bold">
                  {cartSubtotal >= 200 ? "FREE" : "$15.00"}
                </span>
              </label>

              <label className={`flex items-center justify-between p-4 rounded border cursor-pointer transition-all ${
                formData.shippingMethod === "overnight"
                  ? "bg-zinc-900 border-white text-white"
                  : "bg-black border-zinc-850 text-zinc-400"
              }`}>
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="shippingMethod"
                    value="overnight"
                    checked={formData.shippingMethod === "overnight"}
                    onChange={handleInputChange}
                    className="accent-white"
                  />
                  <div>
                    <span className="text-xs font-bold font-mono uppercase block">OVERNIGHT UNDERGROUND COURIER</span>
                    <span className="text-[10px] font-mono text-zinc-500">GUARANTEED NEXT NIGHT DELIVERY</span>
                  </div>
                </div>
                <span className="text-xs font-mono font-bold">$25.00</span>
              </label>
            </div>
          </div>

          {/* Section 4: Payment Simulation */}
          <div className="bg-zinc-950 border border-zinc-900 p-6 md:p-8 rounded space-y-4">
            <h2 className="text-xs font-mono font-bold tracking-[0.25em] text-zinc-300 uppercase border-b border-zinc-900 pb-3 flex items-center justify-between">
              <span>04 // PAYMENT PROTOCOL</span>
              <CreditCard size={16} />
            </h2>

            <div className="p-3 bg-zinc-900/60 border border-zinc-800 rounded text-[11px] font-mono text-zinc-400 flex items-center gap-2">
              <ShieldCheck size={16} className="text-emerald-400 shrink-0" />
              <span>TESTING MODE ACTIVE — NO REAL CHARGE WILL BE MADE.</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-[10px] font-mono text-zinc-500 tracking-widest uppercase block mb-1">
                  CARD NUMBER
                </label>
                <input
                  type="text"
                  name="cardNumber"
                  value={formData.cardNumber}
                  onChange={handleInputChange}
                  className="w-full bg-black border border-zinc-800 rounded px-3 py-2.5 text-xs font-mono text-white focus:outline-none focus:border-zinc-500"
                />
              </div>
              <div>
                <label className="text-[10px] font-mono text-zinc-500 tracking-widest uppercase block mb-1">
                  EXPIRY
                </label>
                <input
                  type="text"
                  name="cardExp"
                  value={formData.cardExp}
                  onChange={handleInputChange}
                  className="w-full bg-black border border-zinc-800 rounded px-3 py-2.5 text-xs font-mono text-white focus:outline-none focus:border-zinc-500"
                />
              </div>
              <div>
                <label className="text-[10px] font-mono text-zinc-500 tracking-widest uppercase block mb-1">
                  CVC
                </label>
                <input
                  type="text"
                  name="cardCvc"
                  value={formData.cardCvc}
                  onChange={handleInputChange}
                  className="w-full bg-black border border-zinc-800 rounded px-3 py-2.5 text-xs font-mono text-white focus:outline-none focus:border-zinc-500"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Order Summary */}
        <div className="lg:col-span-5 bg-zinc-950 border border-zinc-900 p-6 md:p-8 rounded space-y-6 h-fit sticky top-28">
          <h2 className="text-sm font-bold font-mono tracking-widest uppercase border-b border-zinc-900 pb-4">
            GARMENT DISPATCH SUMMARY
          </h2>

          {/* Cart Items list */}
          <div className="space-y-4 max-h-[350px] overflow-y-auto pr-2 divide-y divide-zinc-900">
            {items.map((item) => (
              <div key={item.cartItemId} className="pt-4 first:pt-0 flex gap-4 items-center">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-20 object-cover bg-zinc-900 rounded border border-zinc-800 shrink-0"
                />
                <div className="flex-1">
                  <h4 className="text-xs font-bold font-mono text-white uppercase">{item.name}</h4>
                  <p className="text-[10px] font-mono text-zinc-500 uppercase mt-0.5">
                    SIZE: {item.size} // QTY: {item.quantity}
                  </p>
                </div>
                <span className="text-xs font-mono font-bold text-white">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <div className="space-y-2 text-xs font-mono border-t border-zinc-900 pt-4">
            <div className="flex justify-between text-zinc-400">
              <span>GARMENT SUBTOTAL</span>
              <span>${cartSubtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-zinc-400">
              <span>DISPATCH SHIPPING</span>
              <span>${shippingCost.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-base font-bold text-white pt-3 border-t border-zinc-900">
              <span>FINAL TOTAL</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-5 bg-white text-black font-mono text-xs font-bold tracking-[0.25em] uppercase rounded hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2 shadow-2xl disabled:opacity-50"
          >
            {submitting ? (
              <span>ENCRYPTING & AUTHORIZING ORDER...</span>
            ) : (
              <>
                <span>AUTHORIZE DISPATCH — ${total.toFixed(2)}</span>
                <ArrowRight size={16} />
              </>
            )}
          </button>

          <p className="text-[10px] font-mono text-zinc-600 text-center tracking-widest uppercase">
            A-NOCHD WINTER 001 // SECURE TRANSACTION PROTOCOL
          </p>
        </div>
      </form>
    </div>
  );
}
