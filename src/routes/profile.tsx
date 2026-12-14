import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { BadgeCheck, LogOut, Plus, ShieldAlert } from "lucide-react";
import { toast } from "sonner";
import { Avatar, Field, PrimaryButton, ProductImage, RequireUser, Screen, Select, TopBar } from "@/components/acaso/ui";
import { useStore } from "@/lib/store";
import { naira } from "@/lib/eligibility";
import { INSTITUTIONS, LEVELS, type Level } from "@/lib/types";

export const Route = createFileRoute("/profile")({
  head: () => ({ meta: [{ title: "Profile — Acaso" }, { name: "description", content: "Acaso student marketplace." }, { property: "og:title", content: "Profile — Acaso" }, { property: "og:description", content: "Buy and sell with verified students." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: () => <RequireUser><Profile /></RequireUser>,
});

function Profile() {
  const { user, products, orders, updateUser, logout } = useStore();
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [f, setF] = useState(user ? { fullName: user.fullName, institution: user.institution, course: user.course, level: user.level } : null);
  if (!user || !f) return null;
  const listings = products.filter((p) => p.sellerId === user.id);
  const myOrders = orders.filter((o) => o.buyerId === user.id);

  return (
    <Screen nav>
      <TopBar title="Profile" />
      <div className="flex flex-col items-center text-center">
        <Avatar name={user.fullName} className="size-24 text-2xl" />
        <h1 className="mt-3 text-2xl font-medium">{user.fullName}</h1>
        <p className="text-sm text-muted-foreground">{user.email}</p>
        <span className={"mt-2 inline-flex items-center gap-1 rounded-full px-3 py-1 text-sm " + (user.verified ? "bg-accent text-accent-foreground" : "bg-destructive/10 text-destructive")}>
          {user.verified ? <BadgeCheck className="size-4" /> : <ShieldAlert className="size-4" />}{user.verified ? "Verified student" : "Unverified"}
        </span>
        {!user.verified && (
          <button onClick={() => { updateUser({ verified: true }); toast.success("Student ID verified (demo)"); }} className="mt-2 text-sm text-primary underline">Verify with student ID (demo)</button>
        )}
      </div>

      <div className="mt-6 grid grid-cols-3 gap-2 text-center">
        {[["Institution", user.institution], ["Level", user.level + "L"], ["Course", user.course]].map(([k, v]) => (
          <div key={k} className="rounded-3xl bg-card p-3"><p className="text-[11px] text-muted-foreground">{k}</p><p className="line-clamp-2 text-sm font-medium">{v}</p></div>
        ))}
      </div>

      <section className="mt-7">
        <div className="flex items-center justify-between"><h2 className="text-xl">My listings ({listings.length})</h2><Link to="/sell" className="flex items-center gap-1 text-sm text-primary"><Plus className="size-4" />New</Link></div>
        <div className="-mx-5 mt-3 flex gap-3 overflow-x-auto px-5 pb-1">
          {listings.map((p) => (
            <Link key={p.id} to="/product/$id" params={{ id: p.id }} className="w-36 shrink-0 rounded-[1.75rem] bg-card p-2"><ProductImage product={p} /><p className="truncate px-1 text-xs">{p.name}</p><p className="px-1 text-sm font-semibold text-primary">{naira(p.price)}</p></Link>
          ))}
          {!listings.length && <p className="text-sm text-muted-foreground">You haven't listed anything yet.</p>}
        </div>
      </section>

      <Link to="/orders" className="mt-5 flex items-center justify-between rounded-full bg-card px-6 py-4"><span>My orders</span><span className="text-primary">{myOrders.length}</span></Link>

      <section className="mt-7">
        <h2 className="text-xl">Account settings</h2>
        {editing ? (
          <form className="mt-3 space-y-3" onSubmit={(e) => { e.preventDefault(); updateUser(f); setEditing(false); toast.success("Profile updated"); }}>
            <Field label="Full name" value={f.fullName} onChange={(e) => setF({ ...f, fullName: e.target.value })} required />
            <Select label="Institution" value={f.institution} onChange={(v) => setF({ ...f, institution: v })} options={INSTITUTIONS.map((i) => ({ value: i, label: i }))} />
            <Field label="Course of study" value={f.course} onChange={(e) => setF({ ...f, course: e.target.value })} required />
            <Select label="Academic level" value={String(f.level)} onChange={(v) => setF({ ...f, level: Number(v) as Level })} options={LEVELS.map((l) => ({ value: String(l), label: l + " Level" }))} />
            <div className="flex gap-3"><PrimaryButton type="button" variant="soft" onClick={() => setEditing(false)}>Cancel</PrimaryButton><PrimaryButton type="submit">Save</PrimaryButton></div>
          </form>
        ) : (
          <div className="mt-3 space-y-3">
            <PrimaryButton variant="soft" onClick={() => setEditing(true)}>Edit student information</PrimaryButton>
            <PrimaryButton variant="outline" onClick={() => { logout(); void navigate({ to: "/" }); }}><span className="inline-flex items-center gap-2"><LogOut className="size-5" />Log out</span></PrimaryButton>
          </div>
        )}
      </section>
    </Screen>
  );
}
