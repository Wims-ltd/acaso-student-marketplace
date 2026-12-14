export type Level = 100 | 200 | 300 | 400 | 500;
export const LEVELS: Level[] = [100, 200, 300, 400, 500];
export type Condition = "Brand new" | "Like new" | "Good" | "Fair";
export const CONDITIONS: Condition[] = ["Brand new", "Like new", "Good", "Fair"];
export const CATEGORIES = ["Chair", "Bed", "Book", "Electronics", "Kitchen", "Lighting"] as const;
export type Category = (typeof CATEGORIES)[number];
export const INSTITUTIONS = [
  "University of Lagos",
  "University of Ibadan",
  "Obafemi Awolowo University",
  "Covenant University",
] as const;
export const ALL_INSTITUTIONS = "All Institutions";

export interface Student {
  id: string;
  fullName: string;
  email: string;
  password: string;
  institution: string;
  course: string;
  level: Level;
  verified: boolean;
  avatar?: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  category: Category;
  price: number;
  condition: Condition;
  image: string;
  sellerId: string;
  /** Academic levels that may buy; empty = every level */
  levels: Level[];
  /** Seller's institution only, or every institution */
  availability: "own" | "all";
  createdAt: string;
}

export interface CartItem { productId: string; qty: number }
export type OrderStatus = "Processing" | "Ready for pickup" | "Delivered";
export interface Order {
  id: string;
  buyerId: string;
  items: { productId: string; name: string; price: number; qty: number; image: string }[];
  total: number;
  status: OrderStatus;
  createdAt: string;
}
