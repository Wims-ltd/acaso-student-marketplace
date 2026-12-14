import armchair from "@/assets/products/armchair.jpg.asset.json";
import bed from "@/assets/products/bed.jpg.asset.json";
import book from "@/assets/products/book.jpg.asset.json";
import calc from "@/assets/products/calc.jpg.asset.json";
import fan from "@/assets/products/fan.jpg.asset.json";
import kettle from "@/assets/products/kettle.jpg.asset.json";
import lamp from "@/assets/products/lamp.jpg.asset.json";
import laptop from "@/assets/products/laptop.jpg.asset.json";
import woodchair from "@/assets/products/woodchair.jpg.asset.json";

const MAP: Record<string, string> = {
  armchair: armchair.url, bed: bed.url, book: book.url, calc: calc.url, fan: fan.url,
  kettle: kettle.url, lamp: lamp.url, laptop: laptop.url, woodchair: woodchair.url,
};
/** Sample products use a key; uploaded listings store a URL (later: Supabase Storage public URL). */
export const imgSrc = (image: string) => MAP[image] ?? image;
