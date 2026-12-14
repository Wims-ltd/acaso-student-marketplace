import { describe, it, expect } from "vitest";
import { canPurchase, canPublish } from "../lib/eligibility";
import type { Product, Student } from "../lib/types";

const s = (o: Partial<Student>): Student => ({ id: "b", fullName: "", email: "", password: "", institution: "University of Lagos", course: "", level: 200, verified: true, ...o });
const seller = s({ id: "s" });
const p = (o: Partial<Product>): Product => ({ id: "p", name: "", description: "", category: "Book", price: 1, condition: "Good", image: "", sellerId: "s", levels: [], availability: "own", createdAt: "", ...o });

describe("purchase rules", () => {
  it("allows same institution by default", () => expect(canPurchase(s({}), p({}), seller).ok).toBe(true));
  it("blocks other institution when seller restricts", () =>
    expect(canPurchase(s({ institution: "University of Ibadan" }), p({}), seller).ok).toBe(false));
  it("allows other institution when seller picks All Institutions", () =>
    expect(canPurchase(s({ institution: "University of Ibadan" }), p({ availability: "all" }), seller).ok).toBe(true));
  it("respects academic level", () => {
    expect(canPurchase(s({ level: 200 }), p({ levels: [100] }), seller).ok).toBe(false);
    expect(canPurchase(s({ level: 100 }), p({ levels: [100] }), seller).ok).toBe(true);
  });
  it("unverified students cannot publish", () => {
    expect(canPublish(s({ verified: false })).ok).toBe(false);
    expect(canPublish(s({})).ok).toBe(true);
  });
});
