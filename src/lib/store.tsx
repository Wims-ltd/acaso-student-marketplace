import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { SAMPLE_ORDERS, SAMPLE_PRODUCTS, SAMPLE_STUDENTS } from "./data";
import type { CartItem, Order, Product, Student } from "./types";

/**
 * Demo data layer. Every action here maps 1:1 to a future Supabase call
 * (auth.signUp / signInWithPassword, products / orders tables, storage upload).
 */
interface State { students: Student[]; products: Product[]; orders: Order[]; cart: CartItem[]; userId: string | null }
const initial: State = { students: SAMPLE_STUDENTS, products: SAMPLE_PRODUCTS, orders: SAMPLE_ORDERS, cart: [], userId: null };
const KEY = "acaso-demo-v1";

interface Store extends State {
  user: Student | null;
  ready: boolean;
  login: (email: string, password: string) => string | null;
  register: (s: Omit<Student, "id" | "verified">) => string | null;
  updateUser: (patch: Partial<Student>) => void;
  logout: () => void;
  addProduct: (p: Omit<Product, "id" | "createdAt" | "sellerId">) => void;
  addToCart: (productId: string) => void;
  setQty: (productId: string, qty: number) => void;
  checkout: () => Order | null;
}

const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [s, setS] = useState<State>(initial);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try { const raw = localStorage.getItem(KEY); if (raw) setS(JSON.parse(raw) as State); } catch { /* ignore */ }
    setReady(true);
  }, []);
  useEffect(() => { if (ready) localStorage.setItem(KEY, JSON.stringify(s)); }, [s, ready]);

  const user = s.students.find((x) => x.id === s.userId) ?? null;
  const store: Store = {
    ...s, user, ready,
    login: (email, password) => {
      const u = s.students.find((x) => x.email.toLowerCase() === email.trim().toLowerCase());
      if (!u || u.password !== password) return "Incorrect email or password.";
      setS({ ...s, userId: u.id, cart: [] });
      return null;
    },
    register: (data) => {
      if (s.students.some((x) => x.email.toLowerCase() === data.email.toLowerCase())) return "An account with this email already exists.";
      const id = "u" + Date.now();
      const verified = /\.edu(\.ng)?$/i.test(data.email.split("@")[1] ?? "");
      setS({ ...s, students: [...s.students, { ...data, id, verified }], userId: id, cart: [] });
      return null;
    },
    updateUser: (patch) => setS({ ...s, students: s.students.map((x) => (x.id === s.userId ? { ...x, ...patch } : x)) }),
    logout: () => setS({ ...s, userId: null, cart: [] }),
    addProduct: (p) => { if (!user) return; setS({ ...s, products: [{ ...p, id: "p" + Date.now(), sellerId: user.id, createdAt: new Date().toISOString() }, ...s.products] }); },
    addToCart: (productId) => {
      const ex = s.cart.find((c) => c.productId === productId);
      setS({ ...s, cart: ex ? s.cart.map((c) => (c.productId === productId ? { ...c, qty: c.qty + 1 } : c)) : [...s.cart, { productId, qty: 1 }] });
    },
    setQty: (productId, qty) => setS({ ...s, cart: qty <= 0 ? s.cart.filter((c) => c.productId !== productId) : s.cart.map((c) => (c.productId === productId ? { ...c, qty } : c)) }),
    checkout: () => {
      if (!user || s.cart.length === 0) return null;
      const items = s.cart.flatMap((c) => { const p = s.products.find((x) => x.id === c.productId); return p ? [{ productId: p.id, name: p.name, price: p.price, qty: c.qty, image: p.image }] : []; });
      const order: Order = { id: "ACS-" + String(Date.now()).slice(-5), buyerId: user.id, items, total: items.reduce((a, i) => a + i.price * i.qty, 0) + 200, status: "Processing", createdAt: new Date().toISOString() };
      setS({ ...s, orders: [order, ...s.orders], cart: [] });
      return order;
    },
  };
  return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}

export function useStore() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useStore outside StoreProvider");
  return v;
}
