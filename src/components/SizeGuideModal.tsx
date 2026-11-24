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
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      <div className="relative w-full max-w-2xl bg-white border border-gray-200 shadow-2xl p-6 sm:p-8 animate-in zoom-in-95 duration-200 text-gray-900">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-200 pb-4">
          <div className="flex items-center space-x-2">
            <Ruler className="w-5 h-5 text-gray-800" />
            <h3 className="font-display font-bold uppercase text-base tracking-wider text-gray-900">
              Indian Size Chart (Inches)
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-gray-400 hover:text-black transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="py-5 space-y-5">
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-light">
            Our t-shirts and hoodies have a relaxed, oversized streetwear fit with dropped shoulders. For a regular fit, choose your usual size. For an extra baggy look, consider sizing up.
          </p>

          {/* Table */}
          <div className="overflow-x-auto border border-gray-200 rounded-sm">
            <table className="w-full text-left font-mono text-xs">
              <thead className="bg-gray-100 text-gray-700 uppercase tracking-wider border-b border-gray-200">
                <tr>
                  <th className="py-3 px-4 font-bold text-gray-900">Size</th>
                  <th className="py-3 px-4">Chest</th>
                  <th className="py-3 px-4">Shoulder</th>
                  <th className="py-3 px-4">Garment Length</th>
                  <th className="py-3 px-4">Waist</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-gray-800">
                {sizeTable.map((row) => (
                  <tr key={row.size} className="hover:bg-gray-50 transition-colors">
                    <td className="py-3 px-4 font-bold text-black">{row.size}</td>
                    <td className="py-3 px-4 text-gray-600">{row.chest}</td>
                    <td className="py-3 px-4 text-gray-600">{row.shoulder}</td>
                    <td className="py-3 px-4 text-gray-600">{row.length}</td>
                    <td className="py-3 px-4 text-gray-600">{row.waist}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono text-gray-600 bg-gray-50 p-4 border border-gray-200">
            <div className="flex items-start space-x-2">
              <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>Free doorstep size exchange on all orders across India.</span>
            </div>
            <div className="flex items-start space-x-2">
              <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>Pre-shrunk fabric to prevent shrinking after wash.</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-2 text-right">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-black text-white font-mono text-xs uppercase font-bold tracking-wider hover:bg-gray-800 transition-all rounded-sm"
          >
            Close Chart
          </button>
        </div>

      </div>
    </div>
  );
};
