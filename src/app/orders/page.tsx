"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, Package, ArrowRight } from "lucide-react";

export default function OrdersLookupPage() {
  const router = useRouter();
  const [orderId, setOrderId] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderId.trim()) return;
    setError("");
    setLoading(true);

    try {
      const formatted = orderId.trim().toUpperCase();
      const res = await fetch(`/api/orders/${formatted}`);
      const data = await res.json();

      if (data.success && data.order) {
        router.push(`/order/${data.order.id}`);
      } else {
        setError("NO ORDER FOUND WITH THAT CODE. PLEASE CHECK AND TRY AGAIN.");
      }
    } catch (err) {
      setError("FAILED TO SEARCH ORDER.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-28 md:pt-36 pb-24 px-4 md:px-8 max-w-[900px] mx-auto min-h-screen text-white">
      <div className="bg-zinc-950 border border-zinc-900 rounded p-8 md:p-12 space-y-8 shadow-2xl">
        <div className="text-center space-y-3">
          <div className="w-14 h-14 bg-zinc-900 border border-zinc-800 rounded-full flex items-center justify-center text-zinc-400 mx-auto">
            <Package size={24} />
          </div>
          <span className="text-[10px] font-mono text-zinc-500 tracking-[0.35em] uppercase block">
            NOCTURNAL ORDER TRACKING
          </span>
          <h1 className="text-3xl md:text-4xl font-black font-mono tracking-tighter uppercase">
            TRACK YOUR DISPATCH
          </h1>
          <p className="text-xs font-mono text-zinc-400 max-w-md mx-auto">
            Enter your 9-character order code (e.g. NOCHD-8921) provided in your dispatch confirmation email.
          </p>
        </div>

        <form onSubmit={handleSearch} className="space-y-4 max-w-md mx-auto">
          {error && (
            <div className="p-3 bg-red-950/80 border border-red-900 text-red-300 text-xs font-mono rounded text-center uppercase tracking-wider">
              {error}
            </div>
          )}

          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3.5 top-3.5 text-zinc-500" />
              <input
                type="text"
                required
                placeholder="NOCHD-8921"
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                className="w-full bg-black border border-zinc-800 rounded pl-10 pr-4 py-3 text-xs font-mono text-white placeholder-zinc-700 focus:outline-none focus:border-white uppercase tracking-widest"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="bg-white text-black font-mono text-xs font-bold px-6 py-3 rounded uppercase hover:bg-zinc-200 transition-colors shrink-0 flex items-center gap-2"
            >
              {loading ? "SEARCHING..." : "TRACK"}
              <ArrowRight size={14} />
            </button>
          </div>
        </form>

        <div className="border-t border-zinc-900 pt-6 text-center text-[10px] font-mono text-zinc-600 tracking-widest uppercase">
          NEED ASSISTANCE? DISPATCH SUPPORT: SUPPORT@A-NOCHD.COM
        </div>
      </div>
    </div>
  );
}
