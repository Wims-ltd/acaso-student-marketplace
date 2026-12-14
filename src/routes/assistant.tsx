import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Send, Sparkles } from "lucide-react";
import { ProductImage, RequireUser, Screen, TopBar } from "@/components/acaso/ui";
import { useStore } from "@/lib/store";
import { askAssistant } from "@/lib/assistant";
import { naira } from "@/lib/eligibility";

export const Route = createFileRoute("/assistant")({
  head: () => ({ meta: [{ title: "Shopping assistant — Acaso" }, { name: "description", content: "Acaso student marketplace." }, { property: "og:title", content: "Shopping assistant — Acaso" }, { property: "og:description", content: "Buy and sell with verified students." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: () => <RequireUser><Assistant /></RequireUser>,
});

interface Msg { role: "user" | "assistant"; text: string; productIds?: string[] }
const SUGGESTIONS = ["Something to study at night", "Chairs under 20k", "Books for 200 level", "A laptop for coding"];

function Assistant() {
  const { user, products, students } = useStore();
  const [msgs, setMsgs] = useState<Msg[]>([{ role: "assistant", text: "Hi! Tell me what you need and your budget, and I'll find items you're eligible to buy." }]);
  const [input, setInput] = useState("");
  if (!user) return null;
  const send = (text: string) => {
    const t = text.trim(); if (!t) return;
    const r = askAssistant(t, products, students, user);
    setMsgs((m) => [...m, { role: "user", text: t }, { role: "assistant", text: r.text, productIds: r.productIds }]);
    setInput("");
  };
  return (
    <Screen className="flex flex-col pb-28">
      <TopBar title="Assistant" right={<span className="grid size-14 place-items-center rounded-full bg-primary text-primary-foreground"><Sparkles className="size-6" /></span>} />
      <div className="flex-1 space-y-3">
        {msgs.map((m, i) => (
          <div key={i} className={m.role === "user" ? "flex justify-end" : ""}>
            <div className={"max-w-[85%] rounded-3xl px-4 py-3 text-sm " + (m.role === "user" ? "bg-primary text-primary-foreground" : "bg-card")}>{m.text}</div>
            {m.productIds && m.productIds.length > 0 && (
              <div className="-mx-5 mt-2 flex gap-3 overflow-x-auto px-5 pb-1">
                {m.productIds.map((id) => { const p = products.find((x) => x.id === id); return p && (
                  <Link key={id} to="/product/$id" params={{ id }} className="w-40 shrink-0 rounded-[1.75rem] bg-card p-2">
                    <ProductImage product={p} />
                    <p className="truncate px-1 text-xs">{p.name}</p>
                    <p className="px-1 text-sm font-semibold text-primary">{naira(p.price)}</p>
                  </Link>); })}
              </div>
            )}
          </div>
        ))}
        {msgs.length === 1 && <div className="flex flex-wrap gap-2 pt-2">{SUGGESTIONS.map((s) => <button key={s} onClick={() => send(s)} className="rounded-full bg-card px-4 py-2 text-sm text-primary">{s}</button>)}</div>}
      </div>
      <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="fixed inset-x-0 bottom-5 mx-auto flex w-[calc(100%-2.5rem)] max-w-[400px] gap-2 rounded-full bg-card p-2 shadow-lg">
        <input value={input} onChange={(e) => setInput(e.target.value)} maxLength={300} placeholder="Ask for anything…" className="min-w-0 flex-1 bg-transparent px-4 outline-hidden" />
        <button aria-label="Send" className="grid size-12 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground"><Send className="size-5" /></button>
      </form>
    </Screen>
  );
}
