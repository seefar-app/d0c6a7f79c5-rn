import { create } from 'zustand';
import { Product, Order, Conversation, CartItem, Notification, User, Review } from '@/types';

interface StoreState {
  // User
  user: User | null;
  isAuthenticated: boolean;
  
  // Products
  products: Product[];
  featuredProducts: Product[];
  searchQuery: string;
  selectedCategory: string | null;
  favorites: string[];
  
  // Cart
  cart: CartItem[];
  
  // Orders
  orders: Order[];
  activeOrder: Order | null;
  
  // Messages
  conversations: Conversation[];
  unreadMessages: number;
  
  // Notifications
  notifications: Notification[];
  unreadNotifications: number;
  
  // UI State
  isLoading: boolean;
  
  // Actions
  setUser: (user: User | null) => void;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  
  setProducts: (products: Product[]) => void;
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (category: string | null) => void;
  toggleFavorite: (productId: string) => void;
  
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  
  createOrder: (order: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>) => Order;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  
  markNotificationRead: (notificationId: string) => void;
  markAllNotificationsRead: () => void;
}

// Mock data
const mockUser: User = {
  id: 'user-1',
  email: 'alex.morgan@email.com',
  phone: '+1 555-0123',
  name: 'Alex Morgan',
  avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
  role: 'both',
  verified: true,
  createdAt: new Date('2023-06-15'),
  location: {
    city: 'San Francisco',
    country: 'USA',
    lat: 37.7749,
    lng: -122.4194,
  },
  bio: 'Passionate about finding unique items and sharing great deals!',
  rating: 4.9,
  totalSales: 47,
  totalPurchases: 23,
};

const mockProducts: Product[] = [
  {
    id: 'prod-1',
    sellerId: 'seller-1',
    sellerName: 'Sarah Chen',
    sellerAvatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    sellerVerified: true,
    sellerRating: 4.9,
    title: 'Premium Wireless Headphones',
    description: 'High-quality wireless headphones with noise cancellation. Perfect condition, only used a few times. Comes with original box and all accessories.',
    price: 189,
    originalPrice: 299,
    category: 'electronics',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800',
    ],
    condition: 'like-new',
    location: { city: 'San Francisco', country: 'USA' },
    stock: 1,
    status: 'active',
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-10'),
    views: 234,
    favorites: 45,
    tags: ['audio', 'wireless', 'premium'],
  },
  {
    id: 'prod-2',
    sellerId: 'seller-2',
    sellerName: 'Mike Johnson',
    sellerAvatar: 'https://randomuser.me/api/portraits/men/22.jpg',
    sellerVerified: true,
    sellerRating: 4.7,
    title: 'Vintage Leather Watch',
    description: 'Beautiful vintage-style leather watch with automatic movement. Swiss-made, excellent condition.',
    price: 275,
    originalPrice: 350,
    category: 'fashion',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800',
    ],
    condition: 'good',
    location: { city: 'New York', country: 'USA' },
    stock: 1,
    status: 'active',
    createdAt: new Date('2024-01-08'),
    updatedAt: new Date('2024-01-08'),
    views: 189,
    favorites: 32,
    tags: ['watch', 'vintage', 'leather'],
  },
  {
    id: 'prod-3',
    sellerId: 'seller-3',
    sellerName: 'Emma Wilson',
    sellerAvatar: 'https://randomuser.me/api/portraits/women/28.jpg',
    sellerVerified: false,
    sellerRating: 4.5,
    title: 'Running Sneakers - Limited Edition',
    description: 'Brand new limited edition running sneakers. Never worn, still in box. Size US 10.',
    price: 145,
    category: 'sports',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800',
    ],
    condition: 'new',
    location: { city: 'Los Angeles', country: 'USA' },
    stock: 1,
    status: 'active',
    createdAt: new Date('2024-01-12'),
    updatedAt: new Date('2024-01-12'),
    views: 312,
    favorites: 67,
    tags: ['sneakers', 'running', 'limited'],
  },
  {
    id: 'prod-4',
    sellerId: 'seller-4',
    sellerName: 'David Park',
    sellerAvatar: 'https://randomuser.me/api/portraits/men/45.jpg',
    sellerVerified: true,
    sellerRating: 4.8,
    title: 'Smart Home Speaker',
    description: 'Voice-controlled smart speaker with excellent sound quality. Works with Alexa and Google Assistant.',
    price: 89,
    originalPrice: 129,
    category: 'electronics',
    images: [
      'https://images.unsplash.com/photo-1543512214-318c7553f230?w=800',
    ],
    condition: 'like-new',
    location: { city: 'Seattle', country: 'USA' },
    stock: 2,
    status: 'active',
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-05'),
    views: 156,
    favorites: 28,
    tags: ['smart home', 'speaker', 'voice'],
  },
  {
    id: 'prod-5',
    sellerId: 'seller-5',
    sellerName: 'Lisa Thompson',
    sellerAvatar: 'https://randomuser.me/api/portraits/women/55.jpg',
    sellerVerified: true,
    sellerRating: 5.0,
    title: 'Designer Handbag - Authentic',
    description: 'Authentic designer handbag in excellent condition. Includes certificate of authenticity and dust bag.',
    price: 450,
    originalPrice: 750,
    category: 'fashion',
    images: [
      'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=800',
    ],
    condition: 'good',
    location: { city: 'Miami', country: 'USA' },
    stock: 1,
    status: 'active',
    createdAt: new Date('2024-01-09'),
    updatedAt: new Date('2024-01-09'),
    views: 445,
    favorites: 89,
    tags: ['designer', 'handbag', 'luxury'],
  },
  {
    id: 'prod-6',
    sellerId: 'seller-1',
    sellerName: 'Sarah Chen',
    sellerAvatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    sellerVerified: true,
    sellerRating: 4.9,
    title: 'Mechanical Keyboard RGB',
    description: 'Gaming mechanical keyboard with customizable RGB lighting. Cherry MX Blue switches.',
    price: 125,
    category: 'electronics',
    images: [
      'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=800',
    ],
    condition: 'new',
    location: { city: 'San Francisco', country: 'USA' },
    stock: 3,
    status: 'active',
    createdAt: new Date('2024-01-11'),
    updatedAt: new Date('2024-01-11'),
    views: 278,
    favorites: 51,
    tags: ['keyboard', 'gaming', 'rgb'],
  },
  {
    id: 'prod-7',
    sellerId: 'seller-6',
    sellerName: 'James Rodriguez',
    sellerAvatar: 'https://randomuser.me/api/portraits/men/67.jpg',
    sellerVerified: false,
    sellerRating: 4.3,
    title: 'Yoga Mat Premium',
    description: 'Extra thick yoga mat with carrying strap. Non-slip surface, perfect for all types of yoga.',
    price: 45,
    category: 'sports',
    images: [
      'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800',
    ],
    condition: 'new',
    location: { city: 'Denver', country: 'USA' },
    stock: 5,
    status: 'active',
    createdAt: new Date('2024-01-13'),
    updatedAt: new Date('2024-01-13'),
    views: 89,
    favorites: 15,
    tags: ['yoga', 'fitness', 'mat'],
  },
  {
    id: 'prod-8',
    sellerId: 'seller-7',
    sellerName: 'Anna Kowalski',
    sellerAvatar: 'https://randomuser.me/api/portraits/women/33.jpg',
    sellerVerified: true,
    sellerRating: 4.6,
    title: 'Vintage Camera - Film',
    description: 'Classic film camera in working condition. Great for photography enthusiasts.',
    price: 199,
    category: 'electronics',
    images: [
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800',
    ],
    condition: 'good',
    location: { city: 'Chicago', country: 'USA' },
    stock: 1,
    status: 'active',
    createdAt: new Date('2024-01-07'),
    updatedAt: new Date('2024-01-07'),
    views: 167,
    favorites: 38,
    tags: ['camera', 'vintage', 'film'],
  },
];

const mockConversations: Conversation[] = [
  {
    id: 'conv-1',
    participants: ['user-1', 'seller-1'],
    participantNames: ['Alex Morgan', 'Sarah Chen'],
    participantAvatars: [
      'https://randomuser.me/api/portraits/men/32.jpg',
      'https://randomuser.me/api/portraits/women/44.jpg',
    ],
    lastMessage: 'Is the keyboard still available?',
    lastMessageTime: new Date('2024-01-13T14:30:00'),
    unreadCount: 2,
    productId: 'prod-6',
    productTitle: 'Mechanical Keyboard RGB',
    productImage: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=400',
  },
  {
    id: 'conv-2',
    participants: ['user-1', 'seller-5'],
    participantNames: ['Alex Morgan', 'Lisa Thompson'],
    participantAvatars: [
      'https://randomuser.me/api/portraits/men/32.jpg',
      'https://randomuser.me/api/portraits/women/55.jpg',
    ],
    lastMessage: 'Thank you for your purchase! Will ship tomorrow.',
    lastMessageTime: new Date('2024-01-12T10:15:00'),
    unreadCount: 0,
    productId: 'prod-5',
    productTitle: 'Designer Handbag - Authentic',
    productImage: 'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=400',
  },
];

const mockOrders: Order[] = [
  {
    id: 'order-1',
    buyerId: 'user-1',
    sellerId: 'seller-5',
    productId: 'prod-5',
    product: mockProducts[4],
    quantity: 1,
    totalPrice: 465,
    status: 'shipped',
    paymentMethod: 'card',
    shippingAddress: {
      id: 'addr-1',
      name: 'Alex Morgan',
      street: '123 Market Street',
      city: 'San Francisco',
      state: 'CA',
      zipCode: '94102',
      country: 'USA',
      phone: '+1 555-0123',
      isDefault: true,
    },
    trackingNumber: 'TRK123456789',
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-12'),
    estimatedDelivery: new Date('2024-01-17'),
  },
];

const mockNotifications: Notification[] = [
  {
    id: 'notif-1',
    userId: 'user-1',
    type: 'order',
    title: 'Order Shipped! 📦',
    body: 'Your Designer Handbag order has been shipped.',
    read: false,
    createdAt: new Date('2024-01-12T10:00:00'),
  },
  {
    id: 'notif-2',
    userId: 'user-1',
    type: 'message',
    title: 'New Message',
    body: 'Sarah Chen sent you a message about Mechanical Keyboard.',
    read: false,
    createdAt: new Date('2024-01-13T14:30:00'),
  },
  {
    id: 'notif-3',
    userId: 'user-1',
    type: 'promotion',
    title: 'Flash Sale! ⚡',
    body: '50% off on Electronics today only!',
    read: true,
    createdAt: new Date('2024-01-11T09:00:00'),
  },
];

export const useStore = create<StoreState>((set, get) => ({
  // Initial state
  user: null,
  isAuthenticated: false,
  products: mockProducts,
  featuredProducts: mockProducts.slice(0, 4),
  searchQuery: '',
  selectedCategory: null,
  favorites: ['prod-1', 'prod-3'],
  cart: [],
  orders: mockOrders,
  activeOrder: null,
  conversations: mockConversations,
  unreadMessages: 2,
  notifications: mockNotifications,
  unreadNotifications: 2,
  isLoading: false,

  // Actions
  setUser: (user) => set({ user, isAuthenticated: !!user }),
  
  login: async (email, password) => {
    set({ isLoading: true });
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    set({ user: mockUser, isAuthenticated: true, isLoading: false });
    return true;
  },
  
  logout: () => set({ user: null, isAuthenticated: false, cart: [] }),
  
  setProducts: (products) => set({ products }),
  
  setSearchQuery: (query) => set({ searchQuery: query }),
  
  setSelectedCategory: (category) => set({ selectedCategory: category }),
  
  toggleFavorite: (productId) => {
    const { favorites } = get();
    if (favorites.includes(productId)) {
      set({ favorites: favorites.filter(id => id !== productId) });
    } else {
      set({ favorites: [...favorites, productId] });
    }
  },
  
  addToCart: (product, quantity = 1) => {
    const { cart } = get();
    const existingItem = cart.find(item => item.productId === product.id);
    
    if (existingItem) {
      set({
        cart: cart.map(item =>
          item.productId === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        ),
      });
    } else {
      set({
        cart: [...cart, { productId: product.id, product, quantity }],
      });
    }
  },
  
  removeFromCart: (productId) => {
    const { cart } = get();
    set({ cart: cart.filter(item => item.productId !== productId) });
  },
  
  updateCartQuantity: (productId, quantity) => {
    const { cart } = get();
    if (quantity <= 0) {
      set({ cart: cart.filter(item => item.productId !== productId) });
    } else {
      set({
        cart: cart.map(item =>
          item.productId === productId ? { ...item, quantity } : item
        ),
      });
    }
  },
  
  clearCart: () => set({ cart: [] }),
  
  createOrder: (orderData) => {
    const { orders } = get();
    const newOrder: Order = {
      ...orderData,
      id: `order-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    set({ orders: [newOrder, ...orders], activeOrder: newOrder });
    return newOrder;
  },
  
  updateOrderStatus: (orderId, status) => {
    const { orders } = get();
    set({
      orders: orders.map(order =>
        order.id === orderId
          ? { ...order, status, updatedAt: new Date() }
          : order
      ),
    });
  },
  
  markNotificationRead: (notificationId) => {
    const { notifications, unreadNotifications } = get();
    const notification = notifications.find(n => n.id === notificationId);
    if (notification && !notification.read) {
      set({
        notifications: notifications.map(n =>
          n.id === notificationId ? { ...n, read: true } : n
        ),
        unreadNotifications: Math.max(0, unreadNotifications - 1),
      });
    }
  },
  
  markAllNotificationsRead: () => {
    const { notifications } = get();
    set({
      notifications: notifications.map(n => ({ ...n, read: true })),
      unreadNotifications: 0,
    });
  },
}));