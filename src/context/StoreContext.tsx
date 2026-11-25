'use client';

import React, { createContext, useContext, useState, useEffect, useMemo, ReactNode } from 'react';
import {
  Product,
  CartItem,
  Order,
  OrderStatus,
  PaymentStatus,
  UserProfile,
  CustomerAddress,
  Coupon,
  Campaign,
  TickerMessage,
  ProductReview
} from '../data/types';
import { PRODUCTS, VALID_COUPONS, CAMPAIGNS, TICKER_MESSAGES, CUSTOMER_TESTIMONIALS } from '../data/products';
import { supabase, isSupabaseConfigured } from '../lib/supabase/client';

interface ToastState {
  show: boolean;
  message: string;
  type: 'success' | 'info' | 'error';
}

interface PlaceOrderParams {
  customerName: string;
  customerEmail: string;
  customerMobile: string;
  shippingAddress: {
    houseNumber: string;
    street: string;
    city: string;
    state: string;
    pincode: string;
    landmark?: string;
  };
  notes?: string;
}

interface StoreContextType {
  // Products
  products: Product[];
  addProduct: (product: Product) => void;
  updateProduct: (id: string, updated: Partial<Product>) => void;
  deleteProduct: (id: string) => void;

  // Campaigns (Homepage Fashion Campaigns)
  campaigns: Campaign[];
  addCampaign: (campaign: Campaign) => void;
  updateCampaign: (id: string, updated: Partial<Campaign>) => void;
  deleteCampaign: (id: string) => void;
  reorderCampaigns: (reordered: Campaign[]) => void;

  // Promotional Ticker Messages
  tickerMessages: TickerMessage[];
  addTickerMessage: (msg: TickerMessage) => void;
  updateTickerMessage: (id: string, updated: Partial<TickerMessage>) => void;
  deleteTickerMessage: (id: string) => void;

  // Cart
  cart: CartItem[];
  cartCount: number;
  subtotal: number;
  discountAmount: number;
  deliveryFee: number;
  grandTotal: number;
  appliedCoupon: Coupon | null;
  addToCart: (product: Product, size: string, color: string, quantity?: number) => void;
  updateCartQuantity: (itemId: string, quantity: number) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;

  // Coupons Management
  coupons: Coupon[];
  addCoupon: (coupon: Coupon) => void;
  updateCoupon: (code: string, updated: Partial<Coupon>) => void;
  deleteCoupon: (code: string) => void;

  // Wishlist
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  moveWishlistToCart: (productId: string, size?: string, color?: string) => void;

  // Orders & COD Checkout
  orders: Order[];
  placeCashOnDeliveryOrder: (params: PlaceOrderParams) => Promise<{ success: boolean; orderId?: string; error?: string }>;
  getOrderById: (orderIdOrNumber: string) => Order | undefined;
  getOrdersForCustomer: (emailOrMobile: string) => Order[];
  updateOrderStatus: (orderNumber: string, status: OrderStatus) => Promise<boolean>;
  updatePaymentStatus: (orderNumber: string, status: PaymentStatus) => Promise<boolean>;

  // Customer Reviews
  reviews: ProductReview[];
  addReview: (review: ProductReview) => void;
  approveReview: (id: string) => void;
  rejectReview: (id: string) => void;

  // User Auth & Profile
  user: UserProfile | null;
  login: (email: string, password?: string) => Promise<{ success: boolean; error?: string }>;
  register: (data: { email: string; password?: string; fullName: string; mobile: string }) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateProfile: (data: Partial<UserProfile>) => void;
  savedAddresses: CustomerAddress[];
  saveAddress: (address: CustomerAddress) => void;

  // UI state
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  isWishlistOpen: boolean;
  setIsWishlistOpen: (open: boolean) => void;
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;
  isSizeGuideOpen: boolean;
  setIsSizeGuideOpen: (open: boolean) => void;
  toast: ToastState;
  showToast: (message: string, type?: 'success' | 'info' | 'error') => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const INITIAL_DEMO_ORDERS: Order[] = [
  {
    id: 'ord-demo-1',
    orderNumber: 'KROMA-COD-849201',
    createdAt: '2026-11-20T14:30:00Z',
    customerName: 'Aarav Sharma',
    customerEmail: 'aarav.sharma@example.com',
    customerMobile: '9876543210',
    shippingAddress: {
      houseNumber: 'Flat 402, Signature Heights',
      street: 'Linking Road, Bandra West',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400050',
      landmark: 'Near National College'
    },
    items: [
      {
        productId: 'kroma-bfs-01',
        name: 'Boxy Full Sleeve Heavyweight Tee',
        image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=800&auto=format&fit=crop',
        size: 'L',
        color: 'Washed Charcoal',
        unitPrice: 899,
        quantity: 1,
        totalPrice: 899
      }
    ],
    subtotal: 899,
    discountAmount: 90,
    couponCode: 'KROMA10',
    deliveryFee: 0,
    totalAmount: 809,
    paymentMethod: 'CASH_ON_DELIVERY',
    paymentStatus: 'Payment Pending',
    orderStatus: 'Shipped',
    trackingNumber: 'DELHIVERY-KRM-77291',
    expectedDelivery: '25 Nov 2026',
    notes: 'Please call before delivery'
  },
  {
    id: 'ord-demo-2',
    orderNumber: 'KROMA-COD-391084',
    createdAt: '2026-11-22T10:15:00Z',
    customerName: 'Priya Sundaram',
    customerEmail: 'priya.s@example.com',
    customerMobile: '9811223344',
    shippingAddress: {
      houseNumber: 'Villa 12, Palm Meadows',
      street: 'Whitefield Main Road',
      city: 'Bengaluru',
      state: 'Karnataka',
      pincode: '560066',
      landmark: 'Opposite Forum Value Mall'
    },
    items: [
      {
        productId: 'kroma-w-01',
        name: 'Asymmetric Ribbed Baby Tee',
        image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop',
        size: 'M',
        color: 'Buttercream White',
        unitPrice: 649,
        quantity: 2,
        totalPrice: 1298
      }
    ],
    subtotal: 1298,
    discountAmount: 195,
    couponCode: 'FIRSTFIT',
    deliveryFee: 0,
    totalAmount: 1103,
    paymentMethod: 'CASH_ON_DELIVERY',
    paymentStatus: 'Payment Pending',
    orderStatus: 'Confirmed',
    trackingNumber: 'BLUEDART-KRM-88912',
    expectedDelivery: '26 Nov 2026'
  }
];

export const StoreProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [campaigns, setCampaigns] = useState<Campaign[]>(CAMPAIGNS);
  const [tickerMessages, setTickerMessages] = useState<TickerMessage[]>(TICKER_MESSAGES);
  const [coupons, setCoupons] = useState<Coupon[]>(VALID_COUPONS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [orders, setOrders] = useState<Order[]>(INITIAL_DEMO_ORDERS);
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [reviews, setReviews] = useState<ProductReview[]>(
    CUSTOMER_TESTIMONIALS.map((t, idx) => ({
      id: t.id,
      author: t.author,
      rating: t.rating,
      date: '2026-11-20',
      comment: t.quote,
      verified: t.verified,
      city: t.city,
      isApproved: true,
    }))
  );

  const [savedAddresses, setSavedAddresses] = useState<CustomerAddress[]>([
    {
      fullName: 'Aarav Sharma',
      mobile: '9876543210',
      houseNumber: 'Flat 402, Signature Heights',
      street: 'Linking Road, Bandra West',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400050',
      landmark: 'Near National College',
      isDefault: true
    }
  ]);

  // UI state
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [toast, setToast] = useState<ToastState>({ show: false, message: '', type: 'info' });

  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'info') => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast((prev) => ({ ...prev, show: false }));
    }, 3500);
  };

  // Rehydrate state from localStorage on client mount
  useEffect(() => {
    try {
      const storedCart = localStorage.getItem('kroma_cart');
      if (storedCart) setCart(JSON.parse(storedCart));

      const storedWishlist = localStorage.getItem('kroma_wishlist');
      if (storedWishlist) setWishlist(JSON.parse(storedWishlist));

      const storedOrders = localStorage.getItem('kroma_orders');
      if (storedOrders) {
        const parsed = JSON.parse(storedOrders);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setOrders(parsed);
        }
      }

      const storedCampaigns = localStorage.getItem('kroma_campaigns');
      if (storedCampaigns) {
        const parsed = JSON.parse(storedCampaigns);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setCampaigns(parsed);
        }
      }

      const storedTicker = localStorage.getItem('kroma_ticker_messages');
      if (storedTicker) {
        const parsed = JSON.parse(storedTicker);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setTickerMessages(parsed);
        }
      }

      const storedUser = localStorage.getItem('kroma_user');
      if (storedUser) setUser(JSON.parse(storedUser));

      const storedCoupon = localStorage.getItem('kroma_coupon');
      if (storedCoupon) setAppliedCoupon(JSON.parse(storedCoupon));

      const storedAddresses = localStorage.getItem('kroma_addresses');
      if (storedAddresses) setSavedAddresses(JSON.parse(storedAddresses));
    } catch (e) {
      console.warn('Storage rehydration notice:', e);
    }
  }, []);

  // Save to localStorage whenever state changes
  useEffect(() => {
    try {
      localStorage.setItem('kroma_cart', JSON.stringify(cart));
    } catch {}
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('kroma_wishlist', JSON.stringify(wishlist));
    } catch {}
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem('kroma_orders', JSON.stringify(orders));
    } catch {}
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem('kroma_campaigns', JSON.stringify(campaigns));
    } catch {}
  }, [campaigns]);

  useEffect(() => {
    try {
      localStorage.setItem('kroma_ticker_messages', JSON.stringify(tickerMessages));
    } catch {}
  }, [tickerMessages]);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem('kroma_user', JSON.stringify(user));
      } else {
        localStorage.removeItem('kroma_user');
      }
    } catch {}
  }, [user]);

  useEffect(() => {
    try {
      if (appliedCoupon) {
        localStorage.setItem('kroma_coupon', JSON.stringify(appliedCoupon));
      } else {
        localStorage.removeItem('kroma_coupon');
      }
    } catch {}
  }, [appliedCoupon]);

  useEffect(() => {
    try {
      localStorage.setItem('kroma_addresses', JSON.stringify(savedAddresses));
    } catch {}
  }, [savedAddresses]);

  // Cart Calculations
  const cartCount = useMemo(() => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  }, [cart]);

  const subtotal = useMemo(() => {
    return cart.reduce((total, item) => total + item.unitPrice * item.quantity, 0);
  }, [cart]);

  const discountAmount = useMemo(() => {
    if (!appliedCoupon) return 0;
    if (subtotal < appliedCoupon.minPurchase) return 0;
    return Math.round((subtotal * appliedCoupon.discountPercent) / 100);
  }, [subtotal, appliedCoupon]);

  // Free shipping on orders >= ₹999, else flat ₹99
  const deliveryFee = useMemo(() => {
    if (subtotal === 0) return 0;
    return subtotal >= 999 ? 0 : 99;
  }, [subtotal]);

  const grandTotal = useMemo(() => {
    return Math.max(0, subtotal - discountAmount + deliveryFee);
  }, [subtotal, discountAmount, deliveryFee]);

  // Cart Handlers
  const addToCart = (product: Product, size: string, color: string, quantity = 1) => {
    if (!size) {
      showToast('Please select a size first.', 'error');
      return;
    }
    if (!color) {
      showToast('Please select a color first.', 'error');
      return;
    }

    const itemId = `${product.id}-${size}-${color}`;

    setCart((prevCart) => {
      const existing = prevCart.find((i) => i.id === itemId);
      if (existing) {
        return prevCart.map((i) =>
          i.id === itemId ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [
        ...prevCart,
        {
          id: itemId,
          product,
          size,
          color,
          quantity,
          unitPrice: product.price,
        },
      ];
    });

    showToast(`Added "${product.name}" (${size}) to Bag`, 'success');
    setIsCartOpen(true);
  };

  const updateCartQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, quantity } : item))
    );
  };

  const removeFromCart = (itemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== itemId));
    showToast('Item removed from shopping bag', 'info');
  };

  const clearCart = () => {
    setCart([]);
  };

  const applyCoupon = (code: string) => {
    const cleanCode = code.trim().toUpperCase();
    const found = coupons.find((c) => c.code.toUpperCase() === cleanCode);

    if (!found) {
      showToast(`Coupon code "${cleanCode}" is invalid.`, 'error');
      return { success: false, message: 'Invalid coupon code.' };
    }

    if (subtotal < found.minPurchase) {
      const needed = found.minPurchase - subtotal;
      const msg = `Add ₹${needed.toLocaleString('en-IN')} more to your bag to apply ${found.code}.`;
      showToast(msg, 'error');
      return { success: false, message: msg };
    }

    setAppliedCoupon(found);
    showToast(`Code ${found.code} applied! Saved ${found.discountPercent}% on your order.`, 'success');
    return { success: true, message: `Coupon ${found.code} applied.` };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    showToast('Coupon removed from cart.', 'info');
  };

  // Coupons Management
  const addCoupon = (coupon: Coupon) => {
    setCoupons((prev) => [coupon, ...prev]);
    showToast(`Coupon code "${coupon.code}" created!`, 'success');
  };

  const updateCoupon = (code: string, updated: Partial<Coupon>) => {
    setCoupons((prev) => prev.map((c) => (c.code === code ? { ...c, ...updated } : c)));
    showToast(`Coupon "${code}" updated.`, 'success');
  };

  const deleteCoupon = (code: string) => {
    setCoupons((prev) => prev.filter((c) => c.code !== code));
    showToast(`Coupon "${code}" deleted.`, 'info');
  };

  // Wishlist Handlers
  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      const updated = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      showToast(
        exists ? 'Removed from wishlist' : 'Saved to your wishlist! Look good. Spend less.',
        exists ? 'info' : 'success'
      );
      return updated;
    });
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  const moveWishlistToCart = (productId: string, size = 'L', color = '') => {
    const prod = products.find((p) => p.id === productId);
    if (prod) {
      const selectedColor = color || prod.colors[0]?.name || 'Standard';
      addToCart(prod, size, selectedColor, 1);
      setWishlist((prev) => prev.filter((id) => id !== productId));
      showToast(`Moved "${prod.name}" to bag!`, 'success');
    }
  };

  // Cash on Delivery Order Creation
  const placeCashOnDeliveryOrder = async (params: PlaceOrderParams): Promise<{ success: boolean; orderId?: string; error?: string }> => {
    const { customerName, customerEmail, customerMobile, shippingAddress, notes } = params;

    // Validation
    if (!customerName || !customerName.trim()) {
      return { success: false, error: 'Full name is required.' };
    }
    if (!customerEmail || !customerEmail.includes('@')) {
      return { success: false, error: 'A valid email address is required.' };
    }
    const cleanMobile = customerMobile.replace(/\D/g, '');
    if (cleanMobile.length < 10) {
      return { success: false, error: 'A valid 10-digit Indian mobile number is required for Cash on Delivery verification.' };
    }
    if (!shippingAddress.houseNumber || !shippingAddress.street || !shippingAddress.city || !shippingAddress.state) {
      return { success: false, error: 'Complete delivery address is required.' };
    }
    const cleanPin = shippingAddress.pincode.replace(/\D/g, '');
    if (cleanPin.length !== 6) {
      return { success: false, error: 'A valid 6-digit Indian postal PIN code is required.' };
    }
    if (cart.length === 0) {
      return { success: false, error: 'Your shopping bag is empty.' };
    }

    const randomDigits = Math.floor(100000 + Math.random() * 900000);
    const orderNumber = `KROMA-COD-${randomDigits}`;

    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + 4);
    const expectedDelivery = deliveryDate.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });

    const orderItems = cart.map((item) => ({
      productId: item.product.id,
      name: item.product.name,
      image: item.product.images[0],
      size: item.size,
      color: item.color,
      unitPrice: item.unitPrice,
      quantity: item.quantity,
      totalPrice: item.unitPrice * item.quantity,
    }));

    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      orderNumber,
      createdAt: new Date().toISOString(),
      customerName: customerName.trim(),
      customerEmail: customerEmail.trim().toLowerCase(),
      customerMobile: cleanMobile,
      shippingAddress: {
        houseNumber: shippingAddress.houseNumber.trim(),
        street: shippingAddress.street.trim(),
        city: shippingAddress.city.trim(),
        state: shippingAddress.state.trim(),
        pincode: cleanPin,
        landmark: shippingAddress.landmark?.trim()
      },
      items: orderItems,
      subtotal,
      discountAmount,
      couponCode: appliedCoupon?.code,
      deliveryFee,
      totalAmount: grandTotal,
      paymentMethod: 'CASH_ON_DELIVERY',
      paymentStatus: 'Payment Pending',
      orderStatus: 'Confirmed',
      trackingNumber: `KRM-EXPRESS-${randomDigits}`,
      expectedDelivery,
      notes: notes || 'Cash on Delivery. Please collect cash upon doorstep delivery.',
    };

    // Supabase Sync if configured
    if (isSupabaseConfigured && supabase) {
      try {
        const { data: dbOrder, error: orderErr } = await supabase
          .from('orders')
          .insert({
            order_number: orderNumber,
            user_id: user?.id || null,
            customer_name: newOrder.customerName,
            customer_email: newOrder.customerEmail,
            customer_mobile: newOrder.customerMobile,
            shipping_house_no: newOrder.shippingAddress.houseNumber,
            shipping_street: newOrder.shippingAddress.street,
            shipping_city: newOrder.shippingAddress.city,
            shipping_state: newOrder.shippingAddress.state,
            shipping_pincode: newOrder.shippingAddress.pincode,
            subtotal: newOrder.subtotal,
            discount_amount: newOrder.discountAmount,
            delivery_fee: newOrder.deliveryFee,
            total_amount: newOrder.totalAmount,
            coupon_code: newOrder.couponCode || null,
            payment_method: 'CASH_ON_DELIVERY',
            payment_status: 'Payment Pending',
            order_status: 'Confirmed',
            tracking_number: newOrder.trackingNumber,
            notes: newOrder.notes,
          })
          .select()
          .single();

        if (orderErr) {
          console.error('Supabase order creation error:', orderErr);
        } else if (dbOrder) {
          const itemsToInsert = orderItems.map((item) => ({
            order_id: dbOrder.id,
            product_id: item.productId,
            product_name: item.name,
            product_image: item.image,
            size: item.size,
            color: item.color,
            unit_price: item.unitPrice,
            quantity: item.quantity,
            total_price: item.totalPrice,
          }));

          await supabase.from('order_items').insert(itemsToInsert);
        }
      } catch (err) {
        console.warn('Supabase COD sync warning:', err);
      }
    }

    setOrders((prev) => [newOrder, ...prev]);

    // Decrement inventory stock
    setProducts((prev) =>
      prev.map((p) => {
        const itemOrdered = orderItems.find((oi) => oi.productId === p.id);
        if (itemOrdered) {
          const newStock = Math.max(0, p.stockCount - itemOrdered.quantity);
          return { ...p, stockCount: newStock, inStock: newStock > 0 };
        }
        return p;
      })
    );

    saveAddress({
      fullName: newOrder.customerName,
      mobile: newOrder.customerMobile,
      houseNumber: newOrder.shippingAddress.houseNumber,
      street: newOrder.shippingAddress.street,
      city: newOrder.shippingAddress.city,
      state: newOrder.shippingAddress.state,
      pincode: newOrder.shippingAddress.pincode,
      landmark: newOrder.shippingAddress.landmark,
      isDefault: true,
    });

    clearCart();
    return { success: true, orderId: orderNumber };
  };

  const getOrderById = (orderIdOrNumber: string) => {
    const q = orderIdOrNumber.trim().toUpperCase();
    return orders.find(
      (o) => o.orderNumber.toUpperCase() === q || o.id === orderIdOrNumber
    );
  };

  const getOrdersForCustomer = (emailOrMobile: string) => {
    const q = emailOrMobile.trim().toLowerCase();
    return orders.filter(
      (o) =>
        o.customerEmail.toLowerCase() === q ||
        o.customerMobile.replace(/\D/g, '') === q.replace(/\D/g, '')
    );
  };

  const updateOrderStatus = async (orderNumber: string, status: OrderStatus): Promise<boolean> => {
    setOrders((prev) =>
      prev.map((o) => (o.orderNumber === orderNumber ? { ...o, orderStatus: status } : o))
    );

    if (isSupabaseConfigured && supabase) {
      try {
        await supabase
          .from('orders')
          .update({ order_status: status, updated_at: new Date().toISOString() })
          .eq('order_number', orderNumber);
      } catch (e) {
        console.warn('Supabase status update notice:', e);
      }
    }

    showToast(`Order ${orderNumber} updated to ${status}`, 'success');
    return true;
  };

  const updatePaymentStatus = async (orderNumber: string, status: PaymentStatus): Promise<boolean> => {
    setOrders((prev) =>
      prev.map((o) => (o.orderNumber === orderNumber ? { ...o, paymentStatus: status } : o))
    );

    if (isSupabaseConfigured && supabase) {
      try {
        await supabase
          .from('orders')
          .update({ payment_status: status, updated_at: new Date().toISOString() })
          .eq('order_number', orderNumber);
      } catch (e) {
        console.warn('Supabase payment status update notice:', e);
      }
    }

    showToast(`Order ${orderNumber} payment status updated to "${status}"`, 'success');
    return true;
  };

  // Product Management (Admin)
  const addProduct = (product: Product) => {
    setProducts((prev) => [product, ...prev]);
    showToast(`Product "${product.name}" added to catalog.`, 'success');
  };

  const updateProduct = (id: string, updated: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updated } : p))
    );
    showToast('Product updated successfully.', 'success');
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    showToast('Product removed from catalog.', 'info');
  };

  // Campaign Management (Admin)
  const addCampaign = (campaign: Campaign) => {
    setCampaigns((prev) => [...prev, campaign]);
    showToast(`Campaign "${campaign.title}" added to homepage.`, 'success');
  };

  const updateCampaign = (id: string, updated: Partial<Campaign>) => {
    setCampaigns((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...updated } : c))
    );
    showToast('Campaign banner updated.', 'success');
  };

  const deleteCampaign = (id: string) => {
    setCampaigns((prev) => prev.filter((c) => c.id !== id));
    showToast('Campaign banner removed.', 'info');
  };

  const reorderCampaigns = (reordered: Campaign[]) => {
    setCampaigns(reordered);
    showToast('Homepage campaign order updated.', 'success');
  };

  // Ticker Messages Management (Admin)
  const addTickerMessage = (msg: TickerMessage) => {
    setTickerMessages((prev) => [...prev, msg]);
    showToast('Promotional ticker message added.', 'success');
  };

  const updateTickerMessage = (id: string, updated: Partial<TickerMessage>) => {
    setTickerMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, ...updated } : m))
    );
    showToast('Promotional ticker message updated.', 'success');
  };

  const deleteTickerMessage = (id: string) => {
    setTickerMessages((prev) => prev.filter((m) => m.id !== id));
    showToast('Promotional ticker message deleted.', 'info');
  };

  // Customer Reviews Management
  const addReview = (review: ProductReview) => {
    setReviews((prev) => [review, ...prev]);
    showToast('Thank you! Your review has been submitted for approval.', 'success');
  };

  const approveReview = (id: string) => {
    setReviews((prev) =>
      prev.map((r) => (r.id === id ? { ...r, isApproved: true } : r))
    );
    showToast('Review approved and published.', 'success');
  };

  const rejectReview = (id: string) => {
    setReviews((prev) =>
      prev.map((r) => (r.id === id ? { ...r, isApproved: false } : r))
    );
    showToast('Review rejected.', 'info');
  };

  // Authentication Handlers
  const login = async (email: string, password = ''): Promise<{ success: boolean; error?: string }> => {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      return { success: false, error: 'Please enter a valid email address.' };
    }

    const isAdmin = cleanEmail.includes('admin') || cleanEmail === 'atelier@kroma.in' || cleanEmail === 'admin@kroma.in';

    if (isSupabaseConfigured && supabase) {
      try {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: cleanEmail,
          password: password || 'KromaSecure2026!',
        });
        if (error) {
          console.warn('Supabase sign-in note:', error.message);
        } else if (data.user) {
          const profile: UserProfile = {
            id: data.user.id,
            email: cleanEmail,
            fullName: data.user.user_metadata?.full_name || 'KROMA Customer',
            mobile: data.user.user_metadata?.mobile || '',
            role: isAdmin ? 'admin' : 'customer',
            createdAt: new Date().toISOString(),
          };
          setUser(profile);
          showToast(`Welcome back, ${profile.fullName}!`, 'success');
          return { success: true };
        }
      } catch (e) {
        console.warn('Supabase auth catch:', e);
      }
    }

    const profile: UserProfile = {
      id: `usr-${Date.now()}`,
      email: cleanEmail,
      fullName: cleanEmail.split('@')[0].toUpperCase(),
      mobile: '9876543210',
      role: isAdmin ? 'admin' : 'customer',
      createdAt: new Date().toISOString(),
    };

    setUser(profile);
    showToast(`Welcome to KROMA, ${profile.fullName}!`, 'success');
    return { success: true };
  };

  const register = async (data: { email: string; password?: string; fullName: string; mobile: string }): Promise<{ success: boolean; error?: string }> => {
    const cleanEmail = data.email.trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      return { success: false, error: 'A valid email is required.' };
    }
    if (!data.fullName || !data.fullName.trim()) {
      return { success: false, error: 'Full name is required.' };
    }

    const isAdmin = cleanEmail.includes('admin');

    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.auth.signUp({
          email: cleanEmail,
          password: data.password || 'KromaSecure2026!',
          options: {
            data: {
              full_name: data.fullName,
              mobile: data.mobile,
            },
          },
        });
      } catch (e) {
        console.warn('Supabase signup notice:', e);
      }
    }

    const profile: UserProfile = {
      id: `usr-${Date.now()}`,
      email: cleanEmail,
      fullName: data.fullName.trim(),
      mobile: data.mobile.trim(),
      role: isAdmin ? 'admin' : 'customer',
      createdAt: new Date().toISOString(),
    };

    setUser(profile);
    showToast(`Account created. Welcome to KROMA, ${profile.fullName}!`, 'success');
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    if (isSupabaseConfigured && supabase) {
      supabase.auth.signOut().catch(() => {});
    }
    showToast('Signed out of KROMA account.', 'info');
  };

  const updateProfile = (data: Partial<UserProfile>) => {
    if (user) {
      setUser({ ...user, ...data });
      showToast('Profile updated successfully.', 'success');
    }
  };

  const saveAddress = (address: CustomerAddress) => {
    setSavedAddresses((prev) => {
      const filtered = prev.filter(
        (a) =>
          !(
            a.houseNumber === address.houseNumber &&
            a.pincode === address.pincode
          )
      );
      return [address, ...filtered];
    });
  };

  return (
    <StoreContext.Provider
      value={{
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
        cart,
        cartCount,
        subtotal,
        discountAmount,
        deliveryFee,
        grandTotal,
        appliedCoupon,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        applyCoupon,
        removeCoupon,
        coupons,
        addCoupon,
        updateCoupon,
        deleteCoupon,
        wishlist,
        toggleWishlist,
        isInWishlist,
        moveWishlistToCart,
        orders,
        placeCashOnDeliveryOrder,
        getOrderById,
        getOrdersForCustomer,
        updateOrderStatus,
        updatePaymentStatus,
        reviews,
        addReview,
        approveReview,
        rejectReview,
        user,
        login,
        register,
        logout,
        updateProfile,
        savedAddresses,
        saveAddress,
        isCartOpen,
        setIsCartOpen,
        isSearchOpen,
        setIsSearchOpen,
        isWishlistOpen,
        setIsWishlistOpen,
        quickViewProduct,
        setQuickViewProduct,
        isSizeGuideOpen,
        setIsSizeGuideOpen,
        toast,
        showToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
