import type { Product, Student } from "./types";

export type Eligibility = { ok: true } | { ok: false; reason: string };

/** Core marketplace rule: who may buy a listing. */
export function canPurchase(buyer: Student, product: Product, seller: Student | undefined): Eligibility {
  if (seller && seller.id === buyer.id) return { ok: false, reason: "This is your own listing." };
  const sellerInst = seller?.institution ?? "";
  if (product.availability === "own" && sellerInst !== buyer.institution) {
    return {
      ok: false,
      reason: `This item is only available to students of ${sellerInst}. The seller has not opened it to all institutions.`,
    };
  }
  if (product.levels.length > 0 && !product.levels.includes(buyer.level)) {
    return {
      ok: false,
      reason: `This item is meant for ${product.levels.map((l) => `${l}L`).join(", ")} students. You are in ${buyer.level}L.`,
    };
  }
  return { ok: true };
}

export function canPublish(user: Student): Eligibility {
  return user.verified
    ? { ok: true }
    : { ok: false, reason: "Only verified students can publish listings. Verify your student status from your profile." };
}

export const naira = (n: number) => "₦" + n.toLocaleString("en-NG");
