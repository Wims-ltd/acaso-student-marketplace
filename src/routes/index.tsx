import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { ShoppingBag } from "lucide-react";
import { Screen } from "@/components/acaso/ui";
import { useStore } from "@/lib/store";
import { imgSrc } from "@/lib/images";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Welcome — Acaso" }, { name: "description", content: "Acaso student marketplace." }, { property: "og:title", content: "Welcome — Acaso" }, { property: "og:description", content: "Buy and sell with verified students." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Welcome,
});

function Welcome() {
  const { user, ready } = useStore();
  const navigate = useNavigate();
  useEffect(() => { if (ready && user) void navigate({ to: "/home" }); }, [ready, user, navigate]);
  return (
    <Screen className="flex flex-col">
      <div className="flex items-center gap-2 text-primary"><ShoppingBag className="size-7" /><span className="text-2xl font-semibold">acaso</span></div>
      <div className="relative my-8 grid grid-cols-2 gap-3">
        {["armchair", "book", "lamp", "laptop"].map((k) => (
          <div key={k} className="rounded-[2.25rem] bg-card p-3"><img src={imgSrc(k)} alt="" className="aspect-square w-full object-contain mix-blend-multiply" /></div>
        ))}
      </div>
      <h1 className="text-4xl font-medium leading-tight">Campus deals,<br /><span className="text-primary">from students</span> like you.</h1>
      <p className="mt-3 text-muted-foreground">Buy and sell second-hand furniture, books and gadgets with verified students at your institution.</p>
      <div className="mt-8 space-y-3">
        <Link to="/register" className="flex h-14 items-center justify-center rounded-full bg-primary text-base font-medium text-primary-foreground">Create student account</Link>
        <Link to="/login" className="flex h-14 items-center justify-center rounded-full bg-card text-base font-medium">I already have an account</Link>
      </div>
    </Screen>
  );
}
