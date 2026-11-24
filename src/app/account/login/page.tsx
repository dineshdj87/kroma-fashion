'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Lock, Mail, ArrowRight, ShieldCheck, User } from 'lucide-react';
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
      setErrorMsg(res.error || 'Authentication failed. Please verify credentials.');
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
      <div className="max-w-md w-full bg-obsidian-900 border border-white/15 p-8 sm:p-10 shadow-2xl space-y-6">
        
        <div className="text-center space-y-2">
          <span className="text-[10px] font-mono tracking-widest-xl uppercase text-metallic font-semibold">
            ATELIER CLIENT PORTAL
          </span>
          <h1 className="font-display font-black text-2xl sm:text-3xl uppercase text-white">
            SIGN <span className="text-chrome">IN</span>
          </h1>
          <p className="text-xs text-metallic-light">
            Access your order history, live COD parcel tracking, and saved addresses.
          </p>
        </div>

        {errorMsg && (
          <div className="p-3 bg-red-950/60 border border-red-500/40 text-red-300 font-mono text-xs">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4 font-mono text-xs">
          <div className="space-y-1.5">
            <label className="text-metallic-dark uppercase text-[11px] block">
              Email Address
            </label>
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="client@example.com"
                className="w-full bg-obsidian-950 border border-white/20 px-3.5 py-3 text-white placeholder:text-metallic-dark focus:outline-none focus:border-white"
              />
              <Mail className="w-4 h-4 text-metallic absolute right-3.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <label className="text-metallic-dark uppercase text-[11px] block">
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
                className="w-full bg-obsidian-950 border border-white/20 px-3.5 py-3 text-white placeholder:text-metallic-dark focus:outline-none focus:border-white"
              />
              <Lock className="w-4 h-4 text-metallic absolute right-3.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 bg-white text-obsidian text-xs font-mono font-bold tracking-widest-xl uppercase hover:bg-metallic-light transition-all shadow-xl disabled:opacity-50"
          >
            {isSubmitting ? 'VERIFYING...' : 'SIGN IN TO ATELIER'}
          </button>
        </form>

        {/* Instant Demo Access Buttons */}
        <div className="pt-2 border-t border-white/10 space-y-2">
          <span className="text-[10px] font-mono uppercase text-metallic-dark text-center block">
            Instant Demo Sign-In
          </span>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => handleDemoLogin(false)}
              className="py-2.5 px-3 border border-white/15 bg-obsidian-950 text-white font-mono text-[11px] uppercase hover:border-white transition-all text-center"
            >
              Customer Demo
            </button>
            <button
              onClick={() => handleDemoLogin(true)}
              className="py-2.5 px-3 border border-emerald-400/40 bg-emerald-950/30 text-emerald-300 font-mono text-[11px] uppercase hover:border-emerald-400 transition-all text-center"
            >
              Admin Demo
            </button>
          </div>
        </div>

        <div className="text-center font-mono text-xs text-metallic-light pt-2">
          Don't have an atelier account?{' '}
          <Link href="/account/register" className="text-white underline hover:text-metallic">
            Register Here
          </Link>
        </div>

      </div>
    </div>
  );
}
