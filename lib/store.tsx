"use client";
import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { PRODUCTS, Product } from "./products";

export const PICKUP_FEE = 100;
export const DELIVERY_FEE = 1500;
export const fmt = (n: number) => "₦" + n.toLocaleString("en-NG");

export type CartItem = { slug: string; qty: number };
export type OrderItem = { slug: string; name: string; qty: number; price: number; rx: boolean };
export type Order = {
  code: string; createdAt: string; name: string; phone: string;
  method: "pickup" | "delivery"; branch: string; window?: string; address?: string;
  items: OrderItem[]; subtotal: number; discount: number; pickupFee: number; deliveryFee: number; total: number;
  promo?: string; prescriptionNote?: string; status: string; collectedAt?: string;
  paymentMethod?: string; paymentStatus?: string; cardLast4?: string;
};
export type Consultation = { id: string; createdAt: string; name: string; phone: string; topic: string; message: string; status: string };
export type ProductOverride = { price?: number; stockHighLevel?: number; stockPlaza?: number };

type Store = {
  cart: CartItem[]; wishlist: string[]; orders: Order[]; consultations: Consultation[];
  overrides: Record<string, ProductOverride>;
  products: Product[];
  addToCart: (slug: string, qty?: number) => void;
  setQty: (slug: string, qty: number) => void;
  removeFromCart: (slug: string) => void;
  clearCart: () => void;
  toggleWishlist: (slug: string) => void;
  addOrder: (o: Order) => void;
  updateOrder: (code: string, patch: Partial<Order>) => void;
  addConsultation: (c: Consultation) => void;
  updateConsultation: (id: string, status: string) => void;
  setOverride: (slug: string, o: ProductOverride) => void;
  cartCount: number;
};
const Ctx = createContext<Store | null>(null);

function load<T>(key: string, fallback: T): T {
  try { const v = localStorage.getItem(key); return v ? (JSON.parse(v) as T) : fallback; } catch { return fallback; }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [consultations, setConsultations] = useState<Consultation[]>([]);
  const [overrides, setOverrides] = useState<Record<string, ProductOverride>>({});
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setCart(load("rovi-cart", [])); setWishlist(load("rovi-wishlist", []));
    setOrders(load("rovi-orders", [])); setConsultations(load("rovi-consultations", []));
    setOverrides(load("rovi-overrides", {})); setReady(true);
  }, []);
  useEffect(() => { if (ready) localStorage.setItem("rovi-cart", JSON.stringify(cart)); }, [cart, ready]);
  useEffect(() => { if (ready) localStorage.setItem("rovi-wishlist", JSON.stringify(wishlist)); }, [wishlist, ready]);
  useEffect(() => { if (ready) localStorage.setItem("rovi-orders", JSON.stringify(orders)); }, [orders, ready]);
  useEffect(() => { if (ready) localStorage.setItem("rovi-consultations", JSON.stringify(consultations)); }, [consultations, ready]);
  useEffect(() => { if (ready) localStorage.setItem("rovi-overrides", JSON.stringify(overrides)); }, [overrides, ready]);

  const products = useMemo(() => PRODUCTS.map(p => ({ ...p, ...(overrides[p.slug] || {}) })), [overrides]);

  const store: Store = {
    cart, wishlist, orders, consultations, overrides, products,
    addToCart: (slug, qty = 1) => setCart(c => { const ex = c.find(i => i.slug === slug); return ex ? c.map(i => i.slug === slug ? { ...i, qty: i.qty + qty } : i) : [...c, { slug, qty }]; }),
    setQty: (slug, qty) => setCart(c => qty <= 0 ? c.filter(i => i.slug !== slug) : c.map(i => i.slug === slug ? { ...i, qty } : i)),
    removeFromCart: slug => setCart(c => c.filter(i => i.slug !== slug)),
    clearCart: () => setCart([]),
    toggleWishlist: slug => setWishlist(w => w.includes(slug) ? w.filter(s => s !== slug) : [...w, slug]),
    addOrder: o => setOrders(os => [o, ...os]),
    updateOrder: (code, patch) => setOrders(os => os.map(o => o.code === code ? { ...o, ...patch } : o)),
    addConsultation: c => setConsultations(cs => [c, ...cs]),
    updateConsultation: (id, status) => setConsultations(cs => cs.map(c => c.id === id ? { ...c, status } : c)),
    setOverride: (slug, o) => setOverrides(ov => ({ ...ov, [slug]: { ...ov[slug], ...o } })),
    cartCount: cart.reduce((a, i) => a + i.qty, 0),
  };
  return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}
export function useStore() { const s = useContext(Ctx); if (!s) throw new Error("store missing"); return s; }

export function totals(cart: CartItem[], products: Product[], promo: string, method: "pickup" | "delivery") {
  const lines = cart.map(i => ({ ...i, product: products.find(p => p.slug === i.slug)! })).filter(l => l.product);
  const subtotal = lines.reduce((a, l) => a + l.product.price * l.qty, 0);
  const discount = promo.trim().toUpperCase() === "ROVI10" ? Math.round(subtotal * 0.1) : 0;
  const deliveryFee = method === "delivery" ? DELIVERY_FEE : 0;
  const total = subtotal - discount + PICKUP_FEE + deliveryFee;
  return { lines, subtotal, discount, pickupFee: PICKUP_FEE, deliveryFee, total };
}
export function makeCode() {
  const chars = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  const part = () => Array.from({ length: 4 }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
  return `ROVI-${part()}-${part()}`;
}
