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
        <h2 className="font-display font-bold text-2xl text-gray-900">
          Sign In Required
        </h2>
        <p className="text-sm text-gray-600 leading-relaxed">
          Please sign in to view your orders, live Cash on Delivery status, and saved addresses.
        </p>
        <div className="flex gap-3 pt-2">
          <Link
            href="/account/login"
            className="px-6 py-2.5 bg-black text-white text-xs font-mono font-bold uppercase rounded-md hover:bg-gray-800 transition-colors"
          >
            Sign In
          </Link>
          <Link
            href="/account/register"
            className="px-6 py-2.5 border border-gray-300 text-gray-800 text-xs font-mono font-bold uppercase rounded-md hover:bg-gray-100 transition-colors"
          >
            Create Account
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
      alert('Please fill out all address fields.');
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
      <div className="pb-8 border-b border-gray-200 flex flex-col sm:flex-row justify-between sm:items-end gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-medium rounded-full mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            Verified Account
          </span>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-gray-900">
            Welcome, {user.fullName}
          </h1>
          <p className="text-xs text-gray-500 mt-1 font-mono">
            {user.email} • {user.mobile ? `+91 ${user.mobile}` : 'Mobile verified for COD'}
          </p>
        </div>

        <div className="flex items-center space-x-3">
          {user.role === 'admin' && (
            <Link
              href="/admin"
              className="px-4 py-2 bg-emerald-600 text-white text-xs font-mono font-bold uppercase tracking-wider hover:bg-emerald-700 transition-colors rounded-md shadow-sm"
            >
              Admin Dashboard →
            </Link>
          )}
          <button
            onClick={() => {
              logout();
              router.push('/');
            }}
            className="px-4 py-2 border border-gray-300 text-gray-700 hover:text-black hover:border-black text-xs font-mono uppercase flex items-center space-x-1.5 transition-colors rounded-md"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8">
        
        {/* Navigation Sidebar */}
        <div className="lg:col-span-3 space-y-1.5">
          <button
            onClick={() => setActiveTab('orders')}
            className={`w-full text-left p-3.5 flex items-center space-x-3 rounded-md text-xs font-medium transition-colors ${
              activeTab === 'orders'
                ? 'bg-black text-white'
                : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>My Orders ({userOrders.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('addresses')}
            className={`w-full text-left p-3.5 flex items-center space-x-3 rounded-md text-xs font-medium transition-colors ${
              activeTab === 'addresses'
                ? 'bg-black text-white'
                : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
            }`}
          >
            <MapPin className="w-4 h-4" />
            <span>Saved Addresses ({savedAddresses.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('profile')}
            className={`w-full text-left p-3.5 flex items-center space-x-3 rounded-md text-xs font-medium transition-colors ${
              activeTab === 'profile'
                ? 'bg-black text-white'
                : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
            }`}
          >
            <User className="w-4 h-4" />
            <span>Profile Details</span>
          </button>

          <button
            onClick={() => setActiveTab('returns')}
            className={`w-full text-left p-3.5 flex items-center space-x-3 rounded-md text-xs font-medium transition-colors ${
              activeTab === 'returns'
                ? 'bg-black text-white'
                : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
            }`}
          >
            <RotateCcw className="w-4 h-4" />
            <span>Returns & Exchanges</span>
          </button>

          <Link
            href="/wishlist"
            className="w-full text-left p-3.5 flex items-center space-x-3 rounded-md text-xs font-medium bg-gray-50 text-gray-700 hover:bg-gray-100 transition-colors block"
          >
            <Heart className="w-4 h-4" />
            <span>Saved Wishlist ({wishlist.length})</span>
          </Link>
        </div>

        {/* Tab Content Display */}
        <div className="lg:col-span-9">
          
          {/* TAB 1: ORDERS */}
          {activeTab === 'orders' && (
            <div className="space-y-6">
              <h2 className="font-display font-bold text-lg text-gray-900 border-b border-gray-200 pb-3">
                Order History & Live Delivery Status
              </h2>

              {userOrders.length === 0 ? (
                <div className="p-12 text-center bg-gray-50 border border-gray-200 rounded-lg space-y-3">
                  <Package className="w-8 h-8 text-gray-400 mx-auto" />
                  <p className="text-sm text-gray-600">You haven&apos;t placed any orders yet.</p>
                  <Link
                    href="/collections/men"
                    className="inline-block mt-2 px-6 py-2.5 bg-black text-white text-xs font-mono font-bold uppercase rounded-md hover:bg-gray-800 transition-colors"
                  >
                    Start Shopping
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {userOrders.map((order) => (
                    <div
                      key={order.id}
                      className="bg-white border border-gray-200 rounded-lg p-6 space-y-4 shadow-sm"
                    >
                      <div className="flex flex-col sm:flex-row justify-between sm:items-center border-b border-gray-100 pb-4 gap-2">
                        <div>
                          <span className="text-xs text-gray-500 font-mono">
                            Order Reference:
                          </span>
                          <h3 className="font-display font-bold text-lg text-gray-900">
                            {order.orderNumber}
                          </h3>
                          <span className="text-xs text-gray-500">
                            Placed on {new Date(order.createdAt).toLocaleDateString('en-IN', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric'
                            })}
                          </span>
                        </div>

                        <div className="flex items-center space-x-3">
                          <span className="px-3 py-1 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold uppercase rounded-full">
                            {order.orderStatus}
                          </span>
                          <Link
                            href={`/track-order?id=${order.orderNumber}`}
                            className="px-4 py-1.5 bg-black text-white text-xs font-mono font-bold uppercase hover:bg-gray-800 rounded-md transition-colors"
                          >
                            Track Parcel
                          </Link>
                        </div>
                      </div>

                      {/* Items */}
                      <div className="space-y-3">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="flex justify-between items-center text-xs">
                            <div className="flex items-center space-x-3">
                              <img src={item.image} alt={item.name} className="w-12 h-14 object-cover rounded border border-gray-200" />
                              <div>
                                <span className="text-gray-900 block font-semibold">{item.name}</span>
                                <span className="text-gray-500 text-[11px]">
                                  Size: {item.size} • Color: {item.color} • Qty: {item.quantity}
                                </span>
                              </div>
                            </div>
                            <span className="text-gray-900 font-bold">
                              ₹{item.totalPrice.toLocaleString('en-IN')}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Footer Info */}
                      <div className="pt-3 border-t border-gray-100 flex flex-col sm:flex-row justify-between text-xs text-gray-600 gap-2">
                        <div>
                          <span>Shipping To: {order.shippingAddress.city}, PIN {order.shippingAddress.pincode}</span>
                        </div>
                        <div>
                          <span className="font-bold text-gray-900">Total Due on Delivery: ₹{order.totalAmount.toLocaleString('en-IN')}</span> (Cash on Delivery)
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
              <div className="flex justify-between items-center border-b border-gray-200 pb-3">
                <h2 className="font-display font-bold text-lg text-gray-900">
                  Saved Delivery Addresses
                </h2>
                <button
                  onClick={() => setIsAddingAddress(!isAddingAddress)}
                  className="px-3.5 py-1.5 bg-black text-white text-xs font-mono font-bold uppercase rounded-md hover:bg-gray-800 transition-colors flex items-center space-x-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add New Address</span>
                </button>
              </div>

              {isAddingAddress && (
                <form onSubmit={handleSaveNewAddress} className="p-6 bg-gray-50 border border-gray-200 rounded-lg space-y-4 text-xs">
                  <h4 className="text-gray-900 font-bold uppercase text-xs">Enter Delivery Address</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="House / Flat / Building *"
                      required
                      value={newAddress.houseNumber}
                      onChange={(e) => setNewAddress({ ...newAddress, houseNumber: e.target.value })}
                      className="bg-white border border-gray-300 rounded-md p-2.5 text-gray-900 text-xs focus:outline-none focus:ring-1 focus:ring-black"
                    />
                    <input
                      type="text"
                      placeholder="Street / Area / Landmark *"
                      required
                      value={newAddress.street}
                      onChange={(e) => setNewAddress({ ...newAddress, street: e.target.value })}
                      className="bg-white border border-gray-300 rounded-md p-2.5 text-gray-900 text-xs focus:outline-none focus:ring-1 focus:ring-black"
                    />
                    <input
                      type="text"
                      placeholder="City *"
                      required
                      value={newAddress.city}
                      onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                      className="bg-white border border-gray-300 rounded-md p-2.5 text-gray-900 text-xs focus:outline-none focus:ring-1 focus:ring-black"
                    />
                    <input
                      type="text"
                      placeholder="State *"
                      required
                      value={newAddress.state}
                      onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })}
                      className="bg-white border border-gray-300 rounded-md p-2.5 text-gray-900 text-xs focus:outline-none focus:ring-1 focus:ring-black"
                    />
                    <input
                      type="text"
                      maxLength={6}
                      placeholder="6-Digit Indian PIN Code *"
                      required
                      value={newAddress.pincode}
                      onChange={(e) => setNewAddress({ ...newAddress, pincode: e.target.value })}
                      className="bg-white border border-gray-300 rounded-md p-2.5 text-gray-900 text-xs focus:outline-none focus:ring-1 focus:ring-black"
                    />
                  </div>
                  <div className="flex gap-2 pt-1">
                    <button type="submit" className="px-5 py-2 bg-black text-white rounded-md font-mono text-xs font-bold uppercase hover:bg-gray-800 transition-colors">
                      Save Address
                    </button>
                    <button type="button" onClick={() => setIsAddingAddress(false)} className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 text-xs hover:bg-gray-100 transition-colors">
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {savedAddresses.map((addr, idx) => (
                  <div key={idx} className="p-5 bg-white border border-gray-200 rounded-lg space-y-1.5 text-xs shadow-sm">
                    <div className="flex justify-between items-center text-gray-900 font-bold">
                      <span>{addr.fullName}</span>
                      {addr.isDefault && (
                        <span className="text-[10px] text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                          DEFAULT
                        </span>
                      )}
                    </div>
                    <p className="text-gray-600">{addr.houseNumber}, {addr.street}</p>
                    <p className="text-gray-600">{addr.city}, {addr.state} – {addr.pincode}</p>
                    <p className="text-gray-500 pt-1">Mobile: +91 {addr.mobile}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: PROFILE */}
          {activeTab === 'profile' && (
            <div className="space-y-6">
              <h2 className="font-display font-bold text-lg text-gray-900 border-b border-gray-200 pb-3">
                Profile Details
              </h2>

              <div className="p-6 bg-white border border-gray-200 rounded-lg max-w-lg space-y-4 text-xs shadow-sm">
                <div>
                  <label className="text-gray-500 block uppercase text-[10px] font-semibold">Full Name</label>
                  <p className="text-gray-900 text-sm font-semibold">{user.fullName}</p>
                </div>
                <div>
                  <label className="text-gray-500 block uppercase text-[10px] font-semibold">Email Address</label>
                  <p className="text-gray-900 text-sm">{user.email}</p>
                </div>
                <div>
                  <label className="text-gray-500 block uppercase text-[10px] font-semibold">Registered Phone</label>
                  <p className="text-gray-900 text-sm">+91 {user.mobile || '9876543210'}</p>
                </div>
                <div>
                  <label className="text-gray-500 block uppercase text-[10px] font-semibold">Account Role</label>
                  <p className="text-emerald-700 text-sm font-bold uppercase">{user.role}</p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: RETURNS */}
          {activeTab === 'returns' && (
            <div className="space-y-6">
              <h2 className="font-display font-bold text-lg text-gray-900 border-b border-gray-200 pb-3">
                14-Day Returns & Size Exchanges
              </h2>

              <div className="p-6 bg-white border border-gray-200 rounded-lg space-y-4 text-xs text-gray-600 shadow-sm leading-relaxed">
                <p>
                  We offer a hassle-free 14-day return and size exchange service across India. If a garment doesn&apos;t fit the way you like, we will arrange a reverse pickup right from your doorstep.
                </p>
                <div className="space-y-2 pt-2 border-t border-gray-100">
                  <h4 className="text-gray-900 font-bold uppercase text-xs">How to Request a Return or Exchange:</h4>
                  <p>1. Make sure items are unworn and unwashed with original brand tags intact.</p>
                  <p>2. Send an email to <strong className="text-gray-900">returns@kroma.in</strong> or WhatsApp us with your Order ID.</p>
                  <p>3. Our courier agent will arrive to collect the package within 24 to 48 hours.</p>
                </div>
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
