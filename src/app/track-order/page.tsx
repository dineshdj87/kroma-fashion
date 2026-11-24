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

  // Status Milestones Mapping with friendly human copy
  const milestones = [
    { label: 'Order Placed', sub: 'Cash on Delivery confirmed' },
    { label: 'Processing', sub: 'Quality checked & packed' },
    { label: 'Dispatched', sub: 'Shipped via courier partner' },
    { label: 'Out for Delivery', sub: 'Arriving at your doorstep' },
    { label: 'Delivered', sub: 'Cash collected upon delivery' },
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
      <div className="text-center space-y-3 mb-10 pb-8 border-b border-gray-200">
        <span className="text-[11px] font-mono tracking-widest uppercase text-gray-500 font-semibold">
          Order Tracking
        </span>
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-gray-900 tracking-tight">
          Track Your Delivery
        </h1>
        <p className="text-sm text-gray-600 max-w-md mx-auto">
          Enter your order ID (e.g. <strong className="text-gray-900">KROMA-COD-849201</strong>) or your 10-digit mobile number.
        </p>
      </div>

      {/* Search Input */}
      <div className="bg-gray-50 border border-gray-200 p-6 sm:p-8 rounded-lg shadow-sm mb-10">
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <input
              type="text"
              required
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Enter Order ID or 10-digit mobile number"
              className="w-full bg-white border border-gray-300 rounded-md px-4 py-3 pl-11 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-black focus:border-black"
            />
            <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
          </div>
          <button
            type="submit"
            className="px-8 py-3 bg-black text-white text-xs font-mono font-bold tracking-wider uppercase hover:bg-gray-800 transition-all rounded-md shadow-sm"
          >
            Track Order
          </button>
        </form>

        {/* Demo order quick links */}
        <div className="mt-4 pt-3 border-t border-gray-200 flex flex-wrap items-center gap-2 text-xs text-gray-500">
          <span>Demo Orders:</span>
          {orders.slice(0, 2).map((o) => (
            <button
              key={o.id}
              onClick={() => {
                setQuery(o.orderNumber);
                setSearchedOrder(o);
                setHasSearched(true);
              }}
              className="px-2.5 py-1 bg-white border border-gray-300 text-gray-700 text-xs rounded hover:border-black transition-colors"
            >
              {o.orderNumber}
            </button>
          ))}
        </div>
      </div>

      {/* Tracking Results */}
      {hasSearched && !searchedOrder && (
        <div className="p-8 bg-red-50 border border-red-200 rounded-lg text-center space-y-3">
          <AlertCircle className="w-8 h-8 text-red-500 mx-auto" />
          <h3 className="font-semibold text-base text-gray-900">
            No order found matching &quot;{query}&quot;
          </h3>
          <p className="text-xs text-gray-600 max-w-sm mx-auto">
            Please double-check the Order ID from your confirmation message, or try the 10-digit mobile number you entered during checkout.
          </p>
        </div>
      )}

      {searchedOrder && (
        <div className="bg-white border border-gray-200 rounded-lg p-6 sm:p-8 space-y-8 shadow-sm">
          
          {/* Order Header Summary */}
          <div className="flex flex-col sm:flex-row justify-between sm:items-center pb-6 border-b border-gray-200 gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-medium rounded-full mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                Status: {searchedOrder.orderStatus}
              </span>
              <h2 className="font-display font-bold text-2xl text-gray-900">
                {searchedOrder.orderNumber}
              </h2>
              <span className="text-xs text-gray-500">
                Placed on {new Date(searchedOrder.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
              </span>
            </div>

            <div className="text-left sm:text-right">
              <span className="text-xs text-gray-500 block">Payment Due on Delivery</span>
              <span className="text-2xl font-bold text-gray-900">
                ₹{searchedOrder.totalAmount.toLocaleString('en-IN')}
              </span>
              <span className="text-xs text-emerald-600 block font-medium">Cash on Delivery (No upfront fee)</span>
            </div>
          </div>

          {/* Progress Timeline Tracker */}
          <div className="py-2">
            <h3 className="text-xs font-mono uppercase tracking-wider text-gray-500 font-semibold mb-6">
              Delivery Progress
            </h3>

            <div className="relative flex flex-col md:flex-row justify-between gap-6 md:gap-2">
              {milestones.map((m, idx) => {
                const isPassed = currentStep > idx;
                const isCurrent = currentStep === idx + 1;

                return (
                  <div key={idx} className="flex md:flex-col items-center text-left md:text-center space-x-3 md:space-x-0 relative z-10 flex-1">
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                        isPassed
                          ? 'bg-emerald-500 text-white shadow-sm'
                          : isCurrent
                          ? 'bg-black text-white ring-4 ring-gray-100'
                          : 'bg-gray-100 border border-gray-300 text-gray-400'
                      }`}
                    >
                      {isPassed ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                    </div>

                    <div className="md:mt-3">
                      <span className={`text-xs font-semibold block ${
                        isPassed || isCurrent ? 'text-gray-900' : 'text-gray-400'
                      }`}>
                        {m.label}
                      </span>
                      <span className="text-[11px] text-gray-500">
                        {m.sub}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Shipping & Recipient Card */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-gray-200 text-xs text-gray-700">
            <div className="p-4 bg-gray-50 border border-gray-200 rounded-md space-y-1.5">
              <span className="text-[11px] font-bold uppercase text-gray-900 block border-b border-gray-200 pb-1">
                Recipient Details
              </span>
              <p className="font-semibold text-gray-900">{searchedOrder.customerName}</p>
              <p>Email: {searchedOrder.customerEmail}</p>
              <p>Mobile: +91 {searchedOrder.customerMobile}</p>
            </div>

            <div className="p-4 bg-gray-50 border border-gray-200 rounded-md space-y-1.5">
              <span className="text-[11px] font-bold uppercase text-gray-900 block border-b border-gray-200 pb-1">
                Delivery Address
              </span>
              <p>{searchedOrder.shippingAddress.houseNumber}, {searchedOrder.shippingAddress.street}</p>
              <p>{searchedOrder.shippingAddress.city}, {searchedOrder.shippingAddress.state} – <strong className="text-gray-900">{searchedOrder.shippingAddress.pincode}</strong></p>
              <p className="text-emerald-700 font-medium pt-0.5">Courier Tracking: {searchedOrder.trackingNumber}</p>
            </div>
          </div>

          {/* Order Items */}
          <div className="pt-4 border-t border-gray-200 space-y-3">
            <span className="text-xs font-mono uppercase tracking-wider text-gray-500 font-semibold block">
              Items in This Order ({searchedOrder.items.length})
            </span>
            <div className="space-y-3">
              {searchedOrder.items.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center p-3 bg-gray-50 border border-gray-200 rounded-md">
                  <div className="flex items-center space-x-3">
                    <img src={item.image} alt={item.name} className="w-12 h-14 object-cover rounded border border-gray-200" />
                    <div>
                      <h4 className="text-xs font-semibold text-gray-900">{item.name}</h4>
                      <p className="text-[11px] text-gray-500">
                        Size: {item.size} • Color: {item.color} • Qty: {item.quantity}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-gray-900">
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
    <Suspense fallback={<div className="p-12 text-center text-sm text-gray-500">Loading order tracker...</div>}>
      <TrackOrderContent />
    </Suspense>
  );
}
