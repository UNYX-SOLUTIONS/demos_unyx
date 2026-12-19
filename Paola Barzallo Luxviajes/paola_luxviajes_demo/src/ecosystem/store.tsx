import { createContext, useContext } from "react";

import type { DemoUser } from "./data";

export type AuthMode = "login" | "register" | "recover" | "activate" | "reset";

export type CartItem = {
  id: string;
  kind: "product" | "advisory";
  title: string;
  subtitle: string;
  price: number | null;
  image?: string;
  meta?: {
    modality?: string;
    date?: string;
    time?: string;
    duration?: string | null;
    advisorySlug?: string;
    advisoryId?: string;
    destination?: string;
    currency?: string;
  };
};

export type PaoEcosystemValue = {
  cart: CartItem[];
  user: DemoUser | null;
  cartOpen: boolean;
  authOpen: boolean;
  authMode: AuthMode;
  cartCount: number;
  cartSubtotal: number;
  addToCart: (item: CartItem) => void;
  removeCartItem: (id: string) => void;
  updateCartItem: (id: string, patch: Partial<CartItem>) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  openAuth: (mode?: AuthMode) => void;
  closeAuth: () => void;
  setAuthMode: (mode: AuthMode) => void;
  loginDemo: (email?: string) => void;
  logout: () => void;
};

export const PaoEcosystemContext = createContext<PaoEcosystemValue | null>(null);

export function usePaoEcosystem() {
  const value = useContext(PaoEcosystemContext);
  if (!value) {
    throw new Error("usePaoEcosystem must be used within PaoEcosystemProvider");
  }
  return value;
}
