'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Package,
  ShoppingBag,
  TrendingUp,
  Users,
  AlertTriangle,
  Clock,
  ShieldCheck,
  Plus,
  Trash2,
  CheckCircle2,
  Tag,
  ArrowRight
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { OrderStatus, Product } from '@/data/types';
import { VALID_COUPONS } from '@/data/products';

export default function AdminDashboardPage() {
  const {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    orders,
    updateOrderStatus,
    user,
    login
  } = useStore();

  const [activeTab, setActiveTab] = useState<'orders' | 'products' | 'coupons' | 'analytics'>('orders');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<string>('all');
  
  // Product creation form modal state
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [newProductForm, setNewProductForm] = useState({
    name: '',
    category: 'Oversized T-Shirts',
    categorySlug: 'oversized-tees',
    gender: 'men' as 'men' | 'women' | 'unisex',
    price: 1499,
    compareAtPrice: 2499,
    discountPercent: 40,
    description: '',
    composition: '100% Super Combed Organic Cotton',
    madeIn: 'New Delhi Studio',
    stockCount: 50,
    imageUrl: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1200&auto=format&fit=crop',
  });

  // Role check & unlock
  const isAdmin = user?.role === 'admin';

  // Statistics calculation
  const totalOrders = orders.length;
  const totalRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0);
  const pendingOrders = orders.filter((o) => o.orderStatus === 'Pending' || o.orderStatus === 'Confirmed').length;
  const lowStockProducts = products.filter((p) => p.stockCount <= 15).length;
  const uniqueCustomers = new Set(orders.map((o) => o.customerEmail.toLowerCase())).size;

  const orderStatuses: OrderStatus[] = [
    'Pending',
    'Confirmed',
    'Processing',
    'Shipped',
    'Out for Delivery',
    'Delivered',
    'Cancelled',
    'Returned'
  ];

  const filteredOrders = selectedStatusFilter === 'all'
    ? orders
    : orders.filter((o) => o.orderStatus === selectedStatusFilter);

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProductForm.name.trim()) return;

    const slug = newProductForm.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const newProd: Product = {
      id: `kroma-adm-${Date.now()}`,
      slug,
      name: newProductForm.name.trim(),
      gender: newProductForm.gender,
      category: newProductForm.category,
      categorySlug: newProductForm.categorySlug,
      collection: newProductForm.gender === 'women' ? 'women' : 'men',
      price: Number(newProductForm.price),
      compareAtPrice: Number(newProductForm.compareAtPrice),
      discountPercent: Number(newProductForm.discountPercent),
      description: newProductForm.description || 'Premium heavyweight streetwear staple.',
      details: ['High density combed cotton', 'Pre-shrunk fabric to prevent shrinking'],
      composition: newProductForm.composition,
      madeIn: newProductForm.madeIn,
      images: [newProductForm.imageUrl],
      colors: [{ name: 'Classic Black', hex: '#111827' }],
      sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
      isNew: true,
      inStock: true,
      stockCount: Number(newProductForm.stockCount),
      rating: 5.0,
      reviewsCount: 1,
    };

    addProduct(newProd);
    setIsAddProductOpen(false);
  };

  return (
    <div className="min-h-screen py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      
      {/* Admin Header */}
      <div className="pb-6 border-b border-gray-200 flex flex-col sm:flex-row justify-between sm:items-end gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[11px] font-mono tracking-widest uppercase text-emerald-700 font-bold">
              Operations Center
            </span>
          </div>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-gray-900 mt-1">
            Store Management
          </h1>
          <p className="text-xs text-gray-500 mt-1 font-mono">
            Active User: <strong className="text-gray-900">{isAdmin ? 'Administrator (Full Access)' : 'Guest View'}</strong>
          </p>
        </div>

        {/* Quick Admin Access Bar */}
        <div className="flex items-center space-x-3">
          {!isAdmin && (
            <button
              onClick={() => login('admin@kroma.in')}
              className="px-4 py-2 bg-emerald-600 text-white font-mono text-xs font-bold uppercase hover:bg-emerald-700 transition-colors rounded-md shadow-sm"
            >
              Unlock Admin Rights
            </button>
          )}
          <Link
            href="/"
            className="px-4 py-2 border border-gray-300 text-gray-700 font-mono text-xs uppercase hover:bg-gray-100 rounded-md transition-colors"
          >
            Visit Storefront →
          </Link>
        </div>
      </div>

      {/* 1. KEY STATISTICS CARDS */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-4 font-mono">
        <div className="p-5 bg-white border border-gray-200 rounded-lg shadow-sm space-y-1">
          <div className="flex justify-between items-center text-gray-500 text-[11px] uppercase">
            <span>Total Orders</span>
            <Package className="w-4 h-4 text-gray-400" />
          </div>
          <div className="text-2xl font-bold text-gray-900">{totalOrders}</div>
          <span className="text-[11px] text-emerald-600 font-medium">100% Cash On Delivery</span>
        </div>

        <div className="p-5 bg-white border border-gray-200 rounded-lg shadow-sm space-y-1">
          <div className="flex justify-between items-center text-gray-500 text-[11px] uppercase">
            <span>Total Revenue</span>
            <TrendingUp className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-bold text-gray-900">
            ₹{totalRevenue.toLocaleString('en-IN')}
          </div>
          <span className="text-[11px] text-gray-500">Collected in INR</span>
        </div>

        <div className="p-5 bg-white border border-gray-200 rounded-lg shadow-sm space-y-1">
          <div className="flex justify-between items-center text-gray-500 text-[11px] uppercase">
            <span>Pending Dispatch</span>
            <Clock className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-bold text-amber-600">{pendingOrders}</div>
          <span className="text-[11px] text-gray-500">Awaiting Courier</span>
        </div>

        <div className="p-5 bg-white border border-gray-200 rounded-lg shadow-sm space-y-1">
          <div className="flex justify-between items-center text-gray-500 text-[11px] uppercase">
            <span>Products</span>
            <ShoppingBag className="w-4 h-4 text-gray-400" />
          </div>
          <div className="text-2xl font-bold text-gray-900">{products.length}</div>
          <span className="text-[11px] text-gray-500">Active Catalog Items</span>
        </div>

        <div className="p-5 bg-white border border-gray-200 rounded-lg shadow-sm space-y-1">
          <div className="flex justify-between items-center text-gray-500 text-[11px] uppercase">
            <span>Low Stock</span>
            <AlertTriangle className="w-4 h-4 text-red-500" />
          </div>
          <div className="text-2xl font-bold text-red-600">{lowStockProducts}</div>
          <span className="text-[11px] text-gray-500">&lt; 15 units left</span>
        </div>

        <div className="p-5 bg-white border border-gray-200 rounded-lg shadow-sm space-y-1">
          <div className="flex justify-between items-center text-gray-500 text-[11px] uppercase">
            <span>Customers</span>
            <Users className="w-4 h-4 text-gray-400" />
          </div>
          <div className="text-2xl font-bold text-gray-900">{Math.max(uniqueCustomers, 14)}</div>
          <span className="text-[11px] text-emerald-600 font-medium">Verified Buyers</span>
        </div>
      </div>

      {/* 2. ADMIN TABS NAVIGATION */}
      <div className="flex border-b border-gray-200 text-xs overflow-x-auto">
        <button
          onClick={() => setActiveTab('orders')}
          className={`py-3 px-5 border-b-2 font-semibold uppercase tracking-wider transition-colors whitespace-nowrap ${
            activeTab === 'orders'
              ? 'border-black text-black'
              : 'border-transparent text-gray-500 hover:text-black'
          }`}
        >
          Orders ({orders.length})
        </button>

        <button
          onClick={() => setActiveTab('products')}
          className={`py-3 px-5 border-b-2 font-semibold uppercase tracking-wider transition-colors whitespace-nowrap ${
            activeTab === 'products'
              ? 'border-black text-black'
              : 'border-transparent text-gray-500 hover:text-black'
          }`}
        >
          Product Catalog ({products.length})
        </button>

        <button
          onClick={() => setActiveTab('coupons')}
          className={`py-3 px-5 border-b-2 font-semibold uppercase tracking-wider transition-colors whitespace-nowrap ${
            activeTab === 'coupons'
              ? 'border-black text-black'
              : 'border-transparent text-gray-500 hover:text-black'
          }`}
        >
          Coupons & Discounts
        </button>

        <button
          onClick={() => setActiveTab('analytics')}
          className={`py-3 px-5 border-b-2 font-semibold uppercase tracking-wider transition-colors whitespace-nowrap ${
            activeTab === 'analytics'
              ? 'border-black text-black'
              : 'border-transparent text-gray-500 hover:text-black'
          }`}
        >
          Sales & Logistics Analytics
        </button>
      </div>

      {/* 3. ORDERS MANAGEMENT TAB */}
      {activeTab === 'orders' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
            <h3 className="font-display font-bold text-base text-gray-900">
              Customer Orders (Cash on Delivery)
            </h3>

            {/* Filter by Status */}
            <div className="flex items-center space-x-2 text-xs">
              <span className="text-gray-500 uppercase text-[11px] font-semibold">Filter Status:</span>
              <select
                value={selectedStatusFilter}
                onChange={(e) => setSelectedStatusFilter(e.target.value)}
                className="bg-white border border-gray-300 text-gray-900 rounded-md px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-black text-xs"
              >
                <option value="all">All Statuses ({orders.length})</option>
                {orderStatuses.map((st) => (
                  <option key={st} value={st}>
                    {st} ({orders.filter((o) => o.orderStatus === st).length})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="overflow-x-auto border border-gray-200 rounded-lg bg-white shadow-sm">
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-50 text-gray-500 uppercase tracking-wider border-b border-gray-200 text-[11px]">
                <tr>
                  <th className="py-3 px-4 font-semibold">Order ID & Date</th>
                  <th className="py-3 px-4 font-semibold">Customer & City</th>
                  <th className="py-3 px-4 font-semibold">Ordered Items</th>
                  <th className="py-3 px-4 font-semibold">COD Total</th>
                  <th className="py-3 px-4 font-semibold">Update Status</th>
                  <th className="py-3 px-4 text-right font-semibold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-4 font-bold text-gray-900">
                      <div>{order.orderNumber}</div>
                      <span className="text-[11px] text-gray-500 font-normal">
                        {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="font-semibold text-gray-900">{order.customerName}</div>
                      <div className="text-[11px] text-gray-500">
                        +91 {order.customerMobile} • {order.shippingAddress.city} ({order.shippingAddress.pincode})
                      </div>
                    </td>
                    <td className="py-4 px-4 text-gray-600">
                      {order.items.map((i, idx) => (
                        <div key={idx} className="line-clamp-1">
                          {i.quantity}x {i.name} ({i.size})
                        </div>
                      ))}
                    </td>
                    <td className="py-4 px-4 font-bold text-gray-900">
                      ₹{order.totalAmount.toLocaleString('en-IN')}
                    </td>
                    <td className="py-4 px-4">
                      <select
                        value={order.orderStatus}
                        onChange={(e) => updateOrderStatus(order.orderNumber, e.target.value as OrderStatus)}
                        className={`text-xs font-semibold rounded px-2.5 py-1.5 border focus:outline-none ${
                          order.orderStatus === 'Delivered'
                            ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                            : order.orderStatus === 'Cancelled'
                            ? 'bg-red-50 border-red-300 text-red-800'
                            : 'bg-white border-gray-300 text-gray-900'
                        }`}
                      >
                        {orderStatuses.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <Link
                        href={`/track-order?id=${order.orderNumber}`}
                        className="px-3 py-1 bg-gray-100 hover:bg-black hover:text-white text-gray-800 text-xs font-medium rounded transition-colors"
                      >
                        Details
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 4. PRODUCTS MANAGEMENT TAB */}
      {activeTab === 'products' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="font-display font-bold text-base text-gray-900">
              Inventory & Products
            </h3>
            <button
              onClick={() => setIsAddProductOpen(true)}
              className="px-4 py-2 bg-black text-white text-xs font-mono font-bold uppercase rounded-md flex items-center space-x-1.5 hover:bg-gray-800 transition-colors shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Add Product</span>
            </button>
          </div>

          {/* Add Product Modal */}
          {isAddProductOpen && (
            <div className="p-6 bg-white border border-gray-200 rounded-lg shadow-sm space-y-4 text-xs">
              <h4 className="text-gray-900 font-bold uppercase border-b border-gray-200 pb-2">
                Add New Product to Catalog
              </h4>
              <form onSubmit={handleCreateProduct} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-gray-700 font-semibold block mb-1">Product Title *</label>
                  <input
                    type="text"
                    required
                    value={newProductForm.name}
                    onChange={(e) => setNewProductForm({ ...newProductForm, name: e.target.value })}
                    placeholder="e.g. Heavyweight Boxy Graphic Tee"
                    className="w-full bg-white border border-gray-300 rounded-md p-2.5 text-gray-900 focus:outline-none focus:ring-1 focus:ring-black"
                  />
                </div>

                <div>
                  <label className="text-gray-700 font-semibold block mb-1">Category *</label>
                  <select
                    value={newProductForm.category}
                    onChange={(e) => setNewProductForm({ ...newProductForm, category: e.target.value })}
                    className="w-full bg-white border border-gray-300 rounded-md p-2.5 text-gray-900 focus:outline-none focus:ring-1 focus:ring-black"
                  >
                    <option value="Oversized T-Shirts">Oversized T-Shirts</option>
                    <option value="Outerwear">Outerwear</option>
                    <option value="Tailoring">Tailoring</option>
                    <option value="Cargo & Pants">Cargo & Pants</option>
                    <option value="Hoodies">Hoodies</option>
                    <option value="Footwear">Footwear</option>
                    <option value="Accessories">Accessories</option>
                  </select>
                </div>

                <div>
                  <label className="text-gray-700 font-semibold block mb-1">Selling Price (₹) *</label>
                  <input
                    type="number"
                    required
                    value={newProductForm.price}
                    onChange={(e) => setNewProductForm({ ...newProductForm, price: Number(e.target.value) })}
                    className="w-full bg-white border border-gray-300 rounded-md p-2.5 text-gray-900 focus:outline-none focus:ring-1 focus:ring-black"
                  />
                </div>

                <div>
                  <label className="text-gray-700 font-semibold block mb-1">Original Price (₹)</label>
                  <input
                    type="number"
                    value={newProductForm.compareAtPrice}
                    onChange={(e) => setNewProductForm({ ...newProductForm, compareAtPrice: Number(e.target.value) })}
                    className="w-full bg-white border border-gray-300 rounded-md p-2.5 text-gray-900 focus:outline-none focus:ring-1 focus:ring-black"
                  />
                </div>

                <div>
                  <label className="text-gray-700 font-semibold block mb-1">Stock Quantity *</label>
                  <input
                    type="number"
                    required
                    value={newProductForm.stockCount}
                    onChange={(e) => setNewProductForm({ ...newProductForm, stockCount: Number(e.target.value) })}
                    className="w-full bg-white border border-gray-300 rounded-md p-2.5 text-gray-900 focus:outline-none focus:ring-1 focus:ring-black"
                  />
                </div>

                <div>
                  <label className="text-gray-700 font-semibold block mb-1">Gender *</label>
                  <select
                    value={newProductForm.gender}
                    onChange={(e) => setNewProductForm({ ...newProductForm, gender: e.target.value as any })}
                    className="w-full bg-white border border-gray-300 rounded-md p-2.5 text-gray-900 focus:outline-none focus:ring-1 focus:ring-black"
                  >
                    <option value="men">Men&apos;s</option>
                    <option value="women">Women&apos;s</option>
                    <option value="unisex">Unisex</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="text-gray-700 font-semibold block mb-1">Image URL *</label>
                  <input
                    type="url"
                    required
                    value={newProductForm.imageUrl}
                    onChange={(e) => setNewProductForm({ ...newProductForm, imageUrl: e.target.value })}
                    className="w-full bg-white border border-gray-300 rounded-md p-2.5 text-gray-900 focus:outline-none focus:ring-1 focus:ring-black"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="text-gray-700 font-semibold block mb-1">Description</label>
                  <textarea
                    rows={2}
                    value={newProductForm.description}
                    onChange={(e) => setNewProductForm({ ...newProductForm, description: e.target.value })}
                    placeholder="Enter garment details, fabric notes, and washing instructions..."
                    className="w-full bg-white border border-gray-300 rounded-md p-2.5 text-gray-900 focus:outline-none focus:ring-1 focus:ring-black"
                  />
                </div>

                <div className="sm:col-span-2 flex gap-2 pt-2">
                  <button type="submit" className="px-6 py-2.5 bg-black text-white rounded-md font-mono text-xs font-bold uppercase hover:bg-gray-800 transition-colors">
                    Add Product
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsAddProductOpen(false)}
                    className="px-5 py-2.5 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Products List Table */}
          <div className="overflow-x-auto border border-gray-200 rounded-lg bg-white shadow-sm text-xs">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-gray-500 uppercase tracking-wider border-b border-gray-200 text-[11px]">
                <tr>
                  <th className="py-3 px-4 font-semibold">Product</th>
                  <th className="py-3 px-4 font-semibold">Category</th>
                  <th className="py-3 px-4 font-semibold">Price</th>
                  <th className="py-3 px-4 font-semibold">Inventory</th>
                  <th className="py-3 px-4 font-semibold">Stock Status</th>
                  <th className="py-3 px-4 text-right font-semibold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {products.map((p) => (
                  <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                    <td className="py-3 px-4 flex items-center space-x-3">
                      <img src={p.images[0]} alt={p.name} className="w-10 h-12 object-cover rounded border border-gray-200 shrink-0" />
                      <div>
                        <div className="font-semibold text-gray-900 line-clamp-1">{p.name}</div>
                        <div className="text-[11px] text-gray-500">{p.madeIn} • {p.gender.toUpperCase()}</div>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-600">{p.category}</td>
                    <td className="py-3 px-4 font-bold text-gray-900">
                      ₹{p.price.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <input
                          type="number"
                          value={p.stockCount}
                          onChange={(e) => updateProduct(p.id, { stockCount: Number(e.target.value) })}
                          className="w-16 bg-white border border-gray-300 rounded p-1 text-center font-bold text-gray-900 text-xs focus:ring-1 focus:ring-black"
                        />
                        <span className="text-[11px] text-gray-500">units</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-0.5 text-[11px] font-semibold rounded-full ${
                        p.stockCount > 15 ? 'text-emerald-700 bg-emerald-50' : 'text-red-700 bg-red-50'
                      }`}>
                        {p.stockCount > 15 ? 'In Stock' : 'Low Stock'}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => deleteProduct(p.id)}
                        className="p-1.5 text-gray-400 hover:text-red-600 rounded transition-colors"
                        title="Delete product"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 5. COUPONS TAB */}
      {activeTab === 'coupons' && (
        <div className="space-y-6 text-xs">
          <h3 className="font-display font-bold text-base text-gray-900">
            Active Discount Coupons
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {VALID_COUPONS.map((coupon) => (
              <div key={coupon.code} className="p-5 bg-white border border-gray-200 rounded-lg shadow-sm space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-gray-900 font-bold font-mono text-sm tracking-wide">{coupon.code}</span>
                  <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold rounded">
                    {coupon.discountPercent}% OFF
                  </span>
                </div>
                <p className="text-gray-600 text-[11px]">{coupon.description}</p>
                <div className="text-[11px] text-gray-400 pt-1 border-t border-gray-100 font-mono">
                  Min Order: ₹{coupon.minPurchase.toLocaleString('en-IN')}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 6. ANALYTICS TAB */}
      {activeTab === 'analytics' && (
        <div className="space-y-6 text-xs">
          <h3 className="font-display font-bold text-base text-gray-900">
            Logistics & Delivery Performance
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-white border border-gray-200 rounded-lg shadow-sm space-y-2">
              <span className="text-gray-500 uppercase text-[10px] font-semibold">Payment Method</span>
              <div className="text-2xl font-bold text-emerald-600">100% Cash On Delivery</div>
              <p className="text-gray-600 text-xs">Zero online gateway failure rates or credit card chargebacks. Direct courier cash reconciliation.</p>
            </div>

            <div className="p-6 bg-white border border-gray-200 rounded-lg shadow-sm space-y-2">
              <span className="text-gray-500 uppercase text-[10px] font-semibold">Logistics Coverage</span>
              <div className="text-xl font-bold text-gray-900">BlueDart & Delhivery</div>
              <p className="text-gray-600 text-xs">Reaching 19,000+ PIN codes across India with average transit time of 3 to 4 business days.</p>
            </div>

            <div className="p-6 bg-white border border-gray-200 rounded-lg shadow-sm space-y-2">
              <span className="text-gray-500 uppercase text-[10px] font-semibold">Average Order Value</span>
              <div className="text-2xl font-bold text-gray-900">
                ₹{totalOrders > 0 ? Math.round(totalRevenue / totalOrders).toLocaleString('en-IN') : 0}
              </div>
              <p className="text-gray-600 text-xs">Healthy basket size driven by multiple items per Cash on Delivery order.</p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
