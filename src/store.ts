import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, User } from './types';

interface AppState {
  cart: CartItem[];
  user: User | null;
  isCartOpen: boolean;
  isSidebarOpen: boolean;
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  setUser: (user: User | null) => void;
  toggleCart: (isOpen?: boolean) => void;
  toggleSidebar: (isOpen?: boolean) => void;
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      cart: [],
      user: null,
      isCartOpen: false,
      isSidebarOpen: false,
      addToCart: (item) =>
        set((state) => {
          const existingItem = state.cart.find((i) => i.id === item.id);
          if (existingItem) {
            return {
              cart: state.cart.map((i) =>
                i.id === item.id ? { ...i, quantity: i.quantity + item.quantity } : i
              ),
              isCartOpen: true,
            };
          }
          return { cart: [...state.cart, item], isCartOpen: true };
        }),
      removeFromCart: (id) =>
        set((state) => ({
          cart: state.cart.filter((i) => i.id !== id),
        })),
      updateQuantity: (id, quantity) =>
        set((state) => ({
          cart: state.cart.map((i) => (i.id === id ? { ...i, quantity } : i)),
        })),
      clearCart: () => set({ cart: [] }),
      setUser: (user) => set({ user }),
      toggleCart: (isOpen) =>
        set((state) => ({ isCartOpen: isOpen !== undefined ? isOpen : !state.isCartOpen })),
      toggleSidebar: (isOpen) =>
        set((state) => ({ isSidebarOpen: isOpen !== undefined ? isOpen : !state.isSidebarOpen })),
    }),
    {
      name: 'jde-storage',
      partialize: (state) => ({ cart: state.cart, user: state.user }),
    }
  )
);
