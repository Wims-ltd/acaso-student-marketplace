import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { ArrowLeft, Home, ReceiptText, ShoppingBag, User } from "lucide-react";
import { useEffect, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useStore } from "@/lib/store";
import { imgSrc } from "@/lib/images";
import { naira } from "@/lib/eligibility";
import type { Product } from "@/lib/types";

export function Screen({ children, nav = false, className }: { children: ReactNode; nav?: boolean; className?: string }) {
  return (
    <div className="min-h-screen bg-muted/60">
      <div className={cn("relative mx-auto min-h-screen w-full max-w-[440px] bg-background px-5 pt-8", nav ? "pb-32" : "pb-10", className)}>
        {children}
        {nav && <BottomNav />}
      </div>
    </div>
  );
}

/** Redirects to login when no student is signed in. */
export function RequireUser({ children }: { children: ReactNode }) {
  const { user, ready } = useStore();
  const navigate = useNavigate();
  useEffect(() => { if (ready && !user) void navigate({ to: "/login" }); }, [ready, user, navigate]);
  if (!ready || !user) return <Screen><div className="pt-40 text-center text-muted-foreground">Loading…</div></Screen>;
  return <>{children}</>;
}

export function CircleButton({ className, active, children, ...p }: ButtonHTMLAttributes<HTMLButtonElement> & { active?: boolean }) {
  return (
    <button {...p} className={cn("grid size-14 shrink-0 place-items-center rounded-full transition-colors", active ? "bg-primary text-primary-foreground" : "bg-card text-primary", className)}>
      {children}
    </button>
  );
}

export function TopBar({ title, right }: { title: string; right?: ReactNode }) {
  const router = useRouterState();
  const navigate = useNavigate();
  return (
    <div className="mb-6 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3">
      <CircleButton aria-label="Back" onClick={() => (router.location.pathname !== "/" && window.history.length > 1 ? window.history.back() : void navigate({ to: "/home" }))}>
        <ArrowLeft className="size-6" />
      </CircleButton>
      <h1 className="truncate text-center text-xl font-medium">{title}</h1>
      <div className="size-14">{right}</div>
    </div>
  );
}

export function PrimaryButton({ className, variant = "primary", ...p }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "soft" | "outline" }) {
  return (
    <button {...p} className={cn("h-14 w-full rounded-full px-6 text-base font-medium transition-opacity disabled:opacity-50",
      variant === "primary" && "bg-primary text-primary-foreground",
      variant === "soft" && "bg-surface text-foreground",
      variant === "outline" && "border-2 border-primary bg-card text-primary", className)} />
  );
}

export function Field({ label, error, ...p }: InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm text-muted-foreground">{label}</span>
      <input {...p} className="h-14 w-full rounded-full bg-card px-5 text-base outline-hidden ring-primary focus:ring-2" />
      {error && <span className="mt-1 block pl-4 text-sm text-destructive">{error}</span>}
    </label>
  );
}

export function Select({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: { value: string; label: string }[] }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm text-muted-foreground">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="h-14 w-full appearance-none rounded-full bg-card px-5 text-base outline-hidden ring-primary focus:ring-2">
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </label>
  );
}

export function Pill({ active, children, onClick }: { active?: boolean; children: ReactNode; onClick?: () => void }) {
  return (
    <button onClick={onClick} className={cn("h-14 shrink-0 rounded-full px-8 text-base transition-colors", active ? "bg-primary text-primary-foreground" : "bg-card text-foreground")}>
      {children}
    </button>
  );
}

export function ProductImage({ product, className }: { product: Product; className?: string }) {
  return <img src={imgSrc(product.image)} alt={product.name} loading="lazy" className={cn("aspect-square w-full object-contain mix-blend-multiply", className)} />;
}

export function ProductCard({ product, onAdd }: { product: Product; onAdd: () => void }) {
  return (
    <div className="rounded-[2.25rem] bg-card p-3">
      <Link to="/product/$id" params={{ id: product.id }} className="block">
        <ProductImage product={product} className="rounded-3xl" />
        <div className="mt-1 px-2">
          <p className="truncate text-sm font-medium">{product.name}</p>
          <div className="mt-0.5 flex items-center justify-between gap-2">
            <span className="text-base font-semibold text-primary">{naira(product.price)}</span>
            <span className="truncate text-[11px] text-muted-foreground">{product.condition}</span>
          </div>
        </div>
      </Link>
      <div className="mt-3 flex items-center gap-2">
        <button onClick={onAdd} className="flex h-11 min-w-0 flex-1 items-center justify-center gap-2 rounded-full bg-surface text-sm">
          <ShoppingBag className="size-5 shrink-0" /> <span className="truncate">Add to cart</span>
        </button>
        <Link to="/product/$id" params={{ id: product.id }} aria-label="Details" className="grid size-11 shrink-0 place-items-center rounded-full bg-surface">
          <ReceiptText className="size-5" />
        </Link>
      </div>
    </div>
  );
}

export function BottomNav() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const { cart } = useStore();
  const count = cart.reduce((a, c) => a + c.qty, 0);
  const items = [
    { to: "/home", icon: Home, label: "Home" },
    { to: "/profile", icon: User, label: "Profile" },
    { to: "/orders", icon: ReceiptText, label: "Orders" },
    { to: "/cart", icon: ShoppingBag, label: "Cart" },
  ] as const;
  return (
    <nav className="fixed inset-x-0 bottom-5 z-20 mx-auto flex w-fit gap-3 rounded-full border border-card/60 bg-card/60 p-2 shadow-lg backdrop-blur-xl">
      {items.map(({ to, icon: Icon, label }) => {
        const active = path.startsWith(to);
        return (
          <Link key={to} to={to} aria-label={label} className={cn("relative grid size-16 place-items-center rounded-full", active ? "bg-primary text-primary-foreground" : "bg-card text-primary")}>
            <Icon className="size-7" fill={active && to === "/home" ? "currentColor" : "none"} />
            {to === "/cart" && count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 grid size-6 place-items-center rounded-full bg-destructive text-xs text-destructive-foreground">{count}</span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}

export function Avatar({ name, className }: { name: string; className?: string }) {
  const initials = name.split(" ").map((w) => w[0] ?? "").join("").slice(0, 2).toUpperCase();
  return <div className={cn("grid size-16 shrink-0 place-items-center rounded-full bg-accent text-lg font-semibold text-accent-foreground", className)}>{initials}</div>;
}

export function Notice({ tone = "warn", children }: { tone?: "warn" | "ok"; children: ReactNode }) {
  return <div className={cn("rounded-3xl p-4 text-sm", tone === "warn" ? "bg-destructive/10 text-destructive" : "bg-accent text-accent-foreground")}>{children}</div>;
}
