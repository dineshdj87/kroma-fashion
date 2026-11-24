'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  Search,
  Package,
  Truck,
  CheckCircle2,
  Clock,
  MapPin,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { Order } from '@/data/types';

function TrackOrderContent() {
  const searchParams = useSearchParams();
  const initialId = searchParams ? (searchParams.get('id') || '') : '';
  const { getOrderById, getOrdersForCustomer, orders } = useStore();

  const [query, setQuery] = useState(initialId);
  const [searchedOrder, setSearchedOrder] = useState<Order | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    if (initialId) {
      const found = getOrderById(initialId);
      if (found) {
        setSearchedOrder(found);
        setHasSearched(true);
      }
    }
  }, [initialId, getOrderById]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setHasSearched(true);
    const byId = getOrderById(query);
    if (byId) {
      setSearchedOrder(byId);
      return;
    }

    const byCustomer = getOrdersForCustomer(query);
    if (byCustomer.length > 0) {
      setSearchedOrder(byCustomer[0]);
      return;
    }

    setSearchedOrder(null);
  };

  // Status Milestones Mapping
  const milestones = [
    { label: 'Confirmed', sub: 'Cash on Delivery Verified' },
    { label: 'Processing', sub: 'Atelier Quality Inspection' },
    { label: 'Shipped', sub: 'Handed to Courier (BlueDart)' },
    { label: 'Out for Delivery', sub: 'Courier Agent on Route' },
    { label: 'Delivered', sub: 'Cash Received at Doorstep' },
  ];

  const getMilestoneIndex = (status: string) => {
    switch (status) {
      case 'Pending':
        return 0;
      case 'Confirmed':
        return 1;
      case 'Processing':
        return 2;
      case 'Shipped':
        return 3;
      case 'Out for Delivery':
        return 4;
      case 'Delivered':
        return 5;
      default:
        return 1;
    }
  };

  const currentStep = searchedOrder ? getMilestoneIndex(searchedOrder.orderStatus) : 0;

  return (
    <div className="min-h-screen py-12 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Header */}
      <div className="text-center space-y-3 mb-10 pb-8 border-b border-white/10">
        <span className="text-[10px] font-mono tracking-widest-xl uppercase text-metallic font-semibold">
          REAL-TIME DISPATCH TRACKER
        </span>
        <h1 className="font-display font-black text-3xl sm:text-5xl uppercase text-white tracking-tight">
          TRACK YOUR <span className="text-chrome">ORDER</span>
        </h1>
        <p className="text-xs sm:text-sm text-metallic-light max-w-md mx-auto">
          Enter your unique Order ID (e.g. <strong className="text-white">KROMA-COD-849201</strong>) or your registered 10-digit mobile number.
        </p>
      </div>

      {/* Search Input */}
      <div className="bg-obsidian-900 border border-white/15 p-6 sm:p-8 shadow-xl mb-10">
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <input
              type="text"
              required
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Enter Order ID or Mobile Number"
              className="w-full bg-obsidian-950 border border-white/20 px-4 py-3.5 pl-11 text-xs font-mono uppercase tracking-wider text-white placeholder:text-metallic-dark focus:outline-none focus:border-white"
            />
            <Search className="w-4 h-4 text-metallic absolute left-4 top-1/2 -translate-y-1/2" />
          </div>
          <button
            type="submit"
            className="px-8 py-3.5 bg-white text-obsidian text-xs font-mono font-bold tracking-widest-xl uppercase hover:bg-metallic-light transition-all"
          >
            TRACK STATUS
          </button>
        </form>

        {/* Demo order quick links */}
        <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap items-center gap-2 text-[11px] font-mono text-metallic-dark">
          <span>Quick Demo Orders:</span>
          {orders.slice(0, 2).map((o) => (
            <button
              key={o.id}
              onClick={() => {
                setQuery(o.orderNumber);
                setSearchedOrder(o);
                setHasSearched(true);
              }}
              className="px-2 py-0.5 border border-white/15 text-white hover:border-white"
            >
              {o.orderNumber}
            </button>
          ))}
        </div>
      </div>

      {/* Tracking Results */}
      {hasSearched && !searchedOrder && (
        <div className="p-8 bg-obsidian-900 border border-red-500/30 text-center space-y-3">
          <AlertCircle className="w-8 h-8 text-red-400 mx-auto" />
          <h3 className="font-display font-bold uppercase text-base text-white">
            No Order Found for "{query}"
          </h3>
          <p className="text-xs text-metallic-dark max-w-sm mx-auto">
            Please verify the order ID received in your confirmation message or try using the 10-digit mobile number provided at checkout.
          </p>
        </div>
      )}

      {searchedOrder && (
        <div className="luxury-glass border border-white/15 p-6 sm:p-10 space-y-8 animate-in fade-in duration-300">
          
          {/* Order Header Summary */}
          <div className="flex flex-col sm:flex-row justify-between sm:items-center pb-6 border-b border-white/10 gap-4">
            <div>
              <span className="text-[10px] font-mono uppercase text-emerald-400 tracking-wider font-bold block">
                ● CURRENT STATUS: {searchedOrder.orderStatus.toUpperCase()}
              </span>
              <h2 className="font-display font-bold text-2xl uppercase text-white mt-1">
                {searchedOrder.orderNumber}
              </h2>
              <span className="text-xs font-mono text-metallic-dark">
                Placed on: {new Date(searchedOrder.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
              </span>
            </div>

            <div className="text-left sm:text-right font-mono text-xs">
              <span className="text-metallic-dark block uppercase">Payment Due (COD)</span>
              <span className="text-xl font-bold text-white">
                ₹{searchedOrder.totalAmount.toLocaleString('en-IN')}
              </span>
              <span className="text-[10px] text-emerald-400 block">Collect Cash on Delivery</span>
            </div>
          </div>

          {/* Progress Timeline Tracker */}
          <div className="py-4">
            <span className="text-[10px] font-mono tracking-widest-xl uppercase text-metallic-dark block mb-6">
              DISPATCH MILESTONES
            </span>

            <div className="relative flex flex-col md:flex-row justify-between gap-6 md:gap-2">
              {milestones.map((m, idx) => {
                const isPassed = currentStep > idx;
                const isCurrent = currentStep === idx + 1;

                return (
                  <div key={idx} className="flex md:flex-col items-center md:items-center text-left md:text-center space-x-3 md:space-x-0 relative z-10 flex-1">
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center font-mono text-xs font-bold transition-all ${
                        isPassed
                          ? 'bg-emerald-400 text-obsidian shadow-lg'
                          : isCurrent
                          ? 'bg-white text-obsidian ring-4 ring-white/20'
                          : 'bg-obsidian-950 border border-white/20 text-metallic-dark'
                      }`}
                    >
                      {isPassed ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                    </div>

                    <div className="md:mt-3">
                      <span className={`text-xs font-display font-semibold uppercase block ${
                        isPassed || isCurrent ? 'text-white' : 'text-metallic-dark'
                      }`}>
                        {m.label}
                      </span>
                      <span className="text-[10px] font-mono text-metallic-dark">
                        {m.sub}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Shipping & Recipient Card */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-white/10 font-mono text-xs text-metallic-light">
            <div className="p-4 bg-obsidian-950 border border-white/10 space-y-2">
              <span className="text-[10px] uppercase text-white font-bold block border-b border-white/10 pb-1">
                Recipient Details
              </span>
              <p><strong className="text-white">{searchedOrder.customerName}</strong></p>
              <p>Email: {searchedOrder.customerEmail}</p>
              <p>Mobile: +91 {searchedOrder.customerMobile}</p>
            </div>

            <div className="p-4 bg-obsidian-950 border border-white/10 space-y-2">
              <span className="text-[10px] uppercase text-white font-bold block border-b border-white/10 pb-1">
                Delivery Destination
              </span>
              <p>{searchedOrder.shippingAddress.houseNumber}, {searchedOrder.shippingAddress.street}</p>
              <p>{searchedOrder.shippingAddress.city}, {searchedOrder.shippingAddress.state} – <strong className="text-white">{searchedOrder.shippingAddress.pincode}</strong></p>
              <p className="text-emerald-400">Tracking: {searchedOrder.trackingNumber}</p>
            </div>
          </div>

          {/* Reserved Items */}
          <div className="pt-4 border-t border-white/10 space-y-3">
            <span className="text-[10px] font-mono uppercase text-metallic-dark tracking-wider block">
              Package Contents ({searchedOrder.items.length})
            </span>
            <div className="space-y-3">
              {searchedOrder.items.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center p-3 bg-obsidian-950 border border-white/5">
                  <div className="flex items-center space-x-3">
                    <img src={item.image} alt={item.name} className="w-10 h-12 object-cover border border-white/10" />
                    <div>
                      <h4 className="font-display text-xs text-white font-semibold">{item.name}</h4>
                      <p className="font-mono text-[10px] text-metallic-dark">
                        Size: {item.size} • Color: {item.color} • Quantity: {item.quantity}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-white font-bold">
                    ₹{item.totalPrice.toLocaleString('en-IN')}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

    </div>
  );
}

export default function TrackOrderPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center font-mono text-xs text-metallic">Loading Tracker...</div>}>
      <TrackOrderContent />
    </Suspense>
  );
}
