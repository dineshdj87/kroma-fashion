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
  AlertCircle,
  ArrowRight,
  RotateCcw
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

  // Status Milestones Mapping matching prompt section 18
  const milestones = [
    { label: 'Order Placed', sub: 'Cash on Delivery registered' },
    { label: 'Confirmed', sub: 'Order verified by KROMA atelier' },
    { label: 'Processing & Packed', sub: 'Quality inspected & packed' },
    { label: 'Shipped', sub: 'Dispatched via BlueDart Express' },
    { label: 'Out for Delivery', sub: 'Courier agent reaching doorstep' },
    { label: 'Delivered', sub: 'Cash collected upon delivery' },
  ];

  const getMilestoneIndex = (status: string) => {
    switch (status) {
      case 'Pending':
        return 1;
      case 'Confirmed':
        return 2;
      case 'Processing':
        return 3;
      case 'Packed':
        return 3;
      case 'Shipped':
        return 4;
      case 'Out for Delivery':
        return 5;
      case 'Delivered':
        return 6;
      default:
        return 2;
    }
  };

  const currentStep = searchedOrder ? getMilestoneIndex(searchedOrder.orderStatus) : 0;

  return (
    <div className="min-h-screen py-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-white text-gray-900">
      
      {/* Header */}
      <div className="text-center space-y-2 mb-8 pb-6 border-b border-gray-200">
        <span className="text-[11px] font-mono tracking-widest uppercase text-[#018849] font-black">
          ⚡ 100% Cash On Delivery Tracking
        </span>
        <h1 className="font-sans font-black text-3xl sm:text-4xl text-black tracking-tight uppercase">
          Track Your Order
        </h1>
        <p className="text-xs sm:text-sm text-gray-600 max-w-md mx-auto font-medium">
          Enter your order ID (e.g. <strong className="text-black font-mono">KROMA-COD-849201</strong>) or your 10-digit mobile number.
        </p>
      </div>

      {/* Search Input Box */}
      <div className="bg-[#F8F9FA] border border-gray-200 p-5 sm:p-7 rounded-xs shadow-xs mb-8">
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <input
              type="text"
              required
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Enter Order ID or 10-digit mobile number"
              className="w-full bg-white border border-gray-300 rounded-xs px-4 py-3 pl-11 text-xs sm:text-sm text-black placeholder:text-gray-400 focus:outline-none focus:border-black font-medium"
            />
            <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
          </div>
          <button
            type="submit"
            className="px-8 py-3 bg-black hover:bg-[#018849] text-white text-xs font-black tracking-wider uppercase transition-colors rounded-xs shadow-sm shrink-0"
          >
            Track Fit
          </button>
        </form>

        {/* Demo order quick links */}
        <div className="mt-4 pt-3 border-t border-gray-200 flex flex-wrap items-center gap-2 text-xs text-gray-500">
          <span className="font-bold text-gray-700">Quick Test Demo:</span>
          {orders.slice(0, 3).map((o) => (
            <button
              key={o.id}
              onClick={() => {
                setQuery(o.orderNumber);
                setSearchedOrder(o);
                setHasSearched(true);
              }}
              className="px-2.5 py-1 bg-white border border-gray-300 text-black text-xs font-mono font-bold rounded-xs hover:border-black transition-colors"
            >
              {o.orderNumber}
            </button>
          ))}
        </div>
      </div>

      {/* Not Found */}
      {hasSearched && !searchedOrder && (
        <div className="p-8 bg-[#F7F3ED] border border-[#E9DFD2] rounded-xs text-center space-y-3">
          <AlertCircle className="w-8 h-8 text-[#FF7448] mx-auto" />
          <h3 className="font-black text-base text-black uppercase">
            No order found matching &quot;{query}&quot;
          </h3>
          <p className="text-xs text-gray-600 max-w-sm mx-auto font-medium">
            &quot;Nothing found. Maybe your dream outfit is still being designed.&quot; Double-check the Order ID from your confirmation message or your mobile number.
          </p>
        </div>
      )}

      {/* Tracking Results Card */}
      {searchedOrder && (
        <div className="bg-white border border-gray-200 rounded-xs p-5 sm:p-8 space-y-8 shadow-sm">
          
          {/* Order Header Summary */}
          <div className="flex flex-col sm:flex-row justify-between sm:items-center pb-6 border-b border-gray-200 gap-4">
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <span className="px-2.5 py-1 bg-emerald-50 text-[#018849] border border-emerald-200 text-[10px] font-black uppercase rounded-xs">
                  Order Status: {searchedOrder.orderStatus}
                </span>
                <span className="px-2.5 py-1 bg-[#FFF9D2] text-black border border-[#FFD900] text-[10px] font-black uppercase rounded-xs">
                  COD: {searchedOrder.paymentStatus}
                </span>
              </div>
              <h2 className="font-sans font-black text-2xl text-black">
                {searchedOrder.orderNumber}
              </h2>
              <span className="text-xs text-gray-500 font-medium">
                Placed on {new Date(searchedOrder.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
              </span>
            </div>

            <div className="text-left sm:text-right">
              <span className="text-xs text-gray-500 block">Amount to Pay upon Delivery</span>
              <span className="text-2xl font-black text-black">
                ₹{searchedOrder.totalAmount.toLocaleString('en-IN')}
              </span>
              <span className="text-xs text-[#018849] block font-bold">100% Cash On Delivery</span>
            </div>
          </div>

          {/* Progress Timeline Tracker */}
          <div className="py-2">
            <h3 className="text-xs font-mono uppercase tracking-wider text-gray-500 font-bold mb-6">
              Visual Delivery Timeline
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {milestones.map((m, idx) => {
                const stepNum = idx + 1;
                const isPassed = currentStep >= stepNum;
                const isCurrent = currentStep === stepNum;

                return (
                  <div
                    key={idx}
                    className={`p-3 border rounded-xs flex flex-col justify-between space-y-2 text-center transition-all ${
                      isCurrent
                        ? 'border-black bg-[#F8F9FA] shadow-xs'
                        : isPassed
                        ? 'border-emerald-300 bg-emerald-50/50'
                        : 'border-gray-200 bg-white opacity-60'
                    }`}
                  >
                    <div
                      className={`w-7 h-7 mx-auto rounded-full flex items-center justify-center text-xs font-bold ${
                        isCurrent
                          ? 'bg-black text-white'
                          : isPassed
                          ? 'bg-[#018849] text-white'
                          : 'bg-gray-200 text-gray-500'
                      }`}
                    >
                      {isPassed ? <CheckCircle2 className="w-4 h-4" /> : stepNum}
                    </div>

                    <div>
                      <span className="text-xs font-black text-black uppercase block leading-tight">
                        {m.label}
                      </span>
                      <span className="text-[10px] text-gray-500 block leading-tight mt-0.5">
                        {m.sub}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recipient & Shipping Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-gray-200 text-xs">
            <div className="p-4 bg-[#F8F9FA] border border-gray-200 rounded-xs space-y-1">
              <span className="text-[10px] font-black uppercase text-gray-500 tracking-wider block border-b border-gray-200 pb-1">
                Recipient Details
              </span>
              <p className="font-bold text-black text-sm">{searchedOrder.customerName}</p>
              <p className="text-gray-600">Email: <strong className="text-black">{searchedOrder.customerEmail}</strong></p>
              <p className="text-gray-600">Mobile: <strong className="text-black">+91 {searchedOrder.customerMobile}</strong></p>
              <p className="text-gray-500 text-[11px] pt-1 font-mono">Special Notes: {searchedOrder.notes || 'None'}</p>
            </div>

            <div className="p-4 bg-[#F8F9FA] border border-gray-200 rounded-xs space-y-1">
              <span className="text-[10px] font-black uppercase text-gray-500 tracking-wider block border-b border-gray-200 pb-1">
                Delivery Address & Courier
              </span>
              <p className="text-gray-700">{searchedOrder.shippingAddress.houseNumber}, {searchedOrder.shippingAddress.street}</p>
              <p className="text-gray-700">{searchedOrder.shippingAddress.city}, {searchedOrder.shippingAddress.state} – <strong className="text-black">{searchedOrder.shippingAddress.pincode}</strong></p>
              <div className="pt-2 text-[11px] font-medium text-[#018849] flex items-center space-x-1">
                <Truck className="w-3.5 h-3.5" />
                <span>Courier: BlueDart / Delhivery Express ({searchedOrder.trackingNumber})</span>
              </div>
            </div>
          </div>

          {/* Items in this order */}
          <div className="pt-4 border-t border-gray-200 space-y-3">
            <span className="text-xs font-mono uppercase tracking-wider text-gray-500 font-bold block">
              Items in This Order ({searchedOrder.items.length})
            </span>
            <div className="space-y-2">
              {searchedOrder.items.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center p-3 bg-[#F8F9FA] border border-gray-200 rounded-xs">
                  <div className="flex items-center space-x-3">
                    <img src={item.image} alt={item.name} className="w-12 h-14 object-cover rounded-xs border border-gray-200" />
                    <div>
                      <h4 className="text-xs font-bold text-black">{item.name}</h4>
                      <p className="text-[11px] text-gray-500">
                        Size: <strong className="text-black">{item.size}</strong> • Color: <strong className="text-black">{item.color}</strong> • Qty: <strong className="text-black">{item.quantity}</strong>
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-black text-black">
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
    <Suspense fallback={<div className="p-12 text-center text-xs text-gray-500">Loading order tracker...</div>}>
      <TrackOrderContent />
    </Suspense>
  );
}
