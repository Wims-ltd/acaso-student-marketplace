import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { BadgeCheck, GraduationCap, School, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { Avatar, Notice, PrimaryButton, ProductImage, RequireUser, Screen, TopBar } from "@/components/acaso/ui";
import { useStore } from "@/lib/store";
import { canPurchase, naira } from "@/lib/eligibility";

export const Route = createFileRoute("/product/$id")({
  head: () => ({ meta: [{ title: "Product — Acaso" }, { name: "description", content: "Acaso student marketplace." }, { property: "og:title", content: "Product — Acaso" }, { property: "og:description", content: "Buy and sell with verified students." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: () => <RequireUser><ProductPage /></RequireUser>,
});

function ProductPage() {
  const { id } = Route.useParams();
  const { user, products, students, cart, addToCart } = useStore();
  const navigate = useNavigate();
  const p = products.find((x) => x.id === id);
  if (!user) return null;
  if (!p) return <Screen><TopBar title="Not found" /><p className="text-center text-muted-foreground">This item no longer exists.</p></Screen>;
  const seller = students.find((s) => s.id === p.sellerId);
  const elig = canPurchase(user, p, seller);
  const inCart = cart.some((c) => c.productId === p.id);

  return (
    <Screen>
      <TopBar title="Details" right={<Link to="/cart" aria-label="Cart" className="grid size-14 place-items-center rounded-full bg-card text-primary"><ShoppingBag className="size-6" /></Link>} />
      <div className="rounded-[2.5rem] bg-card p-6"><ProductImage product={p} /></div>
      <div className="mt-5 flex items-start justify-between gap-3">
        <h1 className="min-w-0 text-2xl font-medium">{p.name}</h1>
        <span className="shrink-0 rounded-full bg-accent px-4 py-1.5 text-sm text-accent-foreground">{p.condition}</span>
      </div>
      <p className="mt-1 text-3xl font-semibold text-primary">{naira(p.price)}</p>
      <p className="mt-4 leading-relaxed text-muted-foreground">{p.description}</p>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <div className="rounded-3xl bg-card p-4"><School className="size-5 text-primary" /><p className="mt-2 text-xs text-muted-foreground">Available to</p><p className="text-sm font-medium">{p.availability === "all" ? "All institutions" : seller?.institution}</p></div>
        <div className="rounded-3xl bg-card p-4"><GraduationCap className="size-5 text-primary" /><p className="mt-2 text-xs text-muted-foreground">Academic level</p><p className="text-sm font-medium">{p.levels.length ? p.levels.map((l) => l + "L").join(", ") : "All levels"}</p></div>
      </div>

      {seller && (
        <div className="mt-3 flex items-center gap-3 rounded-3xl bg-card p-4">
          <Avatar name={seller.fullName} className="size-12 text-base" />
          <div className="min-w-0 flex-1">
            <p className="flex items-center gap-1 font-medium">{seller.fullName}{seller.verified && <BadgeCheck className="size-4 text-primary" />}</p>
            <p className="truncate text-sm text-muted-foreground">{seller.course} · {seller.level}L · {seller.institution}</p>
          </div>
        </div>
      )}

      <div className="mt-5 space-y-3">
        {!elig.ok && <Notice><p className="font-medium">You can't buy this item</p><p>{elig.reason}</p></Notice>}
        <div className="flex gap-3">
          <PrimaryButton variant="outline" disabled={!elig.ok} onClick={() => { addToCart(p.id); toast.success("Added to cart"); }}>{inCart ? "Add another" : "Add to Cart"}</PrimaryButton>
          <PrimaryButton disabled={!elig.ok} onClick={() => { if (!inCart) addToCart(p.id); void navigate({ to: "/cart" }); }}>Buy now</PrimaryButton>
        </div>
      </div>
    </Screen>
  );
}
