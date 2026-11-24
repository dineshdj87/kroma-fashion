'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  User,
  Package,
  MapPin,
  Heart,
  LogOut,
  RotateCcw,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Plus
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';

export default function AccountPage() {
  const router = useRouter();
  const {
    user,
    logout,
    orders,
    savedAddresses,
    saveAddress,
    wishlist,
    products,
    updateProfile
  } = useStore();

  const [activeTab, setActiveTab] = useState<'orders' | 'profile' | 'addresses' | 'returns'>('orders');

  // New address modal state
  const [isAddingAddress, setIsAddingAddress] = useState(false);
  const [newAddress, setNewAddress] = useState({
    fullName: user?.fullName || '',
    mobile: user?.mobile || '',
    houseNumber: '',
    street: '',
    city: '',
    state: 'Delhi',
    pincode: '',
  });

  if (!user) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 space-y-4 max-w-md mx-auto">
        <h2 className="font-display text-2xl uppercase tracking-widest text-white">
          Client Identification Required
        </h2>
        <p className="text-xs text-metallic-dark leading-relaxed">
          Please sign in to view your orders, live Cash on Delivery status, and private client dossiers.
        </p>
        <div className="flex gap-3 pt-2">
          <Link
            href="/account/login"
            className="px-6 py-3 bg-white text-obsidian font-mono text-xs uppercase font-bold tracking-widest hover:bg-metallic-light transition-all"
          >
            Sign In
          </Link>
          <Link
            href="/account/register"
            className="px-6 py-3 border border-white/20 text-white font-mono text-xs uppercase tracking-widest hover:bg-white/10 transition-all"
          >
            Register
          </Link>
        </div>
      </div>
    );
  }

  const userOrders = orders.filter(
    (o) =>
      o.customerEmail.toLowerCase() === user.email.toLowerCase() ||
      o.customerMobile === user.mobile
  );

  const handleSaveNewAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddress.houseNumber || !newAddress.street || !newAddress.city || !newAddress.pincode) {
      alert('Please complete all address fields.');
      return;
    }
    saveAddress({
      fullName: newAddress.fullName || user.fullName,
      mobile: newAddress.mobile || user.mobile,
      houseNumber: newAddress.houseNumber,
      street: newAddress.street,
      city: newAddress.city,
      state: newAddress.state,
      pincode: newAddress.pincode,
      isDefault: false,
    });
    setIsAddingAddress(false);
  };

  return (
    <div className="min-h-screen py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Account Header */}
      <div className="pb-8 border-b border-white/10 flex flex-col sm:flex-row justify-between sm:items-end gap-4">
        <div>
          <span className="text-[10px] font-mono tracking-widest-xl uppercase text-emerald-400 font-bold">
            CLIENT DOSSIER • {user.role.toUpperCase()}
          </span>
          <h1 className="font-display font-black text-3xl sm:text-4xl uppercase text-white mt-1">
            WELCOME, {user.fullName}
          </h1>
          <p className="text-xs font-mono text-metallic-dark mt-1">
            Registered: {user.email} • {user.mobile ? `+91 ${user.mobile}` : 'Indian COD Verified'}
          </p>
        </div>

        <div className="flex items-center space-x-3">
          {user.role === 'admin' && (
            <Link
              href="/admin"
              className="px-4 py-2 bg-emerald-500 text-obsidian font-mono text-xs font-bold uppercase tracking-wider hover:bg-emerald-400 transition-all"
            >
              Admin Dashboard →
            </Link>
          )}
          <button
            onClick={() => {
              logout();
              router.push('/');
            }}
            className="px-4 py-2 border border-white/20 text-metallic-light hover:text-white hover:border-white font-mono text-xs uppercase flex items-center space-x-1.5 transition-all"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8">
        
        {/* Navigation Sidebar */}
        <div className="lg:col-span-3 space-y-2 font-mono text-xs">
          <button
            onClick={() => setActiveTab('orders')}
            className={`w-full text-left p-3.5 flex items-center space-x-3 border transition-all ${
              activeTab === 'orders'
                ? 'border-white bg-white text-obsidian font-bold'
                : 'border-white/10 text-metallic hover:text-white hover:border-white/30'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>My Orders ({userOrders.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('addresses')}
            className={`w-full text-left p-3.5 flex items-center space-x-3 border transition-all ${
              activeTab === 'addresses'
                ? 'border-white bg-white text-obsidian font-bold'
                : 'border-white/10 text-metallic hover:text-white hover:border-white/30'
            }`}
          >
            <MapPin className="w-4 h-4" />
            <span>Saved Addresses ({savedAddresses.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('profile')}
            className={`w-full text-left p-3.5 flex items-center space-x-3 border transition-all ${
              activeTab === 'profile'
                ? 'border-white bg-white text-obsidian font-bold'
                : 'border-white/10 text-metallic hover:text-white hover:border-white/30'
            }`}
          >
            <User className="w-4 h-4" />
            <span>Profile Settings</span>
          </button>

          <button
            onClick={() => setActiveTab('returns')}
            className={`w-full text-left p-3.5 flex items-center space-x-3 border transition-all ${
              activeTab === 'returns'
                ? 'border-white bg-white text-obsidian font-bold'
                : 'border-white/10 text-metallic hover:text-white hover:border-white/30'
            }`}
          >
            <RotateCcw className="w-4 h-4" />
            <span>Return & Exchange Requests</span>
          </button>

          <Link
            href="/wishlist"
            className="w-full text-left p-3.5 flex items-center space-x-3 border border-white/10 text-metallic hover:text-white hover:border-white/30 block"
          >
            <Heart className="w-4 h-4" />
            <span>My Wishlist ({wishlist.length})</span>
          </Link>
        </div>

        {/* Tab Content Display */}
        <div className="lg:col-span-9">
          
          {/* TAB 1: ORDERS */}
          {activeTab === 'orders' && (
            <div className="space-y-6">
              <h2 className="font-display font-bold text-lg uppercase tracking-wider text-white border-b border-white/10 pb-3">
                Order History & Live COD Dispatch
              </h2>

              {userOrders.length === 0 ? (
                <div className="p-12 text-center bg-obsidian-900 border border-white/10 space-y-3 font-mono text-xs">
                  <p className="text-metallic-dark">No orders registered under this account yet.</p>
                  <Link
                    href="/collections/men"
                    className="inline-block mt-2 px-6 py-2.5 bg-white text-obsidian font-bold uppercase tracking-wider"
                  >
                    Start Shopping
                  </Link>
                </div>
              ) : (
                <div className="space-y-6">
                  {userOrders.map((order) => (
                    <div
                      key={order.id}
                      className="bg-obsidian-900 border border-white/10 p-6 space-y-4"
                    >
                      <div className="flex flex-col sm:flex-row justify-between sm:items-center border-b border-white/10 pb-4 gap-2">
                        <div>
                          <span className="font-mono text-xs text-metallic-dark">
                            ORDER REGISTRATION:
                          </span>
                          <h3 className="font-display font-bold text-lg text-white">
                            {order.orderNumber}
                          </h3>
                          <span className="text-[11px] font-mono text-metallic">
                            {new Date(order.createdAt).toLocaleDateString('en-IN', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric'
                            })}
                          </span>
                        </div>

                        <div className="flex items-center space-x-3">
                          <span className="px-3 py-1 bg-emerald-950/60 border border-emerald-400/40 text-emerald-300 font-mono text-xs font-semibold uppercase">
                            {order.orderStatus}
                          </span>
                          <Link
                            href={`/track-order?id=${order.orderNumber}`}
                            className="px-4 py-1.5 bg-white text-obsidian font-mono text-xs font-bold uppercase hover:bg-metallic-light"
                          >
                            Live Tracking
                          </Link>
                        </div>
                      </div>

                      {/* Items */}
                      <div className="space-y-3">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="flex justify-between items-center text-xs font-mono">
                            <div className="flex items-center space-x-3">
                              <img src={item.image} alt={item.name} className="w-10 h-12 object-cover border border-white/10" />
                              <div>
                                <span className="text-white block font-semibold">{item.name}</span>
                                <span className="text-metallic-dark text-[10px]">
                                  Size: {item.size} • Color: {item.color} • Qty: {item.quantity}
                                </span>
                              </div>
                            </div>
                            <span className="text-white font-bold">
                              ₹{item.totalPrice.toLocaleString('en-IN')}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Footer Info */}
                      <div className="pt-3 border-t border-white/10 flex flex-col sm:flex-row justify-between text-xs font-mono text-metallic-light gap-2">
                        <div>
                          <span>Destination: {order.shippingAddress.city}, PIN {order.shippingAddress.pincode}</span>
                        </div>
                        <div>
                          <strong className="text-white">Amount Due on Delivery: ₹{order.totalAmount.toLocaleString('en-IN')}</strong> (COD)
                        </div>
                      </div>

                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: ADDRESSES */}
          {activeTab === 'addresses' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-white/10 pb-3">
                <h2 className="font-display font-bold text-lg uppercase tracking-wider text-white">
                  Saved Delivery Addresses
                </h2>
                <button
                  onClick={() => setIsAddingAddress(!isAddingAddress)}
                  className="px-3 py-1.5 bg-white text-obsidian font-mono text-xs font-bold uppercase flex items-center space-x-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add New Address</span>
                </button>
              </div>

              {isAddingAddress && (
                <form onSubmit={handleSaveNewAddress} className="p-6 bg-obsidian-900 border border-white/20 space-y-4 font-mono text-xs">
                  <h4 className="text-white font-bold uppercase">Add Shipping Address</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="House / Flat / Building *"
                      required
                      value={newAddress.houseNumber}
                      onChange={(e) => setNewAddress({ ...newAddress, houseNumber: e.target.value })}
                      className="bg-obsidian-950 border border-white/20 p-2.5 text-white"
                    />
                    <input
                      type="text"
                      placeholder="Street / Area / Landmark *"
                      required
                      value={newAddress.street}
                      onChange={(e) => setNewAddress({ ...newAddress, street: e.target.value })}
                      className="bg-obsidian-950 border border-white/20 p-2.5 text-white"
                    />
                    <input
                      type="text"
                      placeholder="City *"
                      required
                      value={newAddress.city}
                      onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                      className="bg-obsidian-950 border border-white/20 p-2.5 text-white"
                    />
                    <input
                      type="text"
                      placeholder="State *"
                      required
                      value={newAddress.state}
                      onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })}
                      className="bg-obsidian-950 border border-white/20 p-2.5 text-white"
                    />
                    <input
                      type="text"
                      maxLength={6}
                      placeholder="6-Digit Indian PIN Code *"
                      required
                      value={newAddress.pincode}
                      onChange={(e) => setNewAddress({ ...newAddress, pincode: e.target.value })}
                      className="bg-obsidian-950 border border-white/20 p-2.5 text-white"
                    />
                  </div>
                  <div className="flex gap-2">
                    <button type="submit" className="px-5 py-2 bg-white text-obsidian font-bold uppercase">
                      Save Address
                    </button>
                    <button type="button" onClick={() => setIsAddingAddress(false)} className="px-4 py-2 border border-white/20 text-metallic">
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {savedAddresses.map((addr, idx) => (
                  <div key={idx} className="p-5 bg-obsidian-900 border border-white/10 space-y-2 font-mono text-xs">
                    <div className="flex justify-between text-white font-bold">
                      <span>{addr.fullName}</span>
                      {addr.isDefault && (
                        <span className="text-[10px] text-emerald-400 border border-emerald-400/30 px-1.5 py-0.5">
                          DEFAULT
                        </span>
                      )}
                    </div>
                    <p className="text-metallic-light">{addr.houseNumber}, {addr.street}</p>
                    <p className="text-metallic-light">{addr.city}, {addr.state} – {addr.pincode}</p>
                    <p className="text-metallic-dark">Mobile: +91 {addr.mobile}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: PROFILE */}
          {activeTab === 'profile' && (
            <div className="space-y-6">
              <h2 className="font-display font-bold text-lg uppercase tracking-wider text-white border-b border-white/10 pb-3">
                Client Profile Information
              </h2>

              <div className="p-6 bg-obsidian-900 border border-white/10 max-w-lg space-y-4 font-mono text-xs">
                <div>
                  <label className="text-metallic-dark block uppercase text-[10px]">Client Name</label>
                  <p className="text-white text-sm font-semibold">{user.fullName}</p>
                </div>
                <div>
                  <label className="text-metallic-dark block uppercase text-[10px]">Email Dossier</label>
                  <p className="text-white text-sm">{user.email}</p>
                </div>
                <div>
                  <label className="text-metallic-dark block uppercase text-[10px]">Mobile Contact</label>
                  <p className="text-white text-sm">+91 {user.mobile || '9876543210'}</p>
                </div>
                <div>
                  <label className="text-metallic-dark block uppercase text-[10px]">Atelier Privilege Tier</label>
                  <p className="text-emerald-400 text-sm font-bold">{user.role.toUpperCase()} COLLECTOR</p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: RETURNS */}
          {activeTab === 'returns' && (
            <div className="space-y-6">
              <h2 className="font-display font-bold text-lg uppercase tracking-wider text-white border-b border-white/10 pb-3">
                14-Day Return & Size Exchange Protocol
              </h2>

              <div className="p-6 bg-obsidian-900 border border-white/10 space-y-4 font-mono text-xs text-metallic-light">
                <p>
                  At KROMA, we stand behind our architectural silhouettes with a seamless 14-day return and doorstep size exchange privilege across all Indian PIN codes.
                </p>
                <div className="space-y-2 pt-2 border-t border-white/10">
                  <h4 className="text-white font-bold uppercase">To Request a Return / Exchange:</h4>
                  <p>1. Ensure garments are unworn with original laser-etched serial tags and protective casing intact.</p>
                  <p>2. Email our desk at <strong className="text-white">returns@kroma.in</strong> with your Order ID.</p>
                  <p>3. A reverse courier pickup will be scheduled at your address within 24–48 hours.</p>
                </div>
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
