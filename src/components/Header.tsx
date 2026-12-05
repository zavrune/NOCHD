"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { ShoppingBag, Volume2, VolumeX, Menu, X, Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const pathname = usePathname();
  const { cartCount, openCart, ambientPlaying, toggleAmbientAudio } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [timeString, setTimeString] = useState("03:14:02 AM");
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Live nocturnal clock simulation
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeString(
        now.toLocaleTimeString("en-US", {
          hour12: true,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Handle scroll header background intensity
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-black/85 backdrop-blur-md border-b border-zinc-900/80 py-4"
            : "bg-gradient-to-b from-black/90 via-black/40 to-transparent py-6"
        }`}
      >
        <div className="max-w-[1800px] mx-auto px-4 md:px-8 flex items-center justify-between">
          {/* Left Navigation */}
          <div className="flex items-center gap-6 md:gap-8">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-zinc-300 hover:text-white transition-colors focus:outline-none"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

            <nav className="hidden lg:flex items-center gap-8 text-[11px] font-mono tracking-[0.25em] text-zinc-400 uppercase">
              <Link
                href="/shop"
                className={`hover:text-white transition-colors py-1 relative ${
                  pathname === "/shop" ? "text-white font-semibold" : ""
                }`}
              >
                SHOP
                {pathname === "/shop" && (
                  <span className="absolute bottom-0 left-0 right-0 h-[1px] bg-white"></span>
                )}
              </Link>
              <Link
                href="/about"
                className={`hover:text-white transition-colors py-1 relative ${
                  pathname === "/about" ? "text-white font-semibold" : ""
                }`}
              >
                MANIFESTO
                {pathname === "/about" && (
                  <span className="absolute bottom-0 left-0 right-0 h-[1px] bg-white"></span>
                )}
              </Link>
              <Link
                href="/shop?category=outerwear"
                className="hover:text-white transition-colors py-1 text-zinc-500 hover:text-zinc-200"
              >
                WINTER 001
              </Link>
            </nav>

            {/* Micro Technical Stamp */}
            <div className="hidden xl:flex items-center gap-2 text-[10px] font-mono text-zinc-600 tracking-[0.2em] border-l border-zinc-800 pl-6">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/80 animate-pulse"></span>
              <span>CONSTANTINE // {timeString}</span>
            </div>
          </div>

          {/* Center Brand Logo */}
          <div className="absolute left-1/2 -translate-x-1/2 text-center">
            <Link href="/" className="group block focus:outline-none">
              <span className="text-xl md:text-2xl lg:text-3xl font-black tracking-[0.35em] text-white group-hover:tracking-[0.45em] transition-all duration-500 uppercase block font-sans">
                A-NOCHD
              </span>
              <span className="text-[9px] font-mono text-zinc-500 tracking-[0.3em] uppercase block -mt-1 opacity-80 group-hover:opacity-100 transition-opacity">
                AFTER DARK
              </span>
            </Link>
          </div>

          {/* Right Utilities */}
          <div className="flex items-center gap-4 md:gap-6">
            {/* Ambient Soundscape Button */}
            <button
              onClick={toggleAmbientAudio}
              className={`hidden sm:flex items-center gap-2 text-[10px] font-mono tracking-[0.18em] px-3 py-1.5 rounded border transition-all ${
                ambientPlaying
                  ? "border-zinc-700 bg-zinc-900 text-white shadow-[0_0_15px_rgba(255,255,255,0.1)]"
                  : "border-zinc-850 text-zinc-500 hover:text-zinc-300 hover:border-zinc-700"
              }`}
              title="Toggle Night Soundscape"
            >
              {ambientPlaying ? (
                <>
                  <Volume2 size={13} className="text-emerald-400 animate-pulse" />
                  <span>NOCTURNAL AUDIO [ON]</span>
                </>
              ) : (
                <>
                  <VolumeX size={13} />
                  <span>AUDIO [OFF]</span>
                </>
              )}
            </button>

            {/* Quick Search Button */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 text-zinc-400 hover:text-white transition-colors"
              aria-label="Search"
            >
              <Search size={18} />
            </button>

            {/* Cart Drawer Trigger */}
            <button
              onClick={openCart}
              className="relative p-2 text-zinc-200 hover:text-white transition-colors flex items-center gap-2 group"
              aria-label="View Shopping Cart"
            >
              <ShoppingBag size={20} className="group-hover:scale-105 transition-transform" />
              <span className="hidden md:inline text-[11px] font-mono tracking-[0.2em] text-zinc-400 group-hover:text-white">
                CART
              </span>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-white text-black font-mono text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Quick Search Overlay */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="border-t border-zinc-900 bg-black/95 px-4 py-4 mt-4"
            >
              <div className="max-w-2xl mx-auto flex items-center gap-3 bg-zinc-900/90 border border-zinc-800 rounded px-4 py-2">
                <Search size={16} className="text-zinc-500" />
                <input
                  type="text"
                  placeholder="SEARCH WINTER 001 // HOODIE, TRENCH, CARGO..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && searchQuery.trim()) {
                      window.location.href = `/shop?query=${encodeURIComponent(searchQuery.trim())}`;
                    }
                  }}
                  className="w-full bg-transparent text-xs font-mono text-white placeholder-zinc-600 focus:outline-none tracking-widest uppercase"
                  autoFocus
                />
                <button
                  onClick={() => setSearchOpen(false)}
                  className="text-zinc-500 hover:text-white text-xs font-mono"
                >
                  ESC
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/98 flex flex-col justify-between p-8 pt-28 border-b border-zinc-900"
          >
            <div className="space-y-6">
              <p className="text-[10px] font-mono tracking-[0.3em] text-zinc-600 uppercase border-b border-zinc-900 pb-2">
                NAVIGATION // WINTER 001
              </p>
              <nav className="flex flex-col gap-5 text-2xl md:text-3xl font-black tracking-[0.2em] text-zinc-300 uppercase">
                <Link
                  href="/"
                  className="hover:text-white hover:translate-x-2 transition-all"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  HOME
                </Link>
                <Link
                  href="/shop"
                  className="hover:text-white hover:translate-x-2 transition-all"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  SHOP ALL
                </Link>
                <Link
                  href="/shop?category=hoodies"
                  className="text-zinc-500 hover:text-white text-xl hover:translate-x-2 transition-all"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  — HOODIES
                </Link>
                <Link
                  href="/shop?category=outerwear"
                  className="text-zinc-500 hover:text-white text-xl hover:translate-x-2 transition-all"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  — OUTERWEAR
                </Link>
                <Link
                  href="/shop?category=pants"
                  className="text-zinc-500 hover:text-white text-xl hover:translate-x-2 transition-all"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  — PANTS
                </Link>
                <Link
                  href="/about"
                  className="hover:text-white hover:translate-x-2 transition-all"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  MANIFESTO
                </Link>
                <Link
                  href="/orders"
                  className="text-zinc-500 hover:text-white text-lg hover:translate-x-2 transition-all"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  TRACK ORDER
                </Link>
              </nav>
            </div>

            <div className="border-t border-zinc-900 pt-6 space-y-4">
              <button
                onClick={() => {
                  toggleAmbientAudio();
                }}
                className="w-full py-3 border border-zinc-800 rounded text-center text-xs font-mono tracking-widest text-zinc-300 hover:border-zinc-600 transition-colors uppercase"
              >
                {ambientPlaying ? "DISABLE NIGHT AUDIO" : "ENABLE NOCTURNAL AUDIO"}
              </button>
              <div className="text-[10px] font-mono text-zinc-600 tracking-[0.2em] uppercase text-center">
                A-NOCHD // THE CITY SLEEPS. WE STAY AWAKE.
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
