"use client";

import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  category?: string;
}

export default function SizeGuideModal({ isOpen, onClose, category = "hoodies" }: SizeGuideModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-2xl bg-zinc-950 border border-zinc-800 p-6 md:p-8 text-white rounded-lg shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="flex justify-between items-center border-b border-zinc-900 pb-4 mb-6">
              <div>
                <span className="text-[10px] font-mono text-zinc-500 tracking-[0.25em] uppercase block">
                  TECHNICAL SPECIFICATIONS
                </span>
                <h3 className="text-xl font-bold font-mono tracking-widest uppercase">
                  SIZE GUIDE & MEASUREMENTS
                </h3>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-zinc-400 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-6 text-xs font-mono">
              <p className="text-zinc-400 leading-relaxed font-sans">
                A-NOCHD garments are tailored with an intentional, boxy European streetwear drape. If you prefer a tailored fit, we recommend selecting one size down.
              </p>

              {/* Table */}
              <div className="border border-zinc-900 rounded overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-zinc-900 text-zinc-400 text-[10px] tracking-widest border-b border-zinc-800">
                    <tr>
                      <th className="p-3">SIZE</th>
                      <th className="p-3">CHEST (CM)</th>
                      <th className="p-3">LENGTH (CM)</th>
                      <th className="p-3">SHOULDER (CM)</th>
                      <th className="p-3">SLEEVE (CM)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-900 text-zinc-300">
                    <tr>
                      <td className="p-3 font-bold text-white">SMALL (S)</td>
                      <td className="p-3">118 cm</td>
                      <td className="p-3">71 cm</td>
                      <td className="p-3">58 cm</td>
                      <td className="p-3">63 cm</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-white">MEDIUM (M)</td>
                      <td className="p-3">124 cm</td>
                      <td className="p-3">73 cm</td>
                      <td className="p-3">60 cm</td>
                      <td className="p-3">64 cm</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-white">LARGE (L)</td>
                      <td className="p-3">130 cm</td>
                      <td className="p-3">75 cm</td>
                      <td className="p-3">62 cm</td>
                      <td className="p-3">65 cm</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-white">EXTRA LARGE (XL)</td>
                      <td className="p-3">136 cm</td>
                      <td className="p-3">77 cm</td>
                      <td className="p-3">64 cm</td>
                      <td className="p-3">66 cm</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-white">DOUBLE XL (XXL)</td>
                      <td className="p-3">142 cm</td>
                      <td className="p-3">79 cm</td>
                      <td className="p-3">66 cm</td>
                      <td className="p-3">67 cm</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="bg-zinc-900/60 p-4 border border-zinc-850 rounded space-y-2">
                <span className="text-[10px] text-zinc-400 tracking-widest font-bold uppercase block">
                  MEASUREMENT INSTRUCTIONS
                </span>
                <ul className="list-disc list-inside space-y-1 text-zinc-500 font-sans text-xs">
                  <li>Chest: Measure around the fullest part of the chest with garment lying flat.</li>
                  <li>Length: Measure from highest shoulder point down to bottom hem.</li>
                  <li>Garments are pre-shrunk to ensure true fit stability after washing.</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
