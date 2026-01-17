// src/store/index.ts
import { create } from 'zustand';
import axios from 'axios';
import { CartItem, Product, User } from '../types';

interface StoreState {
  cart: CartItem[];
  user: User | null;
  searchQuery: string;
  filters: {
    category: string | null;
    priceRange: [number, number];
    occasion: string | null;
  };
  wishlist: string[];
  darkMode: boolean;

  addToCart: (product: Product, quantity?: number, giftWrap?: boolean, personalization?: string) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  setUser: (user: User | null) => void;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  toggleWishlist: (productId: string) => void;
  setSearchQuery: (query: string) => void;
  setFilters: (filters: Partial<StoreState['filters']>) => void;
  toggleDarkMode: () => void;
}

const useStore = create<StoreState>((set) => ({
  cart: [],
  user: null,
  searchQuery: '',
  filters: {
    category: null,
    priceRange: [0, 1000],
    occasion: null,
  },
  wishlist: [],
  darkMode: false,

  addToCart: (product, quantity = 1, giftWrap = false, personalization = '') =>
    set((state) => {
      const existingItem = state.cart.find((item) => item.product.id === product.id);
      if (existingItem) {
        return {
          cart: state.cart.map((item) =>
            item.product.id === product.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          ),
        };
      }
      return {
        cart: [...state.cart, { product, quantity, giftWrap, personalization }],
      };
    }),

  removeFromCart: (productId) =>
    set((state) => ({
      cart: state.cart.filter((item) => item.product.id !== productId),
    })),

  updateQuantity: (productId, quantity) =>
    set((state) => ({
      cart: state.cart.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      ),
    })),

  setUser: (user) => set({ user }),

  login: async (email, password) => {
    try {
      const { data } = await axios.post('http://localhost:3000/login', { email, password });
      set({ user: { id: data.id, name: data.name, email: data.email } });
    } catch {
      throw new Error('Login failed. Please check your credentials.');
    }
  },

  logout: () => {
    set({ user: null });
  },

  toggleWishlist: (productId) =>
    set((state) => ({
      wishlist: state.wishlist.includes(productId)
        ? state.wishlist.filter((id) => id !== productId)
        : [...state.wishlist, productId],
    })),

  setSearchQuery: (searchQuery) => set({ searchQuery }),

  setFilters: (filters) =>
    set((state) => ({
      filters: { ...state.filters, ...filters },
    })),

  toggleDarkMode: () =>
    set((state) => ({
      darkMode: !state.darkMode,
    })),
}));

export default useStore;
