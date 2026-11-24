'use client';

import React from 'react';
import { useStore } from '../context/StoreContext';
import { CheckCircle2, Info, AlertCircle } from 'lucide-react';

export const ToastNotification: React.FC = () => {
  const { toast } = useStore();

  if (!toast.show) return null;

  const iconMap = {
    success: <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />,
    info: <Info className="w-4 h-4 text-gray-600 shrink-0" />,
    error: <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-bottom-5 duration-200">
      <div className="bg-white border border-gray-300 text-gray-900 px-5 py-3 shadow-xl flex items-center space-x-3 font-mono text-xs tracking-wide max-w-md rounded-sm">
        {iconMap[toast.type]}
        <span>{toast.message}</span>
      </div>
    </div>
  );
};
