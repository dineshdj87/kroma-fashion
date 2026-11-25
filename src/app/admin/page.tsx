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
  ArrowRight,
  Sparkles,
  Layers,
  Megaphone,
  Star,
  Check,
  X,
  Edit,
  Eye,
  IndianRupee,
  Truck
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { OrderStatus, PaymentStatus, Product, Campaign, TickerMessage, Coupon } from '@/data/types';

export default function AdminDashboardPage() {
  const {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    campaigns,
    addCampaign,
    updateCampaign,
    deleteCampaign,
    reorderCampaigns,
    tickerMessages,
    addTickerMessage,
    updateTickerMessage,
    deleteTickerMessage,
    orders,
    updateOrderStatus,
    updatePaymentStatus,
    coupons,
    addCoupon,
    deleteCoupon,
    reviews,
    approveReview,
    rejectReview,
    user,
    login,
    showToast
  } = useStore();

  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'products' | 'campaigns' | 'ticker' | 'customers' | 'coupons' | 'reviews' | 'analytics'>('overview');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<string>('all');
  const [orderSearchQuery, setOrderSearchQuery] = useState<string>('');

  // Modals state
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [isAddCampaignOpen, setIsAddCampaignOpen] = useState(false);
  const [isAddTickerOpen, setIsAddTickerOpen] = useState(false);
  const [isAddCouponOpen, setIsAddCouponOpen] = useState(false);

  // Form states
  const [newProductForm, setNewProductForm] = useState({
    name: '',
    category: 'Boxy Full Sleeves',
    categorySlug: 'boxy-full-sleeves',
    gender: 'men' as 'men' | 'women' | 'unisex',
    price: 899,
    compareAtPrice: 1999,
    discountPercent: 55,
    description: '',
    composition: '100% Super Combed Cotton (260 GSM)',
    fabric: 'Heavyweight Single Jersey',
    fit: 'Boxy Relaxed Drop-Shoulder',
    madeIn: 'Tirupur & New Delhi',
    stockCount: 50,
    imageUrl: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200&auto=format&fit=crop',
  });

  const [newCampaignForm, setNewCampaignForm] = useState({
    title: '',
    subtitle: '',
    description: '',
    ctaText: 'SHOP NOW',
    categorySlug: 'boxy-full-sleeves',
    imageUrl: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200&auto=format&fit=crop',
    desktopImageUrl: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1920&auto=format&fit=crop',
    badge: 'NEW DROP'
  });

  const [newTickerForm, setNewTickerForm] = useState({
    text: '',
    linkUrl: '/collections/men',
    isActive: true
  });

  const [newCouponForm, setNewCouponForm] = useState({
    code: '',
    discountPercent: 15,
    minPurchase: 999,
    description: 'Special seasonal promotional discount'
  });

  const isAdmin = user?.role === 'admin';

  // Statistics calculation
  const totalOrders = orders.length;
  const totalRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0);
  const pendingOrders = orders.filter((o) => o.orderStatus === 'Pending' || o.orderStatus === 'Confirmed').length;
  const deliveredOrders = orders.filter((o) => o.orderStatus === 'Delivered').length;
  const lowStockProducts = products.filter((p) => p.stockCount <= 20).length;

  // Customers calculation
  const customersMap = new Map<string, { email: string; name: string; mobile: string; orderCount: number; totalSpent: number }>();
  orders.forEach((o) => {
    const key = o.customerEmail.toLowerCase();
    if (!customersMap.has(key)) {
      customersMap.set(key, {
        email: o.customerEmail,
        name: o.customerName,
        mobile: o.customerMobile,
        orderCount: 1,
        totalSpent: o.totalAmount
      });
    } else {
      const existing = customersMap.get(key)!;
      existing.orderCount += 1;
      existing.totalSpent += o.totalAmount;
    }
  });
  const customersList = Array.from(customersMap.values());

  const orderStatuses: OrderStatus[] = [
    'Pending',
    'Confirmed',
    'Processing',
    'Packed',
    'Shipped',
    'Out for Delivery',
    'Delivered',
    'Cancelled',
    'Returned'
  ];

  const paymentStatuses: PaymentStatus[] = [
    'Payment Pending',
    'Collected',
    'Collection Failed'
  ];

  const filteredOrders = orders.filter((o) => {
    const matchesStatus = selectedStatusFilter === 'all' || o.orderStatus === selectedStatusFilter;
    const q = orderSearchQuery.toLowerCase();
    const matchesQuery = !q ||
      o.orderNumber.toLowerCase().includes(q) ||
      o.customerName.toLowerCase().includes(q) ||
      o.customerEmail.toLowerCase().includes(q) ||
      o.customerMobile.includes(q);
    return matchesStatus && matchesQuery;
  });

  // Handlers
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
      description: newProductForm.description || 'Heavyweight premium streetwear staple.',
      details: ['260+ GSM super combed cotton', 'Pre-shrunk fabric to prevent shrinking'],
      composition: newProductForm.composition,
      fabric: newProductForm.fabric,
      fit: newProductForm.fit,
      madeIn: newProductForm.madeIn,
      images: [newProductForm.imageUrl],
      colors: [{ name: 'Acid Black', hex: '#1C1C1E' }],
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      isNew: true,
      inStock: true,
      stockCount: Number(newProductForm.stockCount),
      rating: 5.0,
      reviewsCount: 1,
    };

    addProduct(newProd);
    setIsAddProductOpen(false);
  };

  const handleCreateCampaign = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCampaignForm.title.trim()) return;

    const newCamp: Campaign = {
      id: `camp-${Date.now()}`,
      title: newCampaignForm.title.trim(),
      subtitle: newCampaignForm.subtitle.trim(),
      description: newCampaignForm.description.trim(),
      ctaText: newCampaignForm.ctaText.trim() || 'SHOP NOW',
      categorySlug: newCampaignForm.categorySlug,
      imageUrl: newCampaignForm.imageUrl.trim(),
      desktopImageUrl: newCampaignForm.desktopImageUrl.trim(),
      sortOrder: campaigns.length + 1,
      isActive: true,
      badge: newCampaignForm.badge.trim() || undefined
    };

    addCampaign(newCamp);
    setIsAddCampaignOpen(false);
    setNewCampaignForm({
      title: '',
      subtitle: '',
      description: '',
      ctaText: 'SHOP NOW',
      categorySlug: 'boxy-full-sleeves',
      imageUrl: '',
      desktopImageUrl: '',
      badge: 'NEW DROP'
    });
  };

  const handleCreateTicker = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTickerForm.text.trim()) return;

    const newMsg: TickerMessage = {
      id: `tm-${Date.now()}`,
      text: newTickerForm.text.trim(),
      linkUrl: newTickerForm.linkUrl.trim(),
      isActive: newTickerForm.isActive
    };

    addTickerMessage(newMsg);
    setIsAddTickerOpen(false);
    setNewTickerForm({ text: '', linkUrl: '/collections/men', isActive: true });
  };

  const handleCreateCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCouponForm.code.trim()) return;

    const coupon: Coupon = {
      code: newCouponForm.code.trim().toUpperCase(),
      discountPercent: Number(newCouponForm.discountPercent),
      minPurchase: Number(newCouponForm.minPurchase),
      description: newCouponForm.description.trim()
    };

    addCoupon(coupon);
    setIsAddCouponOpen(false);
    setNewCouponForm({ code: '', discountPercent: 15, minPurchase: 999, description: '' });
  };

  return (
    <div className="min-h-screen py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 bg-white text-gray-900">
      
      {/* Admin Header */}
      <div className="pb-6 border-b border-gray-200 flex flex-col sm:flex-row justify-between sm:items-end gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#018849] animate-pulse" />
            <span className="text-[11px] font-mono tracking-widest uppercase text-[#018849] font-black">
              KROMA Operations & Master Control
            </span>
          </div>
          <h1 className="font-sans font-black text-3xl sm:text-4xl text-black mt-1 uppercase">
            Store Admin Center
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Status: <strong className="text-black">{isAdmin ? 'Administrator (Full Access)' : 'Demo Mode (Click to authenticate)'}</strong>
          </p>
        </div>

        {/* Quick Admin Auth & Storefront Link */}
        <div className="flex items-center space-x-3">
          {!isAdmin && (
            <button
              onClick={() => login('admin@kroma.in')}
              className="px-4 py-2 bg-[#018849] hover:bg-[#016F3C] text-white text-xs font-black uppercase tracking-wider rounded-xs shadow-sm transition-colors"
            >
              Sign In as Admin
            </button>
          )}
          <Link
            href="/"
            className="px-4 py-2 border border-gray-300 hover:border-black text-black text-xs font-bold uppercase rounded-xs transition-colors"
          >
            Visit Storefront →
          </Link>
        </div>
      </div>

      {/* Metric Cards Overview Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="p-4 bg-[#F8F9FA] border border-gray-200 rounded-xs shadow-2xs space-y-1">
          <div className="flex items-center justify-between text-gray-500">
            <span className="text-xs font-black uppercase tracking-wider">Total Revenue</span>
            <IndianRupee className="w-4 h-4 text-[#018849]" />
          </div>
          <div className="text-2xl font-black text-black">
            ₹{totalRevenue.toLocaleString('en-IN')}
          </div>
          <p className="text-[10px] text-gray-500">From {totalOrders} Cash On Delivery orders</p>
        </div>

        <div className="p-4 bg-[#F8F9FA] border border-gray-200 rounded-xs shadow-2xs space-y-1">
          <div className="flex items-center justify-between text-gray-500">
            <span className="text-xs font-black uppercase tracking-wider">Total Orders</span>
            <Package className="w-4 h-4 text-black" />
          </div>
          <div className="text-2xl font-black text-black">{totalOrders}</div>
          <p className="text-[10px] text-emerald-700 font-bold">{pendingOrders} awaiting fulfillment</p>
        </div>

        <div className="p-4 bg-[#F8F9FA] border border-gray-200 rounded-xs shadow-2xs space-y-1">
          <div className="flex items-center justify-between text-gray-500">
            <span className="text-xs font-black uppercase tracking-wider">Customers</span>
            <Users className="w-4 h-4 text-black" />
          </div>
          <div className="text-2xl font-black text-black">{customersList.length}</div>
          <p className="text-[10px] text-gray-500">Across Delhi, Mumbai, Bengaluru, etc.</p>
        </div>

        <div className="p-4 bg-[#F8F9FA] border border-gray-200 rounded-xs shadow-2xs space-y-1">
          <div className="flex items-center justify-between text-gray-500">
            <span className="text-xs font-black uppercase tracking-wider">Catalog Products</span>
            <ShoppingBag className="w-4 h-4 text-black" />
          </div>
          <div className="text-2xl font-black text-black">{products.length}</div>
          <p className="text-[10px] text-orange-600 font-bold">{lowStockProducts} products low stock</p>
        </div>
      </div>

      {/* Navigation Tabs Bar */}
      <div className="border-b border-gray-200 flex overflow-x-auto gap-2 scrollbar-none">
        {[
          { id: 'overview', label: 'Overview' },
          { id: 'orders', label: `Orders (${orders.length})` },
          { id: 'products', label: `Products (${products.length})` },
          { id: 'campaigns', label: `Homepage Campaigns (${campaigns.length})` },
          { id: 'ticker', label: `Announcement Ticker (${tickerMessages.length})` },
          { id: 'customers', label: `Customers (${customersList.length})` },
          { id: 'coupons', label: `Coupons (${coupons.length})` },
          { id: 'reviews', label: `Reviews (${reviews.length})` },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`py-3 px-4 text-xs font-black uppercase tracking-wider border-b-2 transition-all whitespace-nowrap ${
              activeTab === tab.id
                ? 'border-black text-black bg-gray-50'
                : 'border-transparent text-gray-500 hover:text-black hover:border-gray-300'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Recent Orders Overview */}
            <div className="border border-gray-200 rounded-xs p-5 space-y-3 bg-white">
              <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                <h3 className="font-sans font-black text-sm uppercase tracking-wide">Recent COD Orders</h3>
                <button onClick={() => setActiveTab('orders')} className="text-xs text-[#018849] font-bold hover:underline">
                  View All ({orders.length}) →
                </button>
              </div>
              <div className="divide-y divide-gray-100">
                {orders.slice(0, 5).map((o) => (
                  <div key={o.id} className="py-2.5 flex items-center justify-between text-xs">
                    <div>
                      <span className="font-bold text-black font-mono">{o.orderNumber}</span>
                      <span className="text-gray-500 block text-[11px]">{o.customerName} • {o.shippingAddress.city}</span>
                    </div>
                    <div className="text-right">
                      <span className="font-black text-black">₹{o.totalAmount.toLocaleString('en-IN')}</span>
                      <span className="text-[10px] font-bold text-[#018849] block">{o.orderStatus}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Campaign & Ticker Quick Control */}
            <div className="border border-gray-200 rounded-xs p-5 space-y-3 bg-[#F8F9FA]">
              <div className="flex items-center justify-between border-b border-gray-200 pb-2">
                <h3 className="font-sans font-black text-sm uppercase tracking-wide">Active Homepage Campaigns</h3>
                <button onClick={() => setActiveTab('campaigns')} className="text-xs text-black font-bold hover:underline">
                  Manage Campaigns ({campaigns.length}) →
                </button>
              </div>
              <div className="space-y-2">
                {campaigns.slice(0, 4).map((c, i) => (
                  <div key={c.id} className="flex items-center justify-between p-2 bg-white border border-gray-200 rounded-xs text-xs">
                    <div className="flex items-center space-x-2">
                      <span className="w-5 h-5 bg-black text-white text-[10px] font-bold rounded-full flex items-center justify-center font-mono">
                        {i + 1}
                      </span>
                      <span className="font-bold text-black truncate max-w-xs">{c.title}</span>
                    </div>
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-xs ${c.isActive ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-200 text-gray-700'}`}>
                      {c.isActive ? 'Active' : 'Hidden'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* TAB 2: ORDERS MANAGEMENT */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          
          {/* Filter Bar */}
          <div className="flex flex-col sm:flex-row justify-between gap-3 bg-[#F8F9FA] p-3 border border-gray-200 rounded-xs">
            <div className="flex-1 max-w-md">
              <input
                type="text"
                value={orderSearchQuery}
                onChange={(e) => setOrderSearchQuery(e.target.value)}
                placeholder="Search by order ID, customer name, mobile or email..."
                className="w-full px-3 py-2 text-xs border border-gray-300 rounded-xs bg-white focus:outline-none focus:border-black font-medium"
              />
            </div>

            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold text-gray-600">Filter Status:</span>
              <select
                value={selectedStatusFilter}
                onChange={(e) => setSelectedStatusFilter(e.target.value)}
                className="px-3 py-2 text-xs border border-gray-300 rounded-xs bg-white focus:outline-none focus:border-black font-bold"
              >
                <option value="all">All Statuses ({orders.length})</option>
                {orderStatuses.map((st) => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Orders Table */}
          <div className="overflow-x-auto border border-gray-200 rounded-xs">
            <table className="w-full text-left text-xs font-sans">
              <thead className="bg-[#F8F9FA] border-b border-gray-200 text-gray-700 uppercase font-black text-[10px] tracking-wider">
                <tr>
                  <th className="py-3 px-3">Order Number</th>
                  <th className="py-3 px-3">Date</th>
                  <th className="py-3 px-3">Customer</th>
                  <th className="py-3 px-3">Items</th>
                  <th className="py-3 px-3">Total Amount</th>
                  <th className="py-3 px-3">Order Status</th>
                  <th className="py-3 px-3">COD Payment Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                {filteredOrders.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-gray-500">
                      No orders match your filter criteria.
                    </td>
                  </tr>
                ) : (
                  filteredOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                      <td className="py-3 px-3 font-mono font-bold text-black">
                        <Link href={`/track-order?id=${order.orderNumber}`} className="hover:underline text-[#018849]">
                          {order.orderNumber}
                        </Link>
                      </td>
                      <td className="py-3 px-3 text-gray-500">
                        {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                      </td>
                      <td className="py-3 px-3">
                        <span className="font-bold text-black block">{order.customerName}</span>
                        <span className="text-gray-500 text-[10px]">{order.customerMobile} • {order.shippingAddress.city}</span>
                      </td>
                      <td className="py-3 px-3">
                        <span className="text-gray-700 font-medium">{order.items.length} item{order.items.length > 1 ? 's' : ''}</span>
                      </td>
                      <td className="py-3 px-3 font-black text-black">
                        ₹{order.totalAmount.toLocaleString('en-IN')}
                      </td>
                      <td className="py-3 px-3">
                        <select
                          value={order.orderStatus}
                          onChange={(e) => updateOrderStatus(order.orderNumber, e.target.value as OrderStatus)}
                          className="px-2 py-1 text-xs font-bold border border-gray-300 rounded-xs bg-white text-black"
                        >
                          {orderStatuses.map((st) => (
                            <option key={st} value={st}>{st}</option>
                          ))}
                        </select>
                      </td>
                      <td className="py-3 px-3">
                        <select
                          value={order.paymentStatus}
                          onChange={(e) => updatePaymentStatus(order.orderNumber, e.target.value as PaymentStatus)}
                          className={`px-2 py-1 text-xs font-bold border rounded-xs ${
                            order.paymentStatus === 'Collected'
                              ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                              : order.paymentStatus === 'Collection Failed'
                              ? 'bg-red-50 border-red-300 text-red-800'
                              : 'bg-yellow-50 border-yellow-300 text-yellow-900'
                          }`}
                        >
                          {paymentStatuses.map((pst) => (
                            <option key={pst} value={pst}>{pst}</option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: PRODUCTS MANAGEMENT */}
      {activeTab === 'products' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-sans font-black text-sm uppercase tracking-wide">
              Product Catalogue ({products.length})
            </h3>
            <button
              onClick={() => setIsAddProductOpen(true)}
              className="px-4 py-2 bg-black hover:bg-[#018849] text-white text-xs font-black uppercase tracking-wider rounded-xs flex items-center space-x-1.5 transition-colors shadow-xs"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Product</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {products.map((p) => (
              <div key={p.id} className="border border-gray-200 rounded-xs p-3 flex space-x-3 bg-white hover:border-gray-300">
                <img src={p.images[0]} alt={p.name} className="w-16 h-20 object-cover rounded-2xs bg-gray-100" />
                <div className="flex-1 flex flex-col justify-between text-xs">
                  <div>
                    <span className="text-[10px] font-bold text-gray-500 uppercase">{p.category}</span>
                    <h4 className="font-bold text-black line-clamp-1">{p.name}</h4>
                    <div className="flex items-center space-x-2 mt-0.5">
                      <span className="font-black text-black">₹{p.price}</span>
                      <span className="text-gray-400 line-through">₹{p.compareAtPrice}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                    <span className={`text-[10px] font-bold ${p.stockCount <= 15 ? 'text-red-600' : 'text-emerald-700'}`}>
                      Stock: {p.stockCount} units
                    </span>
                    <button
                      onClick={() => deleteProduct(p.id)}
                      className="text-gray-400 hover:text-red-600 p-1"
                      title="Delete Product"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: HOMEPAGE CAMPAIGN MANAGEMENT (Critical Client Requirement) */}
      {activeTab === 'campaigns' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center bg-[#F7F3ED] p-4 border border-[#E9DFD2] rounded-xs">
            <div>
              <h3 className="font-sans font-black text-sm uppercase tracking-wide text-black">
                Fashion Campaign Banners Management
              </h3>
              <p className="text-xs text-gray-600 mt-0.5 font-medium">
                Control the high-impact editorial fashion campaigns shown on the homepage. Change headings, photography, badges, and destinations.
              </p>
            </div>
            <button
              onClick={() => setIsAddCampaignOpen(true)}
              className="px-4 py-2 bg-black hover:bg-[#018849] text-white text-xs font-black uppercase tracking-wider rounded-xs flex items-center space-x-1.5 transition-colors shadow-xs shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Add Campaign Banner</span>
            </button>
          </div>

          <div className="space-y-3">
            {campaigns.map((camp, idx) => (
              <div key={camp.id} className="border border-gray-200 rounded-xs p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-white shadow-2xs">
                
                {/* Thumbnail Preview */}
                <div className="flex items-center space-x-3 w-full md:w-auto">
                  <div className="w-8 h-8 rounded-full bg-black text-white text-xs font-bold flex items-center justify-center shrink-0">
                    {idx + 1}
                  </div>
                  <img src={camp.imageUrl} alt={camp.title} className="w-20 h-14 object-cover rounded-xs border border-gray-200 shrink-0" />
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-[10px] bg-[#FFD900] text-black font-black uppercase px-1.5 py-0.2 rounded-xs">
                        {camp.badge || 'CAMPAIGN'}
                      </span>
                      <span className="text-xs text-gray-500 font-mono">/{camp.categorySlug}</span>
                    </div>
                    <h4 className="font-black text-sm text-black uppercase mt-0.5">{camp.title}</h4>
                    <p className="text-xs text-gray-500 line-clamp-1">{camp.subtitle}</p>
                  </div>
                </div>

                {/* Actions: Toggle Active / Delete */}
                <div className="flex items-center space-x-2 w-full md:w-auto justify-end">
                  <button
                    onClick={() => updateCampaign(camp.id, { isActive: !camp.isActive })}
                    className={`px-3 py-1.5 text-xs font-bold uppercase rounded-xs transition-colors ${
                      camp.isActive ? 'bg-[#018849] text-white' : 'bg-gray-200 text-gray-700'
                    }`}
                  >
                    {camp.isActive ? 'Active on Home' : 'Hidden'}
                  </button>

                  <button
                    onClick={() => deleteCampaign(camp.id)}
                    className="p-1.5 text-gray-400 hover:text-red-600 rounded-xs border border-gray-200 hover:border-red-300"
                    title="Remove Campaign"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: PROMOTIONAL TICKER MANAGEMENT */}
      {activeTab === 'ticker' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center bg-[#FFF9D2] p-4 border border-[#FFD900] rounded-xs">
            <div>
              <h3 className="font-sans font-black text-sm uppercase tracking-wide text-black">
                Top Announcement Marquee Ticker Messages
              </h3>
              <p className="text-xs text-gray-700 mt-0.5 font-medium">
                Manage the continuous yellow ticker at the very top of the screen.
              </p>
            </div>
            <button
              onClick={() => setIsAddTickerOpen(true)}
              className="px-4 py-2 bg-black hover:bg-gray-800 text-white text-xs font-black uppercase tracking-wider rounded-xs flex items-center space-x-1.5 transition-colors shadow-xs shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Add Ticker Message</span>
            </button>
          </div>

          <div className="space-y-2">
            {tickerMessages.map((msg) => (
              <div key={msg.id} className="p-3 bg-white border border-gray-200 rounded-xs flex items-center justify-between text-xs">
                <span className="font-bold text-black flex-1 pr-4">{msg.text}</span>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => updateTickerMessage(msg.id, { isActive: !msg.isActive })}
                    className={`px-2.5 py-1 text-[11px] font-bold uppercase rounded-xs ${
                      msg.isActive ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-200 text-gray-700'
                    }`}
                  >
                    {msg.isActive ? 'Active' : 'Paused'}
                  </button>
                  <button
                    onClick={() => deleteTickerMessage(msg.id)}
                    className="text-gray-400 hover:text-red-500 p-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 6: CUSTOMER MANAGEMENT */}
      {activeTab === 'customers' && (
        <div className="space-y-4">
          <h3 className="font-sans font-black text-sm uppercase tracking-wide">
            Registered & Order Customers ({customersList.length})
          </h3>

          <div className="overflow-x-auto border border-gray-200 rounded-xs">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F8F9FA] border-b border-gray-200 text-gray-700 uppercase font-black text-[10px] tracking-wider">
                <tr>
                  <th className="py-3 px-3">Customer Name</th>
                  <th className="py-3 px-3">Email Address</th>
                  <th className="py-3 px-3">Mobile</th>
                  <th className="py-3 px-3">Total Orders</th>
                  <th className="py-3 px-3">Total Lifetime Spent</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                {customersList.map((c, i) => (
                  <tr key={i} className="hover:bg-gray-50">
                    <td className="py-3 px-3 font-bold text-black">{c.name}</td>
                    <td className="py-3 px-3 text-gray-600">{c.email}</td>
                    <td className="py-3 px-3 text-gray-600 font-mono">+91 {c.mobile}</td>
                    <td className="py-3 px-3 font-bold text-black">{c.orderCount} order{c.orderCount > 1 ? 's' : ''}</td>
                    <td className="py-3 px-3 font-black text-black">₹{c.totalSpent.toLocaleString('en-IN')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 7: COUPONS MANAGEMENT */}
      {activeTab === 'coupons' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-sans font-black text-sm uppercase tracking-wide">
              Coupons & Discounts ({coupons.length})
            </h3>
            <button
              onClick={() => setIsAddCouponOpen(true)}
              className="px-4 py-2 bg-black hover:bg-[#018849] text-white text-xs font-black uppercase tracking-wider rounded-xs flex items-center space-x-1.5 transition-colors shadow-xs"
            >
              <Plus className="w-4 h-4" />
              <span>Create Coupon</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {coupons.map((c) => (
              <div key={c.code} className="p-4 bg-white border border-gray-200 rounded-xs space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-mono font-black text-sm bg-gray-100 px-2.5 py-1 text-black border border-gray-300 rounded-xs">
                    {c.code}
                  </span>
                  <button onClick={() => deleteCoupon(c.code)} className="text-gray-400 hover:text-red-500">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="text-xs text-gray-600 space-y-1">
                  <p className="font-bold text-[#018849]">{c.discountPercent}% OFF</p>
                  <p>Min Purchase: ₹{c.minPurchase}</p>
                  <p className="text-[11px] text-gray-500">{c.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 8: REVIEWS MANAGEMENT */}
      {activeTab === 'reviews' && (
        <div className="space-y-4">
          <h3 className="font-sans font-black text-sm uppercase tracking-wide">
            Verified Customer Reviews ({reviews.length})
          </h3>

          <div className="space-y-3">
            {reviews.map((rev) => (
              <div key={rev.id} className="p-4 bg-white border border-gray-200 rounded-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div className="space-y-1 text-xs">
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-black">{rev.author}</span>
                    <span className="text-gray-500">({rev.city || 'India'})</span>
                    <span className="flex text-[#FFD900]">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </span>
                  </div>
                  <p className="text-gray-700 font-medium">&quot;{rev.comment}&quot;</p>
                </div>

                <div className="flex items-center space-x-2 shrink-0">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-xs ${rev.isApproved ? 'bg-emerald-100 text-emerald-800' : 'bg-yellow-100 text-yellow-800'}`}>
                    {rev.isApproved ? 'Approved' : 'Pending'}
                  </span>
                  {!rev.isApproved ? (
                    <button
                      onClick={() => approveReview(rev.id)}
                      className="px-3 py-1 bg-[#018849] text-white text-xs font-bold rounded-xs"
                    >
                      Approve
                    </button>
                  ) : (
                    <button
                      onClick={() => rejectReview(rev.id)}
                      className="px-3 py-1 bg-gray-200 text-gray-700 text-xs font-bold rounded-xs hover:bg-red-50 hover:text-red-600"
                    >
                      Hide
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MODAL: ADD PRODUCT */}
      {isAddProductOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/70" onClick={() => setIsAddProductOpen(false)} />
          <div className="relative w-full max-w-xl bg-white border border-gray-200 shadow-2xl p-6 rounded-xs z-10 space-y-4">
            <h3 className="font-sans font-black text-lg uppercase text-black">Add New Product</h3>
            <form onSubmit={handleCreateProduct} className="space-y-3 text-xs">
              <div>
                <label className="font-bold block mb-1">Product Title *</label>
                <input
                  type="text"
                  required
                  value={newProductForm.name}
                  onChange={(e) => setNewProductForm({ ...newProductForm, name: e.target.value })}
                  placeholder="e.g. Vintage Acid Wash Heavyweight Tee"
                  className="w-full p-2 border border-gray-300 rounded-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold block mb-1">Category</label>
                  <select
                    value={newProductForm.category}
                    onChange={(e) => setNewProductForm({ ...newProductForm, category: e.target.value })}
                    className="w-full p-2 border border-gray-300 rounded-xs"
                  >
                    <option value="Boxy Full Sleeves">Boxy Full Sleeves</option>
                    <option value="Graphic T-Shirts">Graphic T-Shirts</option>
                    <option value="Hoodies">Hoodies</option>
                    <option value="Casual Shirts">Casual Shirts</option>
                    <option value="Tops">Tops & Baby Tees</option>
                    <option value="Joggers">Joggers</option>
                    <option value="Dresses">Dresses</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold block mb-1">Gender</label>
                  <select
                    value={newProductForm.gender}
                    onChange={(e) => setNewProductForm({ ...newProductForm, gender: e.target.value as any })}
                    className="w-full p-2 border border-gray-300 rounded-xs"
                  >
                    <option value="men">Men</option>
                    <option value="women">Women</option>
                    <option value="unisex">Unisex</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="font-bold block mb-1">Selling Price (₹)</label>
                  <input
                    type="number"
                    value={newProductForm.price}
                    onChange={(e) => setNewProductForm({ ...newProductForm, price: Number(e.target.value) })}
                    className="w-full p-2 border border-gray-300 rounded-xs"
                  />
                </div>
                <div>
                  <label className="font-bold block mb-1">Original Price (₹)</label>
                  <input
                    type="number"
                    value={newProductForm.compareAtPrice}
                    onChange={(e) => setNewProductForm({ ...newProductForm, compareAtPrice: Number(e.target.value) })}
                    className="w-full p-2 border border-gray-300 rounded-xs"
                  />
                </div>
                <div>
                  <label className="font-bold block mb-1">Stock Count</label>
                  <input
                    type="number"
                    value={newProductForm.stockCount}
                    onChange={(e) => setNewProductForm({ ...newProductForm, stockCount: Number(e.target.value) })}
                    className="w-full p-2 border border-gray-300 rounded-xs"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold block mb-1">Image URL</label>
                <input
                  type="url"
                  required
                  value={newProductForm.imageUrl}
                  onChange={(e) => setNewProductForm({ ...newProductForm, imageUrl: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded-xs"
                />
              </div>

              <div>
                <label className="font-bold block mb-1">Humorous Product Description</label>
                <textarea
                  rows={3}
                  value={newProductForm.description}
                  onChange={(e) => setNewProductForm({ ...newProductForm, description: e.target.value })}
                  placeholder="Tell a witty human story about this outfit..."
                  className="w-full p-2 border border-gray-300 rounded-xs"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-2 border-t">
                <button
                  type="button"
                  onClick={() => setIsAddProductOpen(false)}
                  className="px-4 py-2 border rounded-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-black text-white font-bold uppercase rounded-xs hover:bg-[#018849]"
                >
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADD CAMPAIGN */}
      {isAddCampaignOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/70" onClick={() => setIsAddCampaignOpen(false)} />
          <div className="relative w-full max-w-xl bg-white border border-gray-200 shadow-2xl p-6 rounded-xs z-10 space-y-4">
            <h3 className="font-sans font-black text-lg uppercase text-black">Add Homepage Fashion Campaign</h3>
            <form onSubmit={handleCreateCampaign} className="space-y-3 text-xs">
              <div>
                <label className="font-bold block mb-1">Campaign Heading (e.g. EXPLORE BOXY FULL SLEEVES) *</label>
                <input
                  type="text"
                  required
                  value={newCampaignForm.title}
                  onChange={(e) => setNewCampaignForm({ ...newCampaignForm, title: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded-xs uppercase font-bold"
                />
              </div>

              <div>
                <label className="font-bold block mb-1">Supporting Punchline (e.g. &quot;Your everyday fit just got an upgrade.&quot;)</label>
                <input
                  type="text"
                  value={newCampaignForm.subtitle}
                  onChange={(e) => setNewCampaignForm({ ...newCampaignForm, subtitle: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold block mb-1">CTA Button Text</label>
                  <input
                    type="text"
                    value={newCampaignForm.ctaText}
                    onChange={(e) => setNewCampaignForm({ ...newCampaignForm, ctaText: e.target.value })}
                    className="w-full p-2 border border-gray-300 rounded-xs uppercase font-bold"
                  />
                </div>
                <div>
                  <label className="font-bold block mb-1">Badge (e.g. NEW DROP, 280 GSM)</label>
                  <input
                    type="text"
                    value={newCampaignForm.badge}
                    onChange={(e) => setNewCampaignForm({ ...newCampaignForm, badge: e.target.value })}
                    className="w-full p-2 border border-gray-300 rounded-xs uppercase font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold block mb-1">Fashion Campaign Image URL *</label>
                <input
                  type="url"
                  required
                  value={newCampaignForm.imageUrl}
                  onChange={(e) => setNewCampaignForm({ ...newCampaignForm, imageUrl: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded-xs"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-2 border-t">
                <button
                  type="button"
                  onClick={() => setIsAddCampaignOpen(false)}
                  className="px-4 py-2 border rounded-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-black text-white font-bold uppercase rounded-xs hover:bg-[#018849]"
                >
                  Publish Campaign Banner
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADD TICKER */}
      {isAddTickerOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/70" onClick={() => setIsAddTickerOpen(false)} />
          <div className="relative w-full max-w-md bg-white border border-gray-200 shadow-2xl p-6 rounded-xs z-10 space-y-4">
            <h3 className="font-sans font-black text-lg uppercase text-black">Add Top Marquee Message</h3>
            <form onSubmit={handleCreateTicker} className="space-y-3 text-xs">
              <div>
                <label className="font-bold block mb-1">Message Text *</label>
                <input
                  type="text"
                  required
                  value={newTickerForm.text}
                  onChange={(e) => setNewTickerForm({ ...newTickerForm, text: e.target.value })}
                  placeholder="⚡ BLACK FRIDAY SALE IS LIVE! USE CODE KROMA10 ⚡"
                  className="w-full p-2 border border-gray-300 rounded-xs"
                />
              </div>
              <div className="flex justify-end space-x-2 pt-2 border-t">
                <button
                  type="button"
                  onClick={() => setIsAddTickerOpen(false)}
                  className="px-4 py-2 border rounded-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-black text-white font-bold uppercase rounded-xs hover:bg-[#018849]"
                >
                  Add to Ticker
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADD COUPON */}
      {isAddCouponOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/70" onClick={() => setIsAddCouponOpen(false)} />
          <div className="relative w-full max-w-md bg-white border border-gray-200 shadow-2xl p-6 rounded-xs z-10 space-y-4">
            <h3 className="font-sans font-black text-lg uppercase text-black">Create Promotional Coupon</h3>
            <form onSubmit={handleCreateCoupon} className="space-y-3 text-xs">
              <div>
                <label className="font-bold block mb-1">Coupon Code *</label>
                <input
                  type="text"
                  required
                  value={newCouponForm.code}
                  onChange={(e) => setNewCouponForm({ ...newCouponForm, code: e.target.value.toUpperCase() })}
                  placeholder="e.g. FLASH20"
                  className="w-full p-2 border border-gray-300 rounded-xs uppercase font-mono font-bold"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold block mb-1">Discount %</label>
                  <input
                    type="number"
                    value={newCouponForm.discountPercent}
                    onChange={(e) => setNewCouponForm({ ...newCouponForm, discountPercent: Number(e.target.value) })}
                    className="w-full p-2 border border-gray-300 rounded-xs font-bold"
                  />
                </div>
                <div>
                  <label className="font-bold block mb-1">Min Order Value (₹)</label>
                  <input
                    type="number"
                    value={newCouponForm.minPurchase}
                    onChange={(e) => setNewCouponForm({ ...newCouponForm, minPurchase: Number(e.target.value) })}
                    className="w-full p-2 border border-gray-300 rounded-xs"
                  />
                </div>
              </div>
              <div>
                <label className="font-bold block mb-1">Description</label>
                <input
                  type="text"
                  value={newCouponForm.description}
                  onChange={(e) => setNewCouponForm({ ...newCouponForm, description: e.target.value })}
                  placeholder="e.g. 20% off on all streetwear orders"
                  className="w-full p-2 border border-gray-300 rounded-xs"
                />
              </div>
              <div className="flex justify-end space-x-2 pt-2 border-t">
                <button
                  type="button"
                  onClick={() => setIsAddCouponOpen(false)}
                  className="px-4 py-2 border rounded-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-black text-white font-bold uppercase rounded-xs hover:bg-[#018849]"
                >
                  Create Coupon
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
