'use client';

import React from 'react';
import { useStore } from '../context/StoreContext';
import { CheckCircle2, Info, AlertCircle } from 'lucide-react';

export const ToastNotification: React.FC = () => {
  const { toast } = useStore();

  if (!toast.show) return null;

  const iconMap = {
    success: <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />,
    info: <Info className="w-4 h-4 text-metallic shrink-0" />,
    error: <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-bottom-5 duration-300">
      <div className="bg-obsidian-900 border border-white/20 text-white px-5 py-3.5 shadow-2xl flex items-center space-x-3 font-mono text-xs tracking-wider max-w-md">
        {iconMap[toast.type]}
        <span>{toast.message}</span>
      </div>
    </div>
  );
};
