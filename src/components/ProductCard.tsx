"use client";

import { useState } from "react";
import Link from "next/link";
import { ProductItem } from "@/lib/productsData";
import { useCart } from "@/context/CartContext";
import { ShoppingBag, Eye, ArrowUpRight } from "lucide-react";

export default function ProductCard({ product }: { product: ProductItem }) {
  const [isHovered, setIsHovered] = useState(false);
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || "M");
  const { addToCart } = useCart();
  const [addedAnimation, setAddedAnimation] = useState(false);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, selectedSize);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1500);
  };

  const imageToShow =
    isHovered && product.secondaryImage ? product.secondaryImage : product.mainImage;

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative flex flex-col bg-zinc-950 border border-zinc-900 hover:border-zinc-700 transition-all duration-500 overflow-hidden"
    >
      {/* Image Banner */}
      <Link href={`/product/${product.slug}`} className="block relative aspect-[3/4] overflow-hidden bg-zinc-900">
        <img
          src={imageToShow}
          alt={product.name}
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 filter saturate-[0.85] contrast-[1.05]"
        />

        {/* Ambient Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 opacity-60 group-hover:opacity-40 transition-opacity" />

        {/* Micro Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1 z-10">
          {product.limitedEditionNumber && (
            <span className="bg-black/90 border border-zinc-800 backdrop-blur-md px-2 py-0.5 text-[9px] font-mono tracking-widest text-zinc-300 uppercase">
              {product.limitedEditionNumber}
            </span>
          )}
          {product.featured && (
            <span className="bg-white text-black font-bold px-2 py-0.5 text-[9px] font-mono tracking-widest uppercase">
              KEY PIECE
            </span>
          )}
        </div>

        <div className="absolute top-3 right-3 z-10">
          <span className="text-[9px] font-mono text-zinc-400 tracking-widest uppercase bg-black/80 border border-zinc-850 px-2 py-0.5 rounded">
            ${product.price.toFixed(2)}
          </span>
        </div>

        {/* Hover Action Bar */}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black via-black/90 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex flex-col gap-2 z-20">
          {/* Size Quick Select */}
          <div className="flex items-center justify-center gap-1.5 overflow-x-auto py-1">
            {product.sizes.map((sz) => (
              <button
                key={sz}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setSelectedSize(sz);
                }}
                className={`text-[10px] font-mono px-2 py-1 border rounded transition-all ${
                  selectedSize === sz
                    ? "bg-white text-black border-white font-bold"
                    : "bg-black/80 text-zinc-400 border-zinc-800 hover:border-zinc-500"
                }`}
              >
                {sz}
              </button>
            ))}
          </div>

          <button
            onClick={handleQuickAdd}
            className="w-full py-2.5 bg-white text-black font-mono text-[11px] font-bold tracking-[0.2em] uppercase rounded hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2"
          >
            {addedAnimation ? (
              <span className="text-emerald-700">ADDED TO CART ✓</span>
            ) : (
              <>
                <ShoppingBag size={14} />
                <span>ADD [{selectedSize}] — ${product.price}</span>
              </>
            )}
          </button>
        </div>
      </Link>

      {/* Product Information */}
      <div className="p-5 flex flex-col justify-between flex-1 space-y-3 bg-zinc-950">
        <div>
          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500 tracking-[0.2em] uppercase mb-1">
            <span>{product.collection}</span>
            <span>{product.category}</span>
          </div>
          <Link href={`/product/${product.slug}`} className="group/title block">
            <h3 className="text-sm md:text-base font-bold font-mono tracking-wider text-zinc-100 group-hover/title:text-white transition-colors uppercase flex items-center justify-between">
              <span>{product.name}</span>
              <ArrowUpRight size={14} className="opacity-0 group-hover/title:opacity-100 transition-opacity" />
            </h3>
          </Link>
          <p className="text-[11px] text-zinc-500 line-clamp-1 font-sans mt-1">
            {product.subtitle}
          </p>
        </div>

        {product.quote && (
          <p className="text-[10px] font-mono text-zinc-400 tracking-widest uppercase border-t border-zinc-900/80 pt-2.5 italic">
            "{product.quote}"
          </p>
        )}
      </div>
    </div>
  );
}
