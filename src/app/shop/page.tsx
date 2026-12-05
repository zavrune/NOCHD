"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { INITIAL_PRODUCTS, ProductItem } from "@/lib/productsData";
import { SlidersHorizontal, Grid3X3, Grid2X2, Search } from "lucide-react";

function ShopContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";
  const initialQuery = searchParams.get("query") || "";

  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [products, setProducts] = useState<ProductItem[]>(INITIAL_PRODUCTS);
  const [gridCols, setGridCols] = useState<3 | 4 | 2>(3);
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc" | "newest">("featured");

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => {
        if (data.products && data.products.length > 0) {
          setProducts(data.products);
        }
      })
      .catch(() => {});
  }, []);

  const categories = [
    { id: "all", label: "ALL GARMENTS" },
    { id: "hoodies", label: "HOODIES" },
    { id: "outerwear", label: "OUTERWEAR" },
    { id: "t-shirts", label: "T-SHIRTS" },
    { id: "pants", label: "PANTS" },
    { id: "accessories", label: "ACCESSORIES" },
  ];

  // Filter products
  let filtered = products.filter((p) => {
    const matchesCat =
      activeCategory === "all" ? true : p.category.toLowerCase() === activeCategory.toLowerCase();
    const matchesQuery = searchQuery
      ? p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      : true;
    return matchesCat && matchesQuery;
  });

  // Sort products
  if (sortBy === "price-asc") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-desc") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortBy === "newest") {
    filtered.reverse();
  }

  return (
    <div className="pt-28 md:pt-36 pb-24 px-4 md:px-8 max-w-[1800px] mx-auto min-h-screen">
      {/* Top Banner */}
      <div className="border-b border-zinc-900 pb-8 mb-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="text-[10px] font-mono text-zinc-500 tracking-[0.35em] uppercase block mb-2">
              COLLECTION CATALOGUE // WINTER 001
            </span>
            <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase font-mono">
              AFTER DARK STORE
            </h1>
          </div>
          <div className="text-xs font-mono text-zinc-500 tracking-widest uppercase">
            SHOWING {filtered.length} OF {products.length} PIECES // 500GSM SPECIFICATIONS
          </div>
        </div>
      </div>

      {/* Filter & Control Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-10 pb-6 border-b border-zinc-900/80">
        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 text-[11px] font-mono tracking-[0.2em] uppercase rounded whitespace-nowrap transition-all border ${
                activeCategory === cat.id
                  ? "bg-white text-black font-bold border-white"
                  : "bg-zinc-950 text-zinc-400 border-zinc-900 hover:border-zinc-700 hover:text-white"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Right Tools: Search input + Sorting + Grid toggle */}
        <div className="flex items-center gap-4 shrink-0 justify-between md:justify-end">
          {/* Search box */}
          <div className="relative flex items-center">
            <Search size={14} className="absolute left-3 text-zinc-500" />
            <input
              type="text"
              placeholder="SEARCH..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-zinc-950 border border-zinc-900 rounded pl-8 pr-3 py-1.5 text-xs font-mono text-white placeholder-zinc-600 focus:outline-none focus:border-zinc-700 w-32 md:w-44 tracking-wider uppercase"
            />
          </div>

          {/* Sort selector */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as unknown as typeof sortBy)}
            className="bg-zinc-950 text-zinc-300 border border-zinc-900 rounded px-3 py-1.5 text-xs font-mono focus:outline-none focus:border-zinc-700 uppercase cursor-pointer"
          >
            <option value="featured">SORT: FEATURED</option>
            <option value="price-asc">PRICE: LOW TO HIGH</option>
            <option value="price-desc">PRICE: HIGH TO LOW</option>
            <option value="newest">RELEASE: NEWEST</option>
          </select>

          {/* Grid View Switches */}
          <div className="hidden sm:flex items-center gap-1 border border-zinc-900 rounded p-1 bg-zinc-950">
            <button
              onClick={() => setGridCols(2)}
              className={`p-1.5 rounded transition-colors ${
                gridCols === 2 ? "bg-zinc-800 text-white" : "text-zinc-600 hover:text-zinc-300"
              }`}
              title="2 Columns Editorial View"
            >
              <Grid2X2 size={16} />
            </button>
            <button
              onClick={() => setGridCols(3)}
              className={`p-1.5 rounded transition-colors ${
                gridCols === 3 ? "bg-zinc-800 text-white" : "text-zinc-600 hover:text-zinc-300"
              }`}
              title="3 Columns Grid View"
            >
              <Grid3X3 size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      {filtered.length === 0 ? (
        <div className="py-24 text-center border border-zinc-900 bg-zinc-950 rounded p-12 space-y-4">
          <p className="text-xs font-mono text-zinc-400 tracking-widest uppercase">
            NO GARMENTS MATCH YOUR FILTERS
          </p>
          <p className="text-xs text-zinc-600 max-w-sm mx-auto">
            Try resetting your search query or select another category from the WINTER 001 line.
          </p>
          <button
            onClick={() => {
              setActiveCategory("all");
              setSearchQuery("");
            }}
            className="px-6 py-2.5 bg-white text-black font-mono text-xs font-bold tracking-widest uppercase rounded hover:bg-zinc-200 transition-colors"
          >
            RESET FILTERS
          </button>
        </div>
      ) : (
        <div
          className={`grid gap-6 md:gap-8 ${
            gridCols === 2
              ? "grid-cols-1 md:grid-cols-2"
              : gridCols === 4
              ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
              : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="min-h-screen pt-36 px-8 text-xs font-mono text-zinc-500">LOADING SHOP...</div>}>
      <ShopContent />
    </Suspense>
  );
}
