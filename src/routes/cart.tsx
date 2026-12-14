import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useState } from "react";
import { Notice, PrimaryButton, ProductImage, RequireUser, Screen, TopBar } from "@/components/acaso/ui";
import { useStore } from "@/lib/store";
import { canPurchase, naira } from "@/lib/eligibility";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [{ title: "Cart — Acaso" }, { name: "description", content: "Acaso student marketplace." }, { property: "og:title", content: "Cart — Acaso" }, { property: "og:description", content: "Buy and sell with verified students." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: () => <RequireUser><Cart /></RequireUser>,
});

const SERVICE_FEE = 200;

function Cart() {
  const { user, cart, products, students, setQty, checkout } = useStore();
  const navigate = useNavigate();
  const [paying, setPaying] = useState(false);
  if (!user) return null;
  const lines = cart.flatMap((c) => { const p = products.find((x) => x.id === c.productId); return p ? [{ ...c, p, elig: canPurchase(user, p, students.find((s) => s.id === p.sellerId)) }] : []; });
  const subtotal = lines.reduce((a, l) => a + l.p.price * l.qty, 0);
  const blocked = lines.some((l) => !l.elig.ok);

  if (!lines.length) return (
    <Screen nav><TopBar title="Cart" />
      <div className="pt-10 text-center"><div className="mx-auto grid size-24 place-items-center rounded-full bg-card text-primary"><ShoppingBag className="size-10" /></div>
        <p className="mt-6 text-xl">Your cart is empty</p>
        <Link to="/home" className="mx-auto mt-6 flex h-14 w-60 items-center justify-center rounded-full bg-primary text-primary-foreground">Browse items</Link></div>
    </Screen>
  );

  return (
    <Screen nav>
      <TopBar title="Cart" />
      <div className="space-y-3">
        {lines.map(({ p, qty, elig }) => (
          <div key={p.id} className="rounded-[2rem] bg-card p-3">
            <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
              <div className="size-24 rounded-3xl bg-surface p-1"><ProductImage product={p} /></div>
              <div className="min-w-0 py-1">
                <p className="truncate font-medium">{p.name}</p>
                <p className="text-sm text-muted-foreground">{p.condition}</p>
                <div className="mt-2 flex items-center justify-between gap-2">
                  <span className="font-semibold text-primary">{naira(p.price)}</span>
                  <div className="flex items-center gap-2">
                    <button aria-label="Decrease" onClick={() => setQty(p.id, qty - 1)} className="grid size-9 place-items-center rounded-full bg-surface">{qty === 1 ? <Trash2 className="size-4" /> : <Minus className="size-4" />}</button>
                    <span className="w-5 text-center">{qty}</span>
                    <button aria-label="Increase" onClick={() => setQty(p.id, qty + 1)} className="grid size-9 place-items-center rounded-full bg-primary text-primary-foreground"><Plus className="size-4" /></button>
                  </div>
                </div>
              </div>
            </div>
            {!elig.ok && <div className="mt-3"><Notice>{elig.reason}</Notice></div>}
          </div>
        ))}
      </div>
      <div className="mt-5 space-y-2 rounded-[2rem] bg-card p-5">
        <p className="mb-2 text-lg font-medium">Order summary</p>
        <Row k={`Items (${lines.reduce((a, l) => a + l.qty, 0)})`} v={naira(subtotal)} />
        <Row k="Service fee" v={naira(SERVICE_FEE)} />
        <Row k="Delivery" v="Campus pickup · Free" />
        <div className="border-t pt-2"><Row k="Total" v={naira(subtotal + SERVICE_FEE)} bold /></div>
      </div>
      <PrimaryButton className="mt-5" disabled={blocked || paying} onClick={() => { setPaying(true); setTimeout(() => { const o = checkout(); if (o) void navigate({ to: "/orders/$orderId", params: { orderId: o.id } }); }, 900); }}>
        {paying ? "Processing payment…" : `Checkout · ${naira(subtotal + SERVICE_FEE)}`}
      </PrimaryButton>
      <p className="mt-2 text-center text-xs text-muted-foreground">{blocked ? "Remove items you're not eligible to buy to continue." : "Simulated payment — no money is charged."}</p>
    </Screen>
  );
}
function Row({ k, v, bold }: { k: string; v: string; bold?: boolean }) {
  return <div className={"flex justify-between gap-3 " + (bold ? "text-lg font-semibold" : "text-sm text-muted-foreground")}><span>{k}</span><span className={bold ? "text-primary" : ""}>{v}</span></div>;
}
