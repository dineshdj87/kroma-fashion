'use client';

import React from 'react';
import { X, Ruler, CheckCircle } from 'lucide-react';

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SizeGuideModal: React.FC<SizeGuideModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const sizeTable = [
    { size: 'XS', chest: '36"', length: '27.5"', shoulder: '18"', waist: '28-30"' },
    { size: 'S', chest: '38"', length: '28.5"', shoulder: '19"', waist: '30-32"' },
    { size: 'M', chest: '40"', length: '29.5"', shoulder: '20"', waist: '32-34"' },
    { size: 'L', chest: '42"', length: '30.5"', shoulder: '21"', waist: '34-36"' },
    { size: 'XL', chest: '44"', length: '31.5"', shoulder: '22"', waist: '36-38"' },
    { size: 'XXL', chest: '46"', length: '32.5"', shoulder: '23"', waist: '38-40"' },
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-obsidian-950/85 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      <div className="relative w-full max-w-2xl bg-obsidian-900 border border-white/20 shadow-2xl p-6 sm:p-8 animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center space-x-2">
            <Ruler className="w-5 h-5 text-metallic" />
            <h3 className="font-display font-bold uppercase text-base tracking-widest text-white">
              Architectural Sizing Matrix
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-metallic-dark hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="py-6 space-y-6">
          <p className="text-xs text-metallic-light font-sans leading-relaxed">
            KROMA garments are cut with intentional architectural posture, featuring dropped shoulders and relaxed body volumes. For a classic tailored fit, select your true size. For exaggerated oversized streetwear draping, consider one size up.
          </p>

          {/* Table */}
          <div className="overflow-x-auto border border-white/10">
            <table className="w-full text-left font-mono text-xs">
              <thead className="bg-obsidian-950 text-metallic uppercase tracking-wider border-b border-white/10">
                <tr>
                  <th className="py-3 px-4">Size</th>
                  <th className="py-3 px-4">Chest</th>
                  <th className="py-3 px-4">Shoulder</th>
                  <th className="py-3 px-4">Garment Length</th>
                  <th className="py-3 px-4">Waist</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-luxury-white">
                {sizeTable.map((row) => (
                  <tr key={row.size} className="hover:bg-white/5 transition-colors">
                    <td className="py-3 px-4 font-bold text-white">{row.size}</td>
                    <td className="py-3 px-4 text-metallic-light">{row.chest}</td>
                    <td className="py-3 px-4 text-metallic-light">{row.shoulder}</td>
                    <td className="py-3 px-4 text-metallic-light">{row.length}</td>
                    <td className="py-3 px-4 text-metallic-light">{row.waist}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono text-metallic-dark bg-obsidian-950 p-4 border border-white/5">
            <div className="flex items-start space-x-2">
              <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>Free doorstep size exchange supported on all Cash on Delivery orders.</span>
            </div>
            <div className="flex items-start space-x-2">
              <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>Measurements in inches. Garments are preshrunk with silicone enzyme baths.</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-2 text-right">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-white text-obsidian font-mono text-xs uppercase font-bold tracking-widest hover:bg-metallic-light transition-all"
          >
            Close Matrix
          </button>
        </div>

      </div>
    </div>
  );
};
