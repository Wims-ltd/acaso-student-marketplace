import { createFileRoute } from "@tanstack/react-router";
import { Bell, Package, ShieldCheck, Tag } from "lucide-react";
import { RequireUser, Screen, TopBar } from "@/components/acaso/ui";

export const Route = createFileRoute("/notifications")({
  head: () => ({ meta: [{ title: "Notifications — Acaso" }, { name: "description", content: "Acaso student marketplace." }, { property: "og:title", content: "Notifications — Acaso" }, { property: "og:description", content: "Buy and sell with verified students." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: () => <RequireUser><Notifications /></RequireUser>,
});

const ITEMS = [
  { icon: Tag, title: "Price drop", body: "Used Laptop 8GB RAM is now ₦185,000.", time: "2h ago" },
  { icon: Package, title: "Order update", body: "Your LED Desk Lamp was delivered.", time: "Yesterday" },
  { icon: ShieldCheck, title: "Stay safe", body: "Meet sellers in public campus spots like the library or cafeteria.", time: "2 days ago" },
  { icon: Bell, title: "Welcome to Acaso", body: "Start browsing deals from students at your institution.", time: "1 week ago" },
];

function Notifications() {
  return (
    <Screen nav>
      <TopBar title="Notifications" />
      <div className="space-y-3">
        {ITEMS.map(({ icon: Icon, title, body, time }) => (
          <div key={title} className="flex gap-4 rounded-3xl bg-card p-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-accent text-primary"><Icon className="size-6" /></span>
            <div className="min-w-0"><p className="font-medium">{title}</p><p className="text-sm text-muted-foreground">{body}</p><p className="mt-1 text-xs text-muted-foreground">{time}</p></div>
          </div>
        ))}
      </div>
    </Screen>
  );
}
