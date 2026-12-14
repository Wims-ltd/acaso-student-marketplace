import { createFileRoute, Link } from "@tanstack/react-router";
import { ReceiptText } from "lucide-react";
import { RequireUser, Screen, TopBar } from "@/components/acaso/ui";
import { useStore } from "@/lib/store";
import { naira } from "@/lib/eligibility";
import { imgSrc } from "@/lib/images";

export const Route = createFileRoute("/orders/")({
  head: () => ({ meta: [{ title: "Orders — Acaso" }, { name: "description", content: "Acaso student marketplace." }, { property: "og:title", content: "Orders — Acaso" }, { property: "og:description", content: "Buy and sell with verified students." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: () => <RequireUser><Orders /></RequireUser>,
});

function StatusBadge({ status }: { status: string }) {
  return <span className={"shrink-0 rounded-full px-3 py-1 text-xs " + (status === "Delivered" ? "bg-accent text-accent-foreground" : "bg-surface text-foreground")}>{status}</span>;
}

function Orders() {
  const { user, orders } = useStore();
  const mine = orders.filter((o) => o.buyerId === user?.id);
  return (
    <Screen nav>
      <TopBar title="Orders" />
      {!mine.length && <div className="pt-10 text-center text-muted-foreground"><ReceiptText className="mx-auto size-10 text-primary" /><p className="mt-4">No orders yet.</p></div>}
      <div className="space-y-3">
        {mine.map((o) => (
          <Link key={o.id} to="/orders/$orderId" params={{ orderId: o.id }} className="flex items-center gap-3 rounded-[2rem] bg-card p-3">
            <img src={imgSrc(o.items[0]?.image ?? "")} alt="" className="size-16 shrink-0 rounded-2xl bg-surface object-contain mix-blend-multiply" />
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium">{o.items[0]?.name}{o.items.length > 1 ? ` +${o.items.length - 1} more` : ""}</p>
              <p className="text-sm text-muted-foreground">{o.id} · {new Date(o.createdAt).toLocaleDateString("en-NG")}</p>
              <p className="text-sm font-semibold text-primary">{naira(o.total)}</p>
            </div>
            <StatusBadge status={o.status} />
          </Link>
        ))}
      </div>
    </Screen>
  );
}
