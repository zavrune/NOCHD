"use client";

import { useState, useEffect, use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import SizeGuideModal from "@/components/SizeGuideModal";
import { INITIAL_PRODUCTS, ProductItem } from "@/lib/productsData";
import { useCart } from "@/context/CartContext";
import { ShoppingBag, Ruler, ShieldCheck, Truck, RefreshCw, ArrowLeft, Check, Share2 } from "lucide-react";
import { motion } from "framer-motion";

export default function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const [product, setProduct] = useState<ProductItem | null>(null);
  const [allProducts, setAllProducts] = useState<ProductItem[]>(INITIAL_PRODUCTS);
  const [selectedImage, setSelectedImage] = useState<string>("");
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [quantity, setQuantity] = useState<number>(1);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [addedToast, setAddedToast] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    // Fetch product details
    fetch(`/api/products/${slug}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.product) {
          setProduct(data.product);
          setSelectedImage(data.product.mainImage);
          setSelectedSize(data.product.sizes[0] || "M");
        }
      })
      .catch(() => {
        const found = INITIAL_PRODUCTS.find((p) => p.slug === slug);
        if (found) {
          setProduct(found);
          setSelectedImage(found.mainImage);
          setSelectedSize(found.sizes[0] || "M");
        }
      });

    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => {
        if (data.products) setAllProducts(data.products);
      })
      .catch(() => {});
  }, [slug]);

  if (!product) {
    const fallback = INITIAL_PRODUCTS.find((p) => p.slug === slug);
    if (!fallback) {
      return (
        <div className="min-h-screen pt-36 px-8 text-center bg-black text-white font-mono flex flex-col items-center justify-center space-y-4">
          <p className="text-sm tracking-widest uppercase">GARMENT NOT FOUND IN ARCHIVE</p>
          <Link href="/shop" className="px-6 py-3 bg-white text-black font-bold text-xs">
            RETURN TO SHOP
          </Link>
        </div>
      );
    }
  }

  const currentProduct = product || INITIAL_PRODUCTS.find((p) => p.slug === slug)!;
  const currentImage = selectedImage || currentProduct.mainImage;

  const handleAddToCart = () => {
    addToCart(currentProduct, selectedSize, quantity);
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 2000);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const relatedProducts = allProducts
    .filter((p) => p.id !== currentProduct.id)
    .slice(0, 3);

  return (
    <div className="pt-28 md:pt-36 pb-24 px-4 md:px-8 max-w-[1800px] mx-auto min-h-screen bg-black text-white">
      {/* Back link */}
      <div className="mb-8">
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 text-xs font-mono text-zinc-500 hover:text-white transition-colors tracking-widest uppercase"
        >
          <ArrowLeft size={14} />
          <span>BACK TO STORE CATALOGUE</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Left Column: Image Gallery */}
        <div className="lg:col-span-7 flex flex-col md:flex-row-reverse gap-4">
          {/* Main Large Display Image */}
          <div className="flex-1 aspect-[3/4] bg-zinc-900 rounded border border-zinc-850 overflow-hidden relative group">
            <img
              src={currentImage}
              alt={currentProduct.name}
              className="w-full h-full object-cover filter contrast-[1.05] saturate-[0.85] transition-all duration-500"
            />
            {currentProduct.limitedEditionNumber && (
              <span className="absolute top-4 left-4 bg-black/90 border border-zinc-800 px-3 py-1 text-[10px] font-mono text-zinc-400 tracking-widest uppercase rounded">
                LIMITED EDITION: {currentProduct.limitedEditionNumber}
              </span>
            )}
          </div>

          {/* Thumbnails */}
          {currentProduct.gallery && currentProduct.gallery.length > 1 && (
            <div className="flex md:flex-col gap-3 shrink-0 overflow-x-auto md:overflow-y-auto max-h-[600px] pb-2 md:pb-0">
              {currentProduct.gallery.map((imgUrl, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(imgUrl)}
                  className={`w-20 h-24 bg-zinc-900 rounded border overflow-hidden shrink-0 transition-all ${
                    currentImage === imgUrl
                      ? "border-white ring-1 ring-white"
                      : "border-zinc-850 opacity-60 hover:opacity-100"
                  }`}
                >
                  <img
                    src={imgUrl}
                    alt={`${currentProduct.name} detail ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Information & Purchasing */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
          <div className="space-y-6">
            {/* Header info */}
            <div className="space-y-2 border-b border-zinc-900 pb-6">
              <span className="text-[10px] font-mono text-zinc-500 tracking-[0.3em] uppercase block">
                {currentProduct.collection} // {currentProduct.category}
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black font-mono tracking-tighter uppercase">
                {currentProduct.name}
              </h1>
              <div className="flex items-center justify-between pt-2">
                <span className="text-2xl font-mono font-bold text-white">
                  ${currentProduct.price.toFixed(2)}
                </span>
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-900 px-2 py-1 rounded tracking-widest uppercase">
                  IN STOCK [{currentProduct.stockCount} UNITS AVAILABLE]
                </span>
              </div>
            </div>

            {/* Conceptual Description Quote */}
            {currentProduct.quote && (
              <div className="p-4 bg-zinc-950 border border-zinc-900 rounded">
                <p className="text-xs font-mono text-zinc-300 tracking-widest uppercase italic">
                  "{currentProduct.quote}"
                </p>
              </div>
            )}

            {/* Detailed Description */}
            <p className="text-xs sm:text-sm text-zinc-400 font-sans leading-relaxed">
              {currentProduct.description}
            </p>

            {/* Size Selector */}
            <div className="space-y-3 pt-2">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-zinc-400 tracking-widest uppercase">
                  SELECT SIZE: <span className="text-white font-bold">{selectedSize}</span>
                </span>
                <button
                  onClick={() => setIsSizeGuideOpen(true)}
                  className="text-zinc-500 hover:text-white flex items-center gap-1 text-[11px] tracking-wider uppercase border-b border-zinc-800 pb-0.5"
                >
                  <Ruler size={13} />
                  <span>SIZE GUIDE & SPECS</span>
                </button>
              </div>

              <div className="grid grid-cols-5 gap-2">
                {currentProduct.sizes.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`py-3 text-xs font-mono font-bold tracking-widest rounded transition-all border ${
                      selectedSize === sz
                        ? "bg-white text-black border-white shadow-[0_0_15px_rgba(255,255,255,0.2)]"
                        : "bg-zinc-950 text-zinc-400 border-zinc-900 hover:border-zinc-700 hover:text-white"
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Selector & Add to Cart */}
            <div className="space-y-3 pt-2">
              <div className="flex gap-3">
                <div className="flex items-center border border-zinc-800 rounded bg-zinc-950 px-3 py-3 font-mono text-xs">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="text-zinc-500 hover:text-white px-2"
                  >
                    -
                  </button>
                  <span className="px-3 font-bold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="text-zinc-500 hover:text-white px-2"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-white text-black font-mono text-xs font-bold tracking-[0.25em] uppercase rounded py-4 hover:bg-zinc-200 transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.15)]"
                >
                  <ShoppingBag size={16} />
                  <span>ADD TO CART — ${(currentProduct.price * quantity).toFixed(2)}</span>
                </button>
              </div>

              {addedToast && (
                <div className="p-3 bg-emerald-950/80 border border-emerald-900 text-emerald-400 text-xs font-mono rounded text-center tracking-widest uppercase animate-fade-in flex items-center justify-center gap-2">
                  <Check size={14} />
                  <span>GARMENT ADDED TO CART</span>
                </div>
              )}
            </div>

            {/* Micro Technical Specifications */}
            {currentProduct.specs && (
              <div className="border border-zinc-900 bg-zinc-950 rounded p-5 space-y-3 text-xs font-mono">
                <span className="text-[10px] text-zinc-500 tracking-[0.25em] uppercase block font-bold border-b border-zinc-900 pb-2">
                  GARMENT SPECIFICATIONS SHEET
                </span>

                {currentProduct.specs.weight && (
                  <div className="flex justify-between py-1 border-b border-zinc-900/60">
                    <span className="text-zinc-500">FABRIC WEIGHT</span>
                    <span className="text-zinc-200">{currentProduct.specs.weight}</span>
                  </div>
                )}
                {currentProduct.specs.material && (
                  <div className="flex justify-between py-1 border-b border-zinc-900/60">
                    <span className="text-zinc-500">COMPOSITION</span>
                    <span className="text-zinc-200">{currentProduct.specs.material}</span>
                  </div>
                )}
                {currentProduct.specs.fit && (
                  <div className="flex justify-between py-1 border-b border-zinc-900/60">
                    <span className="text-zinc-500">FIT PATTERN</span>
                    <span className="text-zinc-200">{currentProduct.specs.fit}</span>
                  </div>
                )}
                {currentProduct.specs.origin && (
                  <div className="flex justify-between py-1">
                    <span className="text-zinc-500">MANUFACTURING</span>
                    <span className="text-zinc-200">{currentProduct.specs.origin}</span>
                  </div>
                )}
              </div>
            )}

            {/* Value Props */}
            <div className="grid grid-cols-3 gap-2 pt-2 text-[10px] font-mono text-zinc-500 text-center">
              <div className="border border-zinc-900 p-3 rounded space-y-1">
                <Truck size={14} className="mx-auto text-zinc-400" />
                <span>EXPRESS DELIVERY</span>
              </div>
              <div className="border border-zinc-900 p-3 rounded space-y-1">
                <ShieldCheck size={14} className="mx-auto text-zinc-400" />
                <span>AUTHENTICATED</span>
              </div>
              <div className="border border-zinc-900 p-3 rounded space-y-1">
                <RefreshCw size={14} className="mx-auto text-zinc-400" />
                <span>14-DAY RETURNS</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Collection Section */}
      <div className="mt-28 border-t border-zinc-900 pt-16">
        <div className="flex justify-between items-end mb-8">
          <div>
            <span className="text-[10px] font-mono text-zinc-500 tracking-[0.3em] uppercase block">
              MORE FROM THE ARCHIVE
            </span>
            <h3 className="text-2xl font-black font-mono tracking-tighter uppercase">
              WINTER 001 COLLECTION
            </h3>
          </div>
          <Link
            href="/shop"
            className="text-xs font-mono text-zinc-400 hover:text-white uppercase tracking-widest"
          >
            VIEW ALL PIECES →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {relatedProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>

      {/* Size Guide Modal */}
      <SizeGuideModal
        isOpen={isSizeGuideOpen}
        onClose={() => setIsSizeGuideOpen(false)}
        category={currentProduct.category}
      />
    </div>
  );
}
