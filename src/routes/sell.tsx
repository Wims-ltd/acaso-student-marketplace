import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ImagePlus, ShieldAlert } from "lucide-react";
import { toast } from "sonner";
import { Field, Notice, PrimaryButton, RequireUser, Screen, Select, TopBar } from "@/components/acaso/ui";
import { useStore } from "@/lib/store";
import { canPublish } from "@/lib/eligibility";
import { CATEGORIES, CONDITIONS, LEVELS, type Category, type Condition, type Level } from "@/lib/types";

export const Route = createFileRoute("/sell")({
  head: () => ({ meta: [{ title: "Sell an item — Acaso" }, { name: "description", content: "Acaso student marketplace." }, { property: "og:title", content: "Sell an item — Acaso" }, { property: "og:description", content: "Buy and sell with verified students." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: () => <RequireUser><Sell /></RequireUser>,
});

function Sell() {
  const { user, addProduct } = useStore();
  const navigate = useNavigate();
  const [image, setImage] = useState<string>("");
  const [f, setF] = useState({ name: "", description: "", category: "Chair" as Category, price: "", condition: "Good" as Condition, levels: [] as Level[], availability: "own" as "own" | "all" });
  const [error, setError] = useState<string | null>(null);
  if (!user) return null;
  const allowed = canPublish(user);

  const onFile = (file: File | undefined) => {
    if (!file) return;
    if (file.size > 3_000_000) return setError("Image must be under 3 MB.");
    // Demo: stored as a data URL. With Supabase, upload to a storage bucket and keep the public URL.
    const r = new FileReader(); r.onload = () => setImage(String(r.result)); r.readAsDataURL(file);
  };
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const price = Number(f.price);
    if (!image) return setError("Please upload a product photo.");
    if (!f.name.trim() || !f.description.trim()) return setError("Name and description are required.");
    if (!Number.isFinite(price) || price <= 0) return setError("Enter a valid price.");
    addProduct({ name: f.name.trim(), description: f.description.trim(), category: f.category, price, condition: f.condition, image, levels: f.levels, availability: f.availability });
    toast.success("Listing published"); void navigate({ to: "/profile" });
  };

  if (!allowed.ok) return (
    <Screen nav>
      <TopBar title="Sell an item" />
      <div className="pt-6 text-center">
        <div className="mx-auto grid size-24 place-items-center rounded-full bg-destructive/10 text-destructive"><ShieldAlert className="size-10" /></div>
        <h2 className="mt-6 text-2xl font-medium">Verification required</h2>
        <p className="mt-2 text-muted-foreground">{allowed.reason}</p>
        <Link to="/profile" className="mt-8 flex h-14 items-center justify-center rounded-full bg-primary text-primary-foreground">Go to profile</Link>
      </div>
    </Screen>
  );

  return (
    <Screen>
      <TopBar title="Sell an item" />
      <form onSubmit={submit} className="space-y-4">
        <label className="grid aspect-[4/3] cursor-pointer place-items-center overflow-hidden rounded-[2.25rem] bg-card">
          {image ? <img src={image} alt="Preview" className="h-full w-full object-contain" /> : <span className="flex flex-col items-center gap-2 text-muted-foreground"><ImagePlus className="size-10 text-primary" />Upload product photo</span>}
          <input type="file" accept="image/*" className="sr-only" onChange={(e) => onFile(e.target.files?.[0])} />
        </label>
        <Field label="Product name" value={f.name} maxLength={80} onChange={(e) => setF({ ...f, name: e.target.value })} />
        <label className="block"><span className="mb-2 block text-sm text-muted-foreground">Description</span>
          <textarea value={f.description} maxLength={600} rows={4} onChange={(e) => setF({ ...f, description: e.target.value })} className="w-full rounded-3xl bg-card p-5 outline-hidden ring-primary focus:ring-2" /></label>
        <div className="grid grid-cols-2 gap-3">
          <Select label="Category" value={f.category} onChange={(v) => setF({ ...f, category: v as Category })} options={CATEGORIES.map((c) => ({ value: c, label: c }))} />
          <Select label="Condition" value={f.condition} onChange={(v) => setF({ ...f, condition: v as Condition })} options={CONDITIONS.map((c) => ({ value: c, label: c }))} />
        </div>
        <Field label="Price (₦)" type="number" inputMode="numeric" min={1} value={f.price} onChange={(e) => setF({ ...f, price: e.target.value })} />
        <div>
          <span className="mb-2 block text-sm text-muted-foreground">Intended academic level (none selected = all levels)</span>
          <div className="flex gap-2">{LEVELS.map((l) => { const on = f.levels.includes(l); return (
            <button type="button" key={l} onClick={() => setF({ ...f, levels: on ? f.levels.filter((x) => x !== l) : [...f.levels, l] })} className={"h-12 flex-1 rounded-full text-sm " + (on ? "bg-primary text-primary-foreground" : "bg-card")}>{l}</button>); })}</div>
        </div>
        <div>
          <span className="mb-2 block text-sm text-muted-foreground">Institution availability</span>
          <div className="grid grid-cols-2 gap-2">
            {([["own", "My institution only"], ["all", "All Institutions"]] as const).map(([v, label]) => (
              <button type="button" key={v} onClick={() => setF({ ...f, availability: v })} className={"h-12 rounded-full text-sm " + (f.availability === v ? "bg-primary text-primary-foreground" : "bg-card")}>{label}</button>
            ))}
          </div>
          <p className="mt-2 pl-2 text-xs text-muted-foreground">{f.availability === "own" ? `Only ${user.institution} students can buy.` : "Students from any institution can buy."}</p>
        </div>
        {error && <Notice>{error}</Notice>}
        <PrimaryButton type="submit">Publish listing</PrimaryButton>
      </form>
    </Screen>
  );
}
