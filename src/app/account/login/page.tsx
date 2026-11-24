'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Lock, Mail, ArrowRight, User } from 'lucide-react';
import { useStore } from '@/context/StoreContext';

export default function LoginPage() {
  const router = useRouter();
  const { login, user } = useStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (user) {
    router.push('/account');
    return null;
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setIsSubmitting(true);

    const res = await login(email, password);
    setIsSubmitting(false);

    if (res.success) {
      router.push('/account');
    } else {
      setErrorMsg(res.error || 'Invalid email or password. Please try again.');
    }
  };

  const handleDemoLogin = async (asAdmin = false) => {
    setIsSubmitting(true);
    const demoEmail = asAdmin ? 'admin@kroma.in' : 'client@kroma.in';
    const res = await login(demoEmail, 'KromaSecure2026!');
    setIsSubmitting(false);
    if (res.success) {
      router.push(asAdmin ? '/admin' : '/account');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-16 px-4">
      <div className="max-w-md w-full bg-white border border-gray-200 rounded-lg p-8 sm:p-10 shadow-sm space-y-6">
        
        <div className="text-center space-y-2">
          <span className="text-[11px] font-mono tracking-widest uppercase text-gray-500 font-semibold">
            Welcome Back
          </span>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-gray-900">
            Sign In to KROMA
          </h1>
          <p className="text-xs text-gray-600">
            Access your orders, track deliveries, and manage saved addresses.
          </p>
        </div>

        {errorMsg && (
          <div className="p-3 bg-red-50 border border-red-200 text-red-600 rounded-md text-xs">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-gray-700 block">
              Email Address
            </label>
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full bg-white border border-gray-300 rounded-md px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-black"
              />
              <Mail className="w-4 h-4 text-gray-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <label className="text-xs font-semibold text-gray-700 block">
                Password
              </label>
            </div>
            <div className="relative">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full bg-white border border-gray-300 rounded-md px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-black"
              />
              <Lock className="w-4 h-4 text-gray-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 bg-black text-white text-xs font-mono font-bold tracking-wider uppercase rounded-md hover:bg-gray-800 transition-colors shadow-sm disabled:opacity-50"
          >
            {isSubmitting ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        {/* Instant Demo Access Buttons */}
        <div className="pt-4 border-t border-gray-200 space-y-2">
          <span className="text-[11px] font-mono uppercase text-gray-400 text-center block font-medium">
            One-Click Demo Access
          </span>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => handleDemoLogin(false)}
              className="py-2 px-3 border border-gray-300 bg-gray-50 text-gray-800 text-xs font-medium rounded hover:bg-gray-100 transition-colors text-center"
            >
              Customer Demo
            </button>
            <button
              onClick={() => handleDemoLogin(true)}
              className="py-2 px-3 border border-emerald-300 bg-emerald-50 text-emerald-800 text-xs font-medium rounded hover:bg-emerald-100 transition-colors text-center"
            >
              Admin Demo
            </button>
          </div>
        </div>

        <div className="text-center text-xs text-gray-600 pt-1">
          Don&apos;t have an account yet?{' '}
          <Link href="/account/register" className="text-black font-semibold underline hover:text-gray-700">
            Create an Account
          </Link>
        </div>

      </div>
    </div>
  );
}
