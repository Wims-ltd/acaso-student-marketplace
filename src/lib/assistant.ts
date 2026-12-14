import { canPurchase } from "./eligibility";
import type { Product, Student } from "./types";

export interface AssistantReply { text: string; productIds: string[] }

/**
 * Local keyword assistant. Swap the body for a server function calling the
 * Lovable AI Gateway later; keep the same input/output shape.
 */
export function askAssistant(query: string, products: Product[], students: Student[], user: Student): AssistantReply {
  const q = query.toLowerCase();
  const budget = q.match(/(?:under|below|less than|max)\s*₦?\s*([\d,]+)\s*(k)?/);
  const max = budget?.[1] ? Number(budget[1].replace(/,/g, "")) * (budget[2] ? 1000 : 1) : Infinity;
  const words = q.split(/[^a-z0-9]+/).filter((w) => w.length > 2);
  const synonyms: Record<string, string[]> = { study: ["lamp", "chair", "book", "calculator"], sleep: ["bed"], cook: ["kettle"], hot: ["fan"], read: ["book", "lamp"], code: ["laptop"] };
  const terms = words.flatMap((w) => [w, ...(synonyms[w] ?? [])]);
  const eligible = products.filter((p) => p.price <= max && canPurchase(user, p, students.find((s) => s.id === p.sellerId)).ok);
  const scored = eligible
    .map((p) => ({ p, score: terms.filter((t) => `${p.name} ${p.category} ${p.description}`.toLowerCase().includes(t.replace(/s$/, ""))).length }))
    .filter((x) => x.score > 0 || (terms.length === 0 && max < Infinity))
    .sort((a, b) => b.score - a.score || a.p.price - b.p.price)
    .slice(0, 4);
  const picks = scored.length ? scored : eligible.filter((p) => p.price <= max).slice(0, 3).map((p) => ({ p }));
  if (!picks.length) return { text: "I couldn't find anything you're eligible to buy that matches. Try a different item or a higher budget.", productIds: [] };
  return {
    text: scored.length
      ? `Here ${picks.length === 1 ? "is 1 item" : `are ${picks.length} items`} you can buy${max < Infinity ? ` under ₦${max.toLocaleString("en-NG")}` : ""}:`
      : "I didn't find an exact match, but these popular items are available to you:",
    productIds: picks.map((x) => x.p.id),
  };
}
