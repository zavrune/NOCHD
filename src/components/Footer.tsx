"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) return;
    setLoading(true);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setSubscribed(true);
        setEmail("");
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="bg-black border-t border-zinc-900 text-zinc-400 pt-20 pb-12 overflow-hidden">
      <div className="max-w-[1800px] mx-auto px-4 md:px-8">
        {/* Top Big Statement */}
        <div className="border-b border-zinc-900 pb-16 mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <span className="text-[10px] font-mono text-zinc-600 tracking-[0.3em] uppercase block mb-3">
                COLLECTION WINTER 001 // MANIFESTO
              </span>
              <h2 className="text-3xl md:text-5xl lg:text-7xl font-black text-white tracking-tighter uppercase leading-[0.9]">
                THE CITY SLEEPS. <br />
                <span className="text-zinc-600">WE STAY AWAKE.</span>
              </h2>
            </div>

            {/* Newsletter Dispatch */}
            <div className="lg:col-span-4 bg-zinc-950 border border-zinc-900 p-6 md:p-8 rounded">
              <span className="text-[10px] font-mono text-zinc-500 tracking-[0.25em] uppercase block mb-2">
                NOCTURNAL DISPATCH
              </span>
              <p className="text-xs text-zinc-400 mb-4 leading-relaxed font-sans">
                Get private drop access and unreleased collection updates before the city wakes.
              </p>

              {subscribed ? (
                <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 bg-emerald-950/40 border border-emerald-900/60 p-3 rounded">
                  <Check size={16} />
                  <span>ACCESS GRANTED. CHECK INBOX AT 00:00.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    type="email"
                    required
                    placeholder="YOUR@EMAIL.COM"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-black border border-zinc-800 rounded px-3 py-2 text-xs font-mono text-white placeholder-zinc-600 focus:outline-none focus:border-zinc-500 tracking-wider"
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="bg-white text-black font-mono text-xs font-bold px-4 py-2 rounded hover:bg-zinc-200 transition-colors flex items-center shrink-0"
                  >
                    {loading ? "..." : <ArrowRight size={14} />}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-12 gap-10 mb-16 text-xs font-mono">
          <div className="lg:col-span-4 space-y-4">
            <span className="text-lg font-black text-white tracking-[0.3em] uppercase block">
              A-NOCHD
            </span>
            <p className="text-zinc-500 text-xs leading-relaxed max-w-sm font-sans">
              An underground luxury streetwear identity engineered for those who move differently after dark.
            </p>
            <div className="text-[10px] text-zinc-600 tracking-widest pt-2">
              COORDINATES: 36.3650° N, 6.6147° E <br />
              ORIGIN: CONSTANTINE / BERLIN / TOKYO
            </div>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <span className="text-[10px] text-zinc-600 tracking-[0.25em] uppercase block font-mono">
              COLLECTIONS
            </span>
            <ul className="space-y-2 text-zinc-400">
              <li>
                <Link href="/shop" className="hover:text-white transition-colors">
                  ALL PRODUCTS
                </Link>
              </li>
              <li>
                <Link href="/shop?category=hoodies" className="hover:text-white transition-colors">
                  HOODIES & FLEECE
                </Link>
              </li>
              <li>
                <Link href="/shop?category=outerwear" className="hover:text-white transition-colors">
                  OUTERWEAR
                </Link>
              </li>
              <li>
                <Link href="/shop?category=t-shirts" className="hover:text-white transition-colors">
                  HEAVY TEES
                </Link>
              </li>
              <li>
                <Link href="/shop?category=pants" className="hover:text-white transition-colors">
                  TACTICAL PANTS
                </Link>
              </li>
              <li>
                <Link href="/shop?category=accessories" className="hover:text-white transition-colors">
                  ACCESSORIES
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <span className="text-[10px] text-zinc-600 tracking-[0.25em] uppercase block font-mono">
              INFORMATION
            </span>
            <ul className="space-y-2 text-zinc-400">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  BRAND MANIFESTO
                </Link>
              </li>
              <li>
                <Link href="/orders" className="hover:text-white transition-colors">
                  TRACK NOCTURNAL ORDER
                </Link>
              </li>
              <li>
                <a href="#size-guide" className="hover:text-white transition-colors">
                  SIZING SPECIFICATIONS
                </a>
              </li>
              <li>
                <span className="text-zinc-600">EXPRESS WORLDWIDE SHIPPING</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <span className="text-[10px] text-zinc-600 tracking-[0.25em] uppercase block font-mono">
              COMPLIANCE
            </span>
            <ul className="space-y-2 text-zinc-500">
              <li>LIMITED DROP // NON-RECURRING</li>
              <li>500GSM GARMENT SPECIFICATIONS</li>
              <li>NOCTURNAL WAREHOUSE DISPATCH</li>
              <li>ENCRYPTED CHECKOUT PROTOCOL</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-zinc-900 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] font-mono text-zinc-600">
          <div>
            A-NOCHD © 2026. ALL RIGHTS RESERVED. WINTER 001 — AFTER DARK.
          </div>
          <div className="flex items-center gap-6">
            <span>PRIVACY PROTOCOL</span>
            <span>TERMS OF SERVICE</span>
            <span>CONSTANTINE NIGHT SCENE</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
