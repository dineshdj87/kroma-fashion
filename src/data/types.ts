export type Gender = 'men' | 'women' | 'unisex';

export interface ProductColor {
  name: string;
  hex: string;
  imageIndex?: number;
}

export interface ProductReview {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  verified: boolean;
  city?: string;
  isApproved?: boolean;
}

export interface Product {
  id: string;
  slug: string;
  sku?: string;
  name: string;
  gender: Gender;
  category: string;
  categorySlug: string;
  collection: string;
  price: number;
  compareAtPrice?: number;
  discountPercent?: number;
  description: string;
  details: string[];
  composition: string;
  fabricCare?: string[];
  fabric?: string;
  fit?: string;
  madeIn: string;
  images: string[];
  colors: ProductColor[];
  sizes: string[];
  isNew?: boolean;
  isBestSeller?: boolean;
  inStock: boolean;
  stockCount: number;
  featured?: boolean;
  rating: number;
  reviewsCount: number;
  reviews?: ProductReview[];
}

export interface CollectionMeta {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  tagline: string;
  editorialImage: string;
  description: string;
  gender?: Gender;
}

export interface Campaign {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  ctaText: string;
  categorySlug: string;
  imageUrl: string;
  desktopImageUrl?: string;
  sortOrder: number;
  isActive: boolean;
  badge?: string;
}

export interface TickerMessage {
  id: string;
  text: string;
  linkUrl?: string;
  isActive: boolean;
}

export interface CartItem {
  id: string; // unique item id based on product.id + size + color
  product: Product;
  size: string;
  color: string;
  quantity: number;
  unitPrice: number;
}

export interface CustomerAddress {
  id?: string;
  fullName: string;
  mobile: string;
  houseNumber: string;
  street: string;
  city: string;
  state: string;
  pincode: string;
  landmark?: string;
  isDefault?: boolean;
}

export type OrderStatus =
  | 'Pending'
  | 'Confirmed'
  | 'Processing'
  | 'Packed'
  | 'Shipped'
  | 'Out for Delivery'
  | 'Delivered'
  | 'Cancelled'
  | 'Returned';

export type PaymentStatus =
  | 'Payment Pending'
  | 'Collected'
  | 'Collection Failed';

export interface OrderItem {
  productId: string;
  name: string;
  image: string;
  size: string;
  color: string;
  unitPrice: number;
  quantity: number;
  totalPrice: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  createdAt: string;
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
  items: OrderItem[];
  subtotal: number;
  discountAmount: number;
  couponCode?: string;
  deliveryFee: number;
  totalAmount: number;
  paymentMethod: 'CASH_ON_DELIVERY';
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
  trackingNumber: string;
  expectedDelivery: string;
  notes?: string;
}

export interface Coupon {
  id?: string;
  code: string;
  discountPercent: number;
  minPurchase: number;
  description: string;
  maxDiscount?: number;
  expiryDate?: string;
  usageLimit?: number;
  isActive?: boolean;
}

export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  mobile: string;
  role: 'customer' | 'admin';
  createdAt: string;
}
