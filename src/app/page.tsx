"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { INITIAL_PRODUCTS, ProductItem } from "@/lib/productsData";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Volume2 } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function HomePage() {
  const [products, setProducts] = useState<ProductItem[]>(INITIAL_PRODUCTS);
  const { toggleAmbientAudio, ambientPlaying } = useCart();

  useEffect(() => {
    fetch("/api/products?featured=true")
      .then((res) => res.json())
      .then((data) => {
        if (data.products && data.products.length > 0) {
          setProducts(data.products);
        }
      })
      .catch(() => {});
  }, []);

  const featuredProducts = products.slice(0, 4);

  return (
    <div className="bg-black text-white selection:bg-white selection:text-black">
      {/* 1. CINEMATIC FULLSCREEN HERO SECTION */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black">
        {/* Background Video / Dark Image Fallback */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover filter brightness-[0.45] contrast-[1.25] scale-105"
            poster="https://images.pexels.com/photos/19992211/pexels-photo-19992211.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
          >
            <source
              src="https://videos.pexels.com/video-files/11839720/11839720-uhd_3840_2160_25fps.mp4"
              type="video/mp4"
            />
          </video>
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/70" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.85)_100%)]" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-[1600px] w-full mx-auto px-6 md:px-12 text-center flex flex-col items-center justify-between h-full py-28 md:py-36">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="flex items-center gap-3 text-[10px] font-mono tracking-[0.35em] text-zinc-400 uppercase bg-black/60 border border-zinc-800/80 px-4 py-1.5 rounded-full backdrop-blur-md"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
            <span>WINTER 001 // COLLECTION DROP</span>
          </motion.div>

          {/* Central Hero Typography */}
          <div className="space-y-6 my-auto max-w-5xl">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.5 }}
              className="text-4xl sm:text-6xl md:text-8xl lg:text-[7rem] font-black tracking-tighter uppercase leading-[0.85] font-sans"
            >
              THE CITY SLEEPS.
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 1.4 }}
            >
              <h2 className="text-4xl sm:text-6xl md:text-8xl lg:text-[7rem] font-black tracking-tighter uppercase leading-[0.85] text-zinc-500 font-sans">
                WE STAY AWAKE.
              </h2>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 2.2 }}
              className="text-xs sm:text-sm font-mono tracking-[0.3em] text-zinc-400 uppercase pt-4 max-w-xl mx-auto"
            >
              AN IDENTITY FOR THOSE WHO MOVE DIFFERENTLY AFTER DARK.
            </motion.p>
          </div>

          {/* Bottom Actions */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 2.6 }}
            className="flex flex-col sm:flex-row items-center gap-6"
          >
            <Link
              href="/shop"
              className="px-8 py-4 bg-white text-black font-mono text-xs font-bold tracking-[0.3em] uppercase rounded hover:bg-zinc-200 transition-all transform hover:scale-105 flex items-center gap-3 shadow-[0_0_30px_rgba(255,255,255,0.2)]"
            >
              <span>ENTER COLLECTION</span>
              <ArrowRight size={16} />
            </Link>

            <button
              onClick={toggleAmbientAudio}
              className="px-6 py-4 bg-black/80 border border-zinc-800 text-zinc-300 font-mono text-xs tracking-[0.2em] uppercase rounded hover:border-zinc-500 transition-all backdrop-blur-md flex items-center gap-2"
            >
              <Volume2 size={15} className={ambientPlaying ? "text-emerald-400 animate-pulse" : ""} />
              <span>{ambientPlaying ? "AUDIO ACTIVE" : "PLAY NIGHT AUDIO"}</span>
            </button>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center z-10 hidden md:block">
          <div className="flex flex-col items-center gap-2 text-[10px] font-mono text-zinc-600 tracking-widest uppercase">
            <span>SCROLL DOWN</span>
            <ArrowDown size={14} className="animate-bounce" />
          </div>
        </div>
      </section>

      {/* 2. CINEMATIC BRAND STORY REVEAL SECTION */}
      <section className="py-32 md:py-48 px-6 md:px-12 bg-black border-t border-zinc-900 relative overflow-hidden">
        <div className="max-w-[1400px] mx-auto space-y-32">
          {/* Statement 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="text-[10px] font-mono text-zinc-600 tracking-[0.35em] uppercase block">
                01 // ATMOSPHERE
              </span>
              <h2 className="text-3xl md:text-6xl font-black tracking-tighter uppercase leading-[0.95]">
                AFTER DARK, <br />
                <span className="text-zinc-600">WE BECOME DIFFERENT.</span>
              </h2>
              <p className="text-sm md:text-base text-zinc-400 font-sans leading-relaxed max-w-xl">
                The city changes when the sun sets. Identity becomes less important. Faces disappear into shadows. The streets become quieter, darker and more mysterious. A-NOCHD is engineered for the hours when the noise fades and raw structure remains.
              </p>
            </div>
            <div className="lg:col-span-5 relative">
              <div className="aspect-[4/5] bg-zinc-900 overflow-hidden rounded border border-zinc-850 shadow-2xl relative group">
                <img
                  src="https://images.pexels.com/photos/20821941/pexels-photo-20821941.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
                  alt="City after dark silhouette"
                  className="w-full h-full object-cover filter contrast-125 saturate-[0.7] group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute bottom-4 left-4 bg-black/90 border border-zinc-800 px-3 py-1 text-[9px] font-mono text-zinc-400 tracking-widest uppercase">
                  LOC: CONSTANTINE // 03:42 AM
                </div>
              </div>
            </div>
          </div>

          {/* Statement 2 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 order-2 lg:order-1 relative">
              <div className="aspect-[4/5] bg-zinc-900 overflow-hidden rounded border border-zinc-850 shadow-2xl relative group">
                <img
                  src="https://images.pexels.com/photos/37459988/pexels-photo-37459988.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
                  alt="Subway entrance dark street lights"
                  className="w-full h-full object-cover filter contrast-125 saturate-[0.7] group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute bottom-4 left-4 bg-black/90 border border-zinc-800 px-3 py-1 text-[9px] font-mono text-zinc-400 tracking-widest uppercase">
                  SUBWAY ENTRY // UNDERGROUND
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
              <span className="text-[10px] font-mono text-zinc-600 tracking-[0.35em] uppercase block">
                02 // IDENTITY
              </span>
              <h2 className="text-3xl md:text-6xl font-black tracking-tighter uppercase leading-[0.95]">
                NO SIGNAL. <br />
                <span className="text-zinc-600">NO IDENTITY.</span>
              </h2>
              <p className="text-sm md:text-base text-zinc-400 font-sans leading-relaxed max-w-xl">
                We reject standard fashion conventions and loud logos. Every garment is crafted with 500+ GSM heavyweight fabrics, architectural drops, and minimalist dark tones designed to let you blend into nocturnal architecture.
              </p>
              <div className="pt-4 flex items-center gap-4 text-xs font-mono text-zinc-500">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-white"></span>
                  <span>HEAVY FABRICS</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-zinc-600"></span>
                  <span>MONOCHROME TONAL</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED COLLECTION SHOWCASE: WINTER 001 — AFTER DARK */}
      <section className="py-24 px-6 md:px-12 bg-zinc-950 border-t border-zinc-900">
        <div className="max-w-[1800px] mx-auto space-y-12">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-zinc-900 pb-8">
            <div className="space-y-2">
              <span className="text-[10px] font-mono text-zinc-500 tracking-[0.3em] uppercase block">
                CURRENT COLLECTION
              </span>
              <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase font-mono">
                WINTER 001 — AFTER DARK
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-xs font-mono tracking-[0.2em] text-zinc-400 hover:text-white transition-colors flex items-center gap-2 uppercase border-b border-zinc-800 hover:border-white pb-1 w-fit"
            >
              <span>VIEW ALL GARMENTS ({products.length})</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          {/* Product Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. EDITORIAL BANNER / CONCEPT QUOTE */}
      <section className="py-32 px-6 bg-black border-t border-zinc-900 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <img
            src="https://images.pexels.com/photos/1853542/pexels-photo-1853542.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
            alt="Cold night city snow street lights"
            className="w-full h-full object-cover filter grayscale contrast-150"
          />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto space-y-8">
          <span className="text-[10px] font-mono text-zinc-500 tracking-[0.4em] uppercase block">
            A-NOCHD PHILOSOPHY
          </span>

          <blockquote className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight text-white uppercase leading-tight font-sans">
            "MADE FOR THE HOURS WHEN THE CITY STOPS WATCHING."
          </blockquote>

          <div className="text-xs font-mono text-zinc-400 tracking-[0.3em] uppercase">
            WINTER 001 // CONSTANTINE 36.3650° N, 6.6147° E
          </div>
        </div>
      </section>

      {/* 5. CAMPAIGN LOOKBOOK GALLERY */}
      <section className="py-24 px-6 md:px-12 bg-zinc-950 border-t border-zinc-900">
        <div className="max-w-[1800px] mx-auto space-y-12">
          <div className="flex justify-between items-end border-b border-zinc-900 pb-6">
            <div>
              <span className="text-[10px] font-mono text-zinc-500 tracking-[0.3em] uppercase block">
                VISUAL ATMOSPHERE
              </span>
              <h3 className="text-2xl md:text-4xl font-black tracking-tighter uppercase">
                CAMPAIGN // NIGHT SCENE
              </h3>
            </div>
            <Link
              href="/about"
              className="text-xs font-mono text-zinc-400 hover:text-white uppercase tracking-widest"
            >
              READ MANIFESTO →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="relative aspect-[3/4] bg-zinc-900 rounded overflow-hidden group border border-zinc-900">
              <img
                src="https://images.pexels.com/photos/19992211/pexels-photo-19992211.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
                alt="Pedestrians in fog"
                className="w-full h-full object-cover filter contrast-125 saturate-50 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent opacity-80" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-[9px] font-mono text-zinc-400 tracking-widest uppercase block mb-1">
                  SCENE 01 // FOGGY AVENUE
                </span>
                <p className="text-sm font-bold font-mono text-white uppercase">
                  SILHOUETTES IN MILWAUKEE & CONSTANTINE FOG
                </p>
              </div>
            </div>

            <div className="relative aspect-[3/4] bg-zinc-900 rounded overflow-hidden group border border-zinc-900">
              <img
                src="https://images.pexels.com/photos/34721437/pexels-photo-34721437.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
                alt="Eerie street lights fog"
                className="w-full h-full object-cover filter contrast-125 saturate-50 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent opacity-80" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-[9px] font-mono text-zinc-400 tracking-widest uppercase block mb-1">
                  SCENE 02 // STREETLIGHT SHADOWS
                </span>
                <p className="text-sm font-bold font-mono text-white uppercase">
                  WHEN IDENTITY DISSOLVES INTO DARKNESS
                </p>
              </div>
            </div>

            <div className="relative aspect-[3/4] bg-zinc-900 rounded overflow-hidden group border border-zinc-900">
              <img
                src="https://images.pexels.com/photos/16168412/pexels-photo-16168412.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
                alt="Hooded figure outdoors night"
                className="w-full h-full object-cover filter contrast-125 saturate-50 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent opacity-80" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-[9px] font-mono text-zinc-400 tracking-widest uppercase block mb-1">
                  SCENE 03 // URBAN ARMOR
                </span>
                <p className="text-sm font-bold font-mono text-white uppercase">
                  NO SIGNAL HOODIE ARCHITECTURE
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
