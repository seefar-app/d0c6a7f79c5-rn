export interface User {
  id: string;
  email: string;
  phone?: string;
  name: string;
  avatar: string;
  role: 'buyer' | 'seller' | 'both';
  verified: boolean;
  createdAt: Date;
  location?: {
    city: string;
    country: string;
    lat?: number;
    lng?: number;
  };
  bio?: string;
  rating?: number;
  totalSales?: number;
  totalPurchases?: number;
}

export interface Product {
  id: string;
  sellerId: string;
  sellerName: string;
  sellerAvatar: string;
  sellerVerified: boolean;
  sellerRating: number;
  title: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: ProductCategory;
  images: string[];
  condition: 'new' | 'like-new' | 'good' | 'fair';
  location: {
    city: string;
    country: string;
  };
  stock: number;
  status: 'active' | 'sold' | 'inactive';
  createdAt: Date;
  updatedAt: Date;
  views: number;
  favorites: number;
  tags?: string[];
}

export type ProductCategory = 
  | 'electronics'
  | 'fashion'
  | 'home'
  | 'sports'
  | 'books'
  | 'toys'
  | 'automotive'
  | 'other';

export interface Order {
  id: string;
  buyerId: string;
  sellerId: string;
  productId: string;
  product: Product;
  quantity: number;
  totalPrice: number;
  status: OrderStatus;
  paymentMethod: 'card' | 'paypal' | 'apple_pay' | 'google_pay';
  shippingAddress: Address;
  trackingNumber?: string;
  createdAt: Date;
  updatedAt: Date;
  estimatedDelivery?: Date;
}

export type OrderStatus = 
  | 'pending'
  | 'confirmed'
  | 'shipped'
  | 'in_transit'
  | 'delivered'
  | 'cancelled'
  | 'refunded';

export interface Address {
  id: string;
  name: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  phone: string;
  isDefault: boolean;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  receiverId: string;
  text: string;
  timestamp: Date;
  read: boolean;
  productId?: string;
}

export interface Conversation {
  id: string;
  participants: string[];
  participantNames: string[];
  participantAvatars: string[];
  lastMessage: string;
  lastMessageTime: Date;
  unreadCount: number;
  productId?: string;
  productTitle?: string;
  productImage?: string;
}

export interface Review {
  id: string;
  productId: string;
  orderId: string;
  buyerId: string;
  buyerName: string;
  buyerAvatar: string;
  rating: number;
  text: string;
  timestamp: Date;
  helpful: number;
  images?: string[];
}

export interface Notification {
  id: string;
  userId: string;
  type: 'order' | 'message' | 'review' | 'promotion' | 'system';
  title: string;
  body: string;
  data?: Record<string, unknown>;
  read: boolean;
  createdAt: Date;
}

export interface CartItem {
  productId: string;
  product: Product;
  quantity: number;
}