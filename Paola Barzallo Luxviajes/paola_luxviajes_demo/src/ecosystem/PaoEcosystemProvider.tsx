import { useEffect, useMemo, useState, type ReactNode } from "react";

import { AuthModal } from "./AuthModal";
import { CartDrawer } from "./CartDrawer";
import { demoUser, type DemoUser } from "./data";
import {
  PaoEcosystemContext,
  type AuthMode,
  type CartItem,
  type PaoEcosystemValue,
} from "./store";

import "@/styles/ecosystem.css";

const CART_KEY = "pao-demo-cart";
const USER_KEY = "pao-demo-user";

function readCart(): CartItem[] {
  try {
    const stored = window.sessionStorage.getItem(CART_KEY);
    return stored ? (JSON.parse(stored) as CartItem[]) : [];
  } catch {
    return [];
  }
}

function readUser(): DemoUser | null {
  try {
    const stored = window.sessionStorage.getItem(USER_KEY);
    return stored ? (JSON.parse(stored) as DemoUser) : null;
  } catch {
    return null;
  }
}

type PaoEcosystemProviderProps = {
  children: ReactNode;
};

export function PaoEcosystemProvider({ children }: PaoEcosystemProviderProps) {
  const [cart, setCart] = useState<CartItem[]>(readCart);
  const [user, setUser] = useState<DemoUser | null>(readUser);
  const [cartOpen, setCartOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<AuthMode>("login");

  useEffect(() => {
    window.sessionStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    if (user) {
      window.sessionStorage.setItem(USER_KEY, JSON.stringify(user));
    } else {
      window.sessionStorage.removeItem(USER_KEY);
    }
  }, [user]);

  const addToCart = (item: CartItem) => {
    setCart((current) => {
      const exists = current.some(
        (entry) => entry.id === item.id && entry.kind === item.kind
      );
      if (exists) return current;
      const next = [...current, item];
      window.sessionStorage.setItem(CART_KEY, JSON.stringify(next));
      return next;
    });
  };

  const removeCartItem = (id: string) => {
    setCart((current) => current.filter((item) => item.id !== id));
  };

  const updateCartItem = (id: string, patch: Partial<CartItem>) => {
    setCart((current) =>
      current.map((item) =>
        item.id === id
          ? { ...item, ...patch, meta: { ...item.meta, ...patch.meta } }
          : item
      )
    );
  };

  const clearCart = () => setCart([]);

  const openAuth = (mode: AuthMode = "login") => {
    setAuthMode(mode);
    setAuthOpen(true);
  };

  const loginDemo = (email?: string) => {
    setUser({
      ...demoUser,
      email: email?.trim() || demoUser.email,
    });
    setAuthOpen(false);
  };

  const logout = () => setUser(null);

  const value = useMemo<PaoEcosystemValue>(
    () => ({
      cart,
      user,
      cartOpen,
      authOpen,
      authMode,
      cartCount: cart.length,
      cartSubtotal: cart.reduce((total, item) => total + (item.price ?? 0), 0),
      addToCart,
      removeCartItem,
      updateCartItem,
      clearCart,
      openCart: () => setCartOpen(true),
      closeCart: () => setCartOpen(false),
      openAuth,
      closeAuth: () => setAuthOpen(false),
      setAuthMode,
      loginDemo,
      logout,
    }),
    [authMode, authOpen, cart, cartOpen, user]
  );

  return (
    <PaoEcosystemContext.Provider value={value}>
      {children}
      <AuthModal />
      <CartDrawer />
    </PaoEcosystemContext.Provider>
  );
}
