'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { User, Mail, Phone, Lock, ShieldCheck } from 'lucide-react';
import { useStore } from '@/context/StoreContext';

export default function RegisterPage() {
  const router = useRouter();
  const { register, user } = useStore();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (user) {
    router.push('/account');
    return null;
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanMobile = mobile.replace(/\D/g, '');
    if (cleanMobile.length < 10) {
      setErrorMsg('Please enter a valid 10-digit Indian mobile number for Cash on Delivery orders.');
      return;
    }

    setIsSubmitting(true);
    const res = await register({
      fullName,
      email,
      mobile: cleanMobile,
      password,
    });
    setIsSubmitting(false);

    if (res.success) {
      router.push('/account');
    } else {
      setErrorMsg(res.error || 'Registration failed.');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-16 px-4">
      <div className="max-w-md w-full bg-obsidian-900 border border-white/15 p-8 sm:p-10 shadow-2xl space-y-6">
        
        <div className="text-center space-y-2">
          <span className="text-[10px] font-mono tracking-widest-xl uppercase text-metallic font-semibold">
            BECOME A KROMA PATRON
          </span>
          <h1 className="font-display font-black text-2xl sm:text-3xl uppercase text-white">
            CLIENT <span className="text-chrome">REGISTRATION</span>
          </h1>
          <p className="text-xs text-metallic-light">
            Enjoy seamless Cash On Delivery, private previews, and complimentary express returns.
          </p>
        </div>

        {errorMsg && (
          <div className="p-3 bg-red-950/60 border border-red-500/40 text-red-300 font-mono text-xs">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleRegister} className="space-y-4 font-mono text-xs">
          <div className="space-y-1.5">
            <label className="text-metallic-dark uppercase text-[11px] block">
              Full Name *
            </label>
            <div className="relative">
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Aarav Sharma"
                className="w-full bg-obsidian-950 border border-white/20 px-3.5 py-3 text-white placeholder:text-metallic-dark focus:outline-none focus:border-white"
              />
              <User className="w-4 h-4 text-metallic absolute right-3.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-metallic-dark uppercase text-[11px] block">
              Email Address *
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
            <label className="text-metallic-dark uppercase text-[11px] block">
              Mobile Number (10 digits for COD verification) *
            </label>
            <div className="relative flex">
              <span className="px-3 py-3 bg-obsidian-950 border border-r-0 border-white/20 text-metallic font-mono text-xs">
                +91
              </span>
              <input
                type="tel"
                required
                maxLength={10}
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                placeholder="9876543210"
                className="flex-1 bg-obsidian-950 border border-white/20 px-3.5 py-3 text-white placeholder:text-metallic-dark focus:outline-none focus:border-white"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-metallic-dark uppercase text-[11px] block">
              Password *
            </label>
            <div className="relative">
              <input
                type="password"
                required
                minLength={6}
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
            {isSubmitting ? 'CREATING CLIENT ACCOUNT...' : 'REGISTER FOR ATELIER'}
          </button>
        </form>

        <div className="text-center font-mono text-xs text-metallic-light pt-2">
          Already registered?{' '}
          <Link href="/account/login" className="text-white underline hover:text-metallic">
            Sign In Here
          </Link>
        </div>

      </div>
    </div>
  );
}
