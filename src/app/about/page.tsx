"use client";

import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="bg-black text-white selection:bg-white selection:text-black">
      {/* Editorial Hero */}
      <section className="pt-36 pb-24 px-6 md:px-12 max-w-[1600px] mx-auto border-b border-zinc-900">
        <div className="space-y-6">
          <span className="text-[10px] font-mono text-zinc-500 tracking-[0.4em] uppercase block">
            BRAND MANIFESTO // DOCUMENT 001
          </span>
          <h1 className="text-4xl sm:text-6xl md:text-8xl lg:text-[7.5rem] font-black tracking-tighter uppercase leading-[0.85] font-sans">
            THE CITY SLEEPS. <br />
            <span className="text-zinc-600">WE STAY AWAKE.</span>
          </h1>
        </div>
      </section>

      {/* Large Image Banner */}
      <section className="relative h-[70vh] w-full overflow-hidden bg-zinc-950">
        <img
          src="https://images.pexels.com/photos/19992211/pexels-photo-19992211.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
          alt="Nighttime silhouettes in urban fog"
          className="w-full h-full object-cover filter contrast-125 saturate-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        <div className="absolute bottom-8 left-8 right-8 max-w-[1600px] mx-auto flex flex-col md:flex-row justify-between items-end gap-4 text-xs font-mono text-zinc-400">
          <div>LOCATIONS: CONSTANTINE // BERLIN // TOKYO</div>
          <div>COORDINATES: 36°21'N 6°36'E // NIGHT SCENE</div>
        </div>
      </section>

      {/* Core Manifesto Text Blocks */}
      <section className="py-32 px-6 md:px-12 max-w-[1400px] mx-auto space-y-32">
        {/* Paragraph 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-4 text-xs font-mono text-zinc-500 tracking-[0.3em] uppercase">
            01 // TRANSFORMATION
          </div>
          <div className="lg:col-span-8 space-y-6">
            <h2 className="text-3xl sm:text-5xl font-black tracking-tighter uppercase leading-tight font-mono text-white">
              AFTER DARK, WE BECOME DIFFERENT.
            </h2>
            <p className="text-sm md:text-base text-zinc-400 font-sans leading-relaxed">
              The city undergoes a quiet metamorphosis after midnight. Daytime structures dissolve. Noise fades away into echoes over wet concrete. Faces disappear into the gloom under dim sodium street lights. It is in this void that true identity emerges.
            </p>
          </div>
        </div>

        {/* Big Statement Block */}
        <div className="py-20 border-y border-zinc-900 text-center space-y-6">
          <span className="text-[10px] font-mono text-zinc-500 tracking-[0.35em] uppercase block">
            CORE PRINCIPLE
          </span>
          <p className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tighter text-white uppercase leading-tight max-w-5xl mx-auto font-sans">
            "A-NOCHD IS FOR THOSE WHO FIND THEIR IDENTITY IN THE DARKNESS."
          </p>
        </div>

        {/* Paragraph 2 - Constantine Inspiration */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8 space-y-6 order-2 lg:order-1">
            <h2 className="text-3xl sm:text-5xl font-black tracking-tighter uppercase leading-tight font-mono text-white">
              ARCHITECTURAL SHADOWS & HEAVYWEIGHT FABRICS.
            </h2>
            <p className="text-sm md:text-base text-zinc-400 font-sans leading-relaxed">
              Rooted in the dramatic nocturnal contours of Constantine—its ancient stone bridges suspended over misty gorges, narrow alleys, and cold mountain night wind—A-NOCHD crafts protective urban armor. Every garment is weighted with purpose: 520GSM Japanese French Terry, 3-layer waterproof membranes, and heavy hardware engineered for endurance.
            </p>
          </div>
          <div className="lg:col-span-4 order-1 lg:order-2 text-xs font-mono text-zinc-500 tracking-[0.3em] uppercase">
            02 // ARCHITECTURE & CRAFT
          </div>
        </div>

        {/* Campaign Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
          <div className="aspect-[4/5] bg-zinc-900 rounded overflow-hidden relative border border-zinc-850">
            <img
              src="https://images.pexels.com/photos/1853542/pexels-photo-1853542.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
              alt="Cold night street with neon"
              className="w-full h-full object-cover filter contrast-125 saturate-50"
            />
            <div className="absolute bottom-4 left-4 bg-black/90 border border-zinc-800 px-3 py-1 text-[10px] font-mono text-zinc-400 uppercase">
              WINTER 001 // COLD AIR
            </div>
          </div>

          <div className="aspect-[4/5] bg-zinc-900 rounded overflow-hidden relative border border-zinc-850">
            <img
              src="https://images.pexels.com/photos/32533365/pexels-photo-32533365.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800"
              alt="Hooded teen leaning against streetlight"
              className="w-full h-full object-cover filter contrast-125 saturate-50"
            />
            <div className="absolute bottom-4 left-4 bg-black/90 border border-zinc-800 px-3 py-1 text-[10px] font-mono text-zinc-400 uppercase">
              NO SIGNAL // SILENCE
            </div>
          </div>
        </div>

        {/* Final CTA */}
        <div className="text-center pt-16 space-y-8">
          <span className="text-[10px] font-mono text-zinc-500 tracking-[0.35em] uppercase block">
            THE FIRST DROP IS NOW LIVE
          </span>
          <h3 className="text-3xl sm:text-5xl font-black font-mono tracking-tighter uppercase">
            WINTER 001 — AFTER DARK
          </h3>
          <Link
            href="/shop"
            className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black font-mono text-xs font-bold tracking-[0.3em] uppercase rounded hover:bg-zinc-200 transition-colors shadow-2xl"
          >
            <span>EXPLORE GARMENTS</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
