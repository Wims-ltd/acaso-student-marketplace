import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { RequireUser, Screen, TopBar } from "@/components/acaso/ui";
import { useStore } from "@/lib/store";
import { naira } from "@/lib/eligibility";
import { imgSrc } from "@/lib/images";

export const Route = createFileRoute("/orders/$orderId")({
  head: () => ({ meta: [{ title: "Order — Acaso" }, { name: "description", content: "Acaso student marketplace." }, { property: "og:title", content: "Order — Acaso" }, { property: "og:description", content: "Buy and sell with verified students." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: () => <RequireUser><OrderPage /></RequireUser>,
});

const STEPS = ["Processing", "Ready for pickup", "Delivered"];

function OrderPage() {
  const { orderId } = Route.useParams();
  const { orders } = useStore();
  const o = orders.find((x) => x.id === orderId);
  if (!o) return <Screen><TopBar title="Order" /><p className="text-center text-muted-foreground">Order not found.</p></Screen>;
  const step = STEPS.indexOf(o.status);
  return (
    <Screen nav>
      <TopBar title="Order" />
      <div className="text-center">
        <CheckCircle2 className="mx-auto size-20 text-primary" />
        <h1 className="mt-3 text-2xl font-medium">{o.status === "Processing" ? "Order confirmed!" : "Order " + o.status.toLowerCase()}</h1>
        <p className="text-muted-foreground">Order {o.id}. The seller will contact you to arrange campus pickup.</p>
      </div>
      <div className="mt-6 flex gap-2">{STEPS.map((s, i) => (
        <div key={s} className="flex-1 text-center"><div className={"h-1.5 rounded-full " + (i <= step ? "bg-primary" : "bg-surface")} /><p className="mt-1 text-[11px] text-muted-foreground">{s}</p></div>
      ))}</div>
      <div className="mt-6 space-y-3 rounded-[2rem] bg-card p-4">
        {o.items.map((i) => (
          <div key={i.productId} className="flex items-center gap-3">
            <img src={imgSrc(i.image)} alt="" className="size-14 shrink-0 rounded-2xl bg-surface object-contain mix-blend-multiply" />
            <p className="min-w-0 flex-1 truncate text-sm">{i.qty} × {i.name}</p>
            <span className="text-sm font-medium">{naira(i.price * i.qty)}</span>
          </div>
        ))}
        <div className="flex justify-between border-t pt-3 font-semibold"><span>Total paid</span><span className="text-primary">{naira(o.total)}</span></div>
      </div>
      <Link to="/home" className="mt-6 flex h-14 items-center justify-center rounded-full bg-primary text-primary-foreground">Continue shopping</Link>
    </Screen>
  );
}
