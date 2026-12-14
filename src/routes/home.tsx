import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Bell, Plus, Search, SlidersHorizontal, Sparkles, X } from "lucide-react";
import { toast } from "sonner";
import { Avatar, CircleButton, Pill, ProductCard, ProductImage, RequireUser, Screen } from "@/components/acaso/ui";
import { useStore } from "@/lib/store";
import { canPurchase } from "@/lib/eligibility";
import { CATEGORIES } from "@/lib/types";

export const Route = createFileRoute("/home")({
  head: () => ({ meta: [{ title: "Home — Acaso" }, { name: "description", content: "Acaso student marketplace." }, { property: "og:title", content: "Home — Acaso" }, { property: "og:description", content: "Buy and sell with verified students." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: () => <RequireUser><Home /></RequireUser>,
});

function Home() {
  const { user, products, students, addToCart } = useStore();
  const [cat, setCat] = useState<string>("All");
  const [q, setQ] = useState("");
  const [searching, setSearching] = useState(false);
  const [eligibleOnly, setEligibleOnly] = useState(false);
  if (!user) return null;
  const sellerOf = (id: string) => students.find((s) => s.id === id);
  const visible = products.filter((p) =>
    (cat === "All" || p.category === cat) &&
    (!q || (p.name + p.description).toLowerCase().includes(q.toLowerCase())) &&
    (!eligibleOnly || canPurchase(user, p, sellerOf(p.sellerId)).ok));
  const recommended = products.filter((p) => p.sellerId !== user.id && canPurchase(user, p, sellerOf(p.sellerId)).ok).slice(0, 6);
  const add = (id: string) => {
    const p = products.find((x) => x.id === id);
    if (!p) return;
    const e = canPurchase(user, p, sellerOf(p.sellerId));
    if (!e.ok) { toast.error("Not eligible", { description: e.reason }); return; }
    addToCart(id); toast.success("Added to cart");
  };

  return (
    <Screen nav>
      <header className="flex items-center gap-3">
        <Link to="/profile"><Avatar name={user.fullName} /></Link>
        <h1 className="min-w-0 flex-1 truncate text-3xl">Hi {user.fullName.split(" ")[0]}</h1>
        <CircleButton aria-label="Search" onClick={() => setSearching((v) => !v)}>{searching ? <X className="size-7" /> : <Search className="size-7" />}</CircleButton>
        <Link to="/notifications" aria-label="Notifications" className="grid size-14 place-items-center rounded-full bg-primary text-primary-foreground"><Bell className="size-7" /></Link>
      </header>

      {searching && (
        <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search chairs, books, gadgets…" className="mt-5 h-14 w-full rounded-full bg-card px-6 outline-hidden ring-primary focus:ring-2" />
      )}

      <div className="mt-5 grid grid-cols-2 gap-3">
        <Link to="/assistant" className="flex items-center gap-3 rounded-full bg-card p-2 pr-4"><span className="grid size-10 place-items-center rounded-full bg-accent text-primary"><Sparkles className="size-5" /></span><span className="text-sm">Ask assistant</span></Link>
        <Link to="/sell" className="flex items-center gap-3 rounded-full bg-primary p-2 pr-4 text-primary-foreground"><span className="grid size-10 place-items-center rounded-full bg-card text-primary"><Plus className="size-5" /></span><span className="text-sm">Sell an item</span></Link>
      </div>

      {!q && cat === "All" && recommended.length > 0 && (
        <section className="mt-7">
          <h2 className="text-2xl">Recommended for you</h2>
          <div className="-mx-5 mt-3 flex gap-3 overflow-x-auto px-5 pb-1">
            {recommended.map((p) => (
              <Link key={p.id} to="/product/$id" params={{ id: p.id }} className="w-36 shrink-0 rounded-[1.75rem] bg-card p-2">
                <RecImg id={p.id} />
                <p className="truncate px-1 text-xs">{p.name}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <h2 className="mt-7 text-3xl">Categories</h2>
      <div className="-mx-5 mt-4 flex gap-3 overflow-x-auto px-5 pb-1">
        <CircleButton aria-label="Only items I can buy" active={eligibleOnly} onClick={() => setEligibleOnly((v) => !v)}><SlidersHorizontal className="size-6" /></CircleButton>
        {["All", ...CATEGORIES].map((c) => <Pill key={c} active={cat === c} onClick={() => setCat(c)}>{c}</Pill>)}
      </div>
      {eligibleOnly && <p className="mt-2 text-sm text-primary">Showing only items you're eligible to buy</p>}

      <div className="mt-5 grid grid-cols-2 gap-3">
        {visible.map((p) => <ProductCard key={p.id} product={p} onAdd={() => add(p.id)} />)}
      </div>
      {visible.length === 0 && <p className="mt-10 text-center text-muted-foreground">No items found.</p>}
    </Screen>
  );
}

function RecImg({ id }: { id: string }) {
  const { products } = useStore();
  const p = products.find((x) => x.id === id);
  return p ? <ProductImage product={p} /> : null;
}
