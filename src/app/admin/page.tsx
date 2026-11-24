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
  Edit,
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
    madeIn: 'New Delhi Atelier',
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
      description: newProductForm.description || 'Architectural luxury silhouette.',
      details: ['Overbuilt high-density construction', 'Surgical titanium hardware closures'],
      composition: newProductForm.composition,
      madeIn: newProductForm.madeIn,
      images: [newProductForm.imageUrl],
      colors: [{ name: 'Obsidian Black', hex: '#08090B' }],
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
      <div className="pb-6 border-b border-white/10 flex flex-col sm:flex-row justify-between sm:items-end gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[10px] font-mono tracking-widest-xl uppercase text-emerald-400 font-bold">
              KROMA MAISON OPERATIONS & ATELIER CMS
            </span>
          </div>
          <h1 className="font-display font-black text-3xl sm:text-4xl uppercase text-white mt-1">
            ADMIN <span className="text-chrome">DASHBOARD</span>
          </h1>
          <p className="text-xs font-mono text-metallic-dark mt-1">
            Role: <strong className="text-white">{isAdmin ? 'ADMINISTRATOR (FULL ACCESS)' : 'GUEST / CUSTOMER'}</strong>
          </p>
        </div>

        {/* Quick Admin Access Bar */}
        <div className="flex items-center space-x-3">
          {!isAdmin && (
            <button
              onClick={() => login('admin@kroma.in')}
              className="px-4 py-2 bg-emerald-500 text-obsidian font-mono text-xs font-bold uppercase hover:bg-emerald-400 transition-all shadow-lg"
            >
              Unlock Full Admin Rights
            </button>
          )}
          <Link
            href="/"
            className="px-4 py-2 border border-white/20 text-white font-mono text-xs uppercase hover:bg-white/10"
          >
            Storefront →
          </Link>
        </div>
      </div>

      {/* 1. KEY STATISTICS CARDS */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-4 font-mono">
        <div className="p-5 bg-obsidian-900 border border-white/10 space-y-1">
          <div className="flex justify-between items-center text-metallic-dark text-[11px] uppercase">
            <span>Total Orders</span>
            <Package className="w-4 h-4 text-metallic" />
          </div>
          <div className="text-2xl font-bold text-white">{totalOrders}</div>
          <span className="text-[10px] text-emerald-400">100% Cash On Delivery</span>
        </div>

        <div className="p-5 bg-obsidian-900 border border-white/10 space-y-1">
          <div className="flex justify-between items-center text-metallic-dark text-[11px] uppercase">
            <span>Total Revenue</span>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold text-white">
            ₹{totalRevenue.toLocaleString('en-IN')}
          </div>
          <span className="text-[10px] text-metallic-dark">Indian Rupee (INR)</span>
        </div>

        <div className="p-5 bg-obsidian-900 border border-white/10 space-y-1">
          <div className="flex justify-between items-center text-metallic-dark text-[11px] uppercase">
            <span>Pending Orders</span>
            <Clock className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-bold text-amber-400">{pendingOrders}</div>
          <span className="text-[10px] text-metallic-dark">Awaiting Dispatch</span>
        </div>

        <div className="p-5 bg-obsidian-900 border border-white/10 space-y-1">
          <div className="flex justify-between items-center text-metallic-dark text-[11px] uppercase">
            <span>Total Products</span>
            <ShoppingBag className="w-4 h-4 text-metallic" />
          </div>
          <div className="text-2xl font-bold text-white">{products.length}</div>
          <span className="text-[10px] text-metallic-dark">Active Silhouettes</span>
        </div>

        <div className="p-5 bg-obsidian-900 border border-white/10 space-y-1">
          <div className="flex justify-between items-center text-metallic-dark text-[11px] uppercase">
            <span>Low Stock</span>
            <AlertTriangle className="w-4 h-4 text-red-400" />
          </div>
          <div className="text-2xl font-bold text-red-400">{lowStockProducts}</div>
          <span className="text-[10px] text-metallic-dark">&lt; 15 pieces left</span>
        </div>

        <div className="p-5 bg-obsidian-900 border border-white/10 space-y-1">
          <div className="flex justify-between items-center text-metallic-dark text-[11px] uppercase">
            <span>Patrons</span>
            <Users className="w-4 h-4 text-metallic" />
          </div>
          <div className="text-2xl font-bold text-white">{Math.max(uniqueCustomers, 14)}</div>
          <span className="text-[10px] text-emerald-400">Verified Buyers</span>
        </div>
      </div>

      {/* 2. ADMIN TABS NAVIGATION */}
      <div className="flex border-b border-white/10 font-mono text-xs overflow-x-auto">
        <button
          onClick={() => setActiveTab('orders')}
          className={`py-3 px-6 border-b-2 font-bold uppercase tracking-wider transition-colors whitespace-nowrap ${
            activeTab === 'orders'
              ? 'border-white text-white bg-white/5'
              : 'border-transparent text-metallic-dark hover:text-white'
          }`}
        >
          Customer Orders ({orders.length})
        </button>

        <button
          onClick={() => setActiveTab('products')}
          className={`py-3 px-6 border-b-2 font-bold uppercase tracking-wider transition-colors whitespace-nowrap ${
            activeTab === 'products'
              ? 'border-white text-white bg-white/5'
              : 'border-transparent text-metallic-dark hover:text-white'
          }`}
        >
          Catalog & Inventory ({products.length})
        </button>

        <button
          onClick={() => setActiveTab('coupons')}
          className={`py-3 px-6 border-b-2 font-bold uppercase tracking-wider transition-colors whitespace-nowrap ${
            activeTab === 'coupons'
              ? 'border-white text-white bg-white/5'
              : 'border-transparent text-metallic-dark hover:text-white'
          }`}
        >
          Coupons & Discounts
        </button>

        <button
          onClick={() => setActiveTab('analytics')}
          className={`py-3 px-6 border-b-2 font-bold uppercase tracking-wider transition-colors whitespace-nowrap ${
            activeTab === 'analytics'
              ? 'border-white text-white bg-white/5'
              : 'border-transparent text-metallic-dark hover:text-white'
          }`}
        >
          Sales & Logistics Analytics
        </button>
      </div>

      {/* 3. ORDERS MANAGEMENT TAB */}
      {activeTab === 'orders' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
            <h3 className="font-display font-bold uppercase text-base tracking-wider text-white">
              Customer Cash On Delivery Orders
            </h3>

            {/* Filter by Status */}
            <div className="flex items-center space-x-2 font-mono text-xs">
              <span className="text-metallic-dark uppercase text-[11px]">Filter Status:</span>
              <select
                value={selectedStatusFilter}
                onChange={(e) => setSelectedStatusFilter(e.target.value)}
                className="bg-obsidian-900 border border-white/20 text-white px-3 py-1.5 uppercase focus:outline-none"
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

          <div className="overflow-x-auto border border-white/10 bg-obsidian-900">
            <table className="w-full text-left font-mono text-xs">
              <thead className="bg-obsidian-950 text-metallic uppercase tracking-wider border-b border-white/10 text-[11px]">
                <tr>
                  <th className="py-3 px-4">Order ID & Date</th>
                  <th className="py-3 px-4">Customer & City</th>
                  <th className="py-3 px-4">Items Reserved</th>
                  <th className="py-3 px-4">COD Total</th>
                  <th className="py-3 px-4">Update Order Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-luxury-white">
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-white/5 transition-colors">
                    <td className="py-4 px-4 font-bold text-white">
                      <div>{order.orderNumber}</div>
                      <span className="text-[10px] text-metallic-dark font-normal">
                        {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="font-semibold text-white">{order.customerName}</div>
                      <div className="text-[10px] text-metallic-dark">
                        +91 {order.customerMobile} • {order.shippingAddress.city} ({order.shippingAddress.pincode})
                      </div>
                    </td>
                    <td className="py-4 px-4 text-metallic-light">
                      {order.items.map((i, idx) => (
                        <div key={idx} className="line-clamp-1">
                          {i.quantity}x {i.name} ({i.size})
                        </div>
                      ))}
                    </td>
                    <td className="py-4 px-4 font-bold text-white">
                      ₹{order.totalAmount.toLocaleString('en-IN')}
                    </td>
                    <td className="py-4 px-4">
                      <select
                        value={order.orderStatus}
                        onChange={(e) => updateOrderStatus(order.orderNumber, e.target.value as OrderStatus)}
                        className={`text-xs font-mono font-bold uppercase px-2.5 py-1.5 border focus:outline-none ${
                          order.orderStatus === 'Delivered'
                            ? 'bg-emerald-950/80 border-emerald-400 text-emerald-300'
                            : order.orderStatus === 'Cancelled'
                            ? 'bg-red-950/80 border-red-400 text-red-300'
                            : 'bg-obsidian-950 border-white/20 text-white'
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
                        className="px-2.5 py-1 bg-white/10 hover:bg-white hover:text-obsidian text-white text-[11px] uppercase transition-all"
                      >
                        View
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
            <h3 className="font-display font-bold uppercase text-base tracking-wider text-white">
              Atelier Garments & Inventory Stock
            </h3>
            <button
              onClick={() => setIsAddProductOpen(true)}
              className="px-4 py-2 bg-white text-obsidian font-mono text-xs font-bold uppercase flex items-center space-x-1.5 hover:bg-metallic-light transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Product</span>
            </button>
          </div>

          {/* Add Product Modal */}
          {isAddProductOpen && (
            <div className="p-6 bg-obsidian-900 border border-white/20 space-y-4 font-mono text-xs">
              <h4 className="text-white font-bold uppercase border-b border-white/10 pb-2">
                Add New Silhouette to KROMA Catalog
              </h4>
              <form onSubmit={handleCreateProduct} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-metallic-dark uppercase block mb-1">Product Name *</label>
                  <input
                    type="text"
                    required
                    value={newProductForm.name}
                    onChange={(e) => setNewProductForm({ ...newProductForm, name: e.target.value })}
                    placeholder="e.g. Acid-Wash Cybernetic Oversized Tee"
                    className="w-full bg-obsidian-950 border border-white/20 p-2.5 text-white"
                  />
                </div>

                <div>
                  <label className="text-metallic-dark uppercase block mb-1">Category *</label>
                  <select
                    value={newProductForm.category}
                    onChange={(e) => setNewProductForm({ ...newProductForm, category: e.target.value })}
                    className="w-full bg-obsidian-950 border border-white/20 p-2.5 text-white"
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
                  <label className="text-metallic-dark uppercase block mb-1">Selling Price (₹ INR) *</label>
                  <input
                    type="number"
                    required
                    value={newProductForm.price}
                    onChange={(e) => setNewProductForm({ ...newProductForm, price: Number(e.target.value) })}
                    className="w-full bg-obsidian-950 border border-white/20 p-2.5 text-white"
                  />
                </div>

                <div>
                  <label className="text-metallic-dark uppercase block mb-1">Compare At Price (₹ INR)</label>
                  <input
                    type="number"
                    value={newProductForm.compareAtPrice}
                    onChange={(e) => setNewProductForm({ ...newProductForm, compareAtPrice: Number(e.target.value) })}
                    className="w-full bg-obsidian-950 border border-white/20 p-2.5 text-white"
                  />
                </div>

                <div>
                  <label className="text-metallic-dark uppercase block mb-1">Stock Quantity *</label>
                  <input
                    type="number"
                    required
                    value={newProductForm.stockCount}
                    onChange={(e) => setNewProductForm({ ...newProductForm, stockCount: Number(e.target.value) })}
                    className="w-full bg-obsidian-950 border border-white/20 p-2.5 text-white"
                  />
                </div>

                <div>
                  <label className="text-metallic-dark uppercase block mb-1">Gender *</label>
                  <select
                    value={newProductForm.gender}
                    onChange={(e) => setNewProductForm({ ...newProductForm, gender: e.target.value as any })}
                    className="w-full bg-obsidian-950 border border-white/20 p-2.5 text-white"
                  >
                    <option value="men">Men's</option>
                    <option value="women">Women's</option>
                    <option value="unisex">Unisex</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="text-metallic-dark uppercase block mb-1">Image URL *</label>
                  <input
                    type="url"
                    required
                    value={newProductForm.imageUrl}
                    onChange={(e) => setNewProductForm({ ...newProductForm, imageUrl: e.target.value })}
                    className="w-full bg-obsidian-950 border border-white/20 p-2.5 text-white"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="text-metallic-dark uppercase block mb-1">Description</label>
                  <textarea
                    rows={2}
                    value={newProductForm.description}
                    onChange={(e) => setNewProductForm({ ...newProductForm, description: e.target.value })}
                    placeholder="Enter garment details and architectural construction notes..."
                    className="w-full bg-obsidian-950 border border-white/20 p-2.5 text-white"
                  />
                </div>

                <div className="sm:col-span-2 flex gap-2 pt-2">
                  <button type="submit" className="px-6 py-2.5 bg-white text-obsidian font-bold uppercase">
                    Publish Product
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsAddProductOpen(false)}
                    className="px-5 py-2.5 border border-white/20 text-metallic"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Products List Table */}
          <div className="overflow-x-auto border border-white/10 bg-obsidian-900 font-mono text-xs">
            <table className="w-full text-left">
              <thead className="bg-obsidian-950 text-metallic uppercase tracking-wider border-b border-white/10 text-[11px]">
                <tr>
                  <th className="py-3 px-4">Silhouette</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Price</th>
                  <th className="py-3 px-4">Inventory Stock</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Delete</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-luxury-white">
                {products.map((p) => (
                  <tr key={p.id} className="hover:bg-white/5 transition-colors">
                    <td className="py-3 px-4 flex items-center space-x-3">
                      <img src={p.images[0]} alt={p.name} className="w-9 h-12 object-cover border border-white/10 shrink-0" />
                      <div>
                        <div className="font-semibold text-white line-clamp-1">{p.name}</div>
                        <div className="text-[10px] text-metallic-dark">{p.madeIn} • {p.gender.toUpperCase()}</div>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-metallic-light">{p.category}</td>
                    <td className="py-3 px-4 font-bold text-white">
                      ₹{p.price.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <input
                          type="number"
                          value={p.stockCount}
                          onChange={(e) => updateProduct(p.id, { stockCount: Number(e.target.value) })}
                          className="w-16 bg-obsidian-950 border border-white/20 p-1 text-center font-bold text-white text-xs"
                        />
                        <span className="text-[10px] text-metallic-dark">pcs</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-0.5 text-[10px] uppercase font-bold ${
                        p.stockCount > 15 ? 'text-emerald-400 bg-emerald-950/60' : 'text-red-400 bg-red-950/60'
                      }`}>
                        {p.stockCount > 15 ? 'In Stock' : 'Low Stock'}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => deleteProduct(p.id)}
                        className="p-1 text-metallic-dark hover:text-red-400 transition-colors"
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
        <div className="space-y-6 font-mono text-xs">
          <h3 className="font-display font-bold uppercase text-base tracking-wider text-white">
            Active Promotional Discount Codes
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {VALID_COUPONS.map((coupon) => (
              <div key={coupon.code} className="p-5 bg-obsidian-900 border border-white/10 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-white font-bold text-sm tracking-widest">{coupon.code}</span>
                  <span className="px-2 py-0.5 bg-emerald-950/60 text-emerald-400 text-[10px] font-bold">
                    {coupon.discountPercent}% OFF
                  </span>
                </div>
                <p className="text-metallic-light text-[11px]">{coupon.description}</p>
                <div className="text-[10px] text-metallic-dark pt-1 border-t border-white/5">
                  Min Purchase: ₹{coupon.minPurchase.toLocaleString('en-IN')}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 6. ANALYTICS TAB */}
      {activeTab === 'analytics' && (
        <div className="space-y-6 font-mono text-xs">
          <h3 className="font-display font-bold uppercase text-base tracking-wider text-white">
            Sales & Courier Performance Analytics
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-obsidian-900 border border-white/10 space-y-3">
              <span className="text-metallic-dark uppercase text-[10px]">Payment Settlement</span>
              <div className="text-2xl font-bold text-emerald-400">100% COD</div>
              <p className="text-metallic-light text-xs">Zero payment gateway commission fees. Direct cash reconciliation with logistics partners.</p>
            </div>

            <div className="p-6 bg-obsidian-900 border border-white/10 space-y-3">
              <span className="text-metallic-dark uppercase text-[10px]">Courier Partners</span>
              <div className="text-xl font-bold text-white">BlueDart & Delhivery</div>
              <p className="text-metallic-light text-xs">Coverage across 19,000+ Indian PIN codes with average delivery window of 3.8 days.</p>
            </div>

            <div className="p-6 bg-obsidian-900 border border-white/10 space-y-3">
              <span className="text-metallic-dark uppercase text-[10px]">Average Order Value (AOV)</span>
              <div className="text-2xl font-bold text-white">
                ₹{totalOrders > 0 ? Math.round(totalRevenue / totalOrders).toLocaleString('en-IN') : 0}
              </div>
              <p className="text-metallic-light text-xs">Consistently high cart value driven by luxury outerwear and bundle reservations.</p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
