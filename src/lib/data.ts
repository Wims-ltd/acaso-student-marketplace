import type { Order, Product, Student } from "./types";

export const DEMO_PASSWORD = "student123";

export const SAMPLE_STUDENTS: Student[] = [
  { id: "u1", fullName: "Godwin Okafor", email: "godwin@unilag.edu.ng", password: DEMO_PASSWORD, institution: "University of Lagos", course: "Computer Science", level: 300, verified: true },
  { id: "u2", fullName: "Amaka Eze", email: "amaka@unilag.edu.ng", password: DEMO_PASSWORD, institution: "University of Lagos", course: "Economics", level: 400, verified: true },
  { id: "u3", fullName: "Tunde Bello", email: "tunde@ui.edu.ng", password: DEMO_PASSWORD, institution: "University of Ibadan", course: "Mechanical Engineering", level: 200, verified: true },
  { id: "u4", fullName: "Zainab Musa", email: "zainab@oauife.edu.ng", password: DEMO_PASSWORD, institution: "Obafemi Awolowo University", course: "Law", level: 100, verified: false },
];

const d = (n: number) => new Date(Date.UTC(2026, 11, n)).toISOString();

export const SAMPLE_PRODUCTS: Product[] = [
  { id: "p1", name: "Wooden Chairs (Pair)", description: "Two matching wooden chairs, perfect for a shared hostel room. Light wear on one seat.", category: "Chair", price: 20000, condition: "Good", image: "woodchair", sellerId: "u2", levels: [], availability: "own", createdAt: d(10) },
  { id: "p2", name: "Orange Wingback Chair", description: "Statement tufted chair. Moving out after final year, must go.", category: "Chair", price: 45000, condition: "Like new", image: "armchair", sellerId: "u3", levels: [], availability: "all", createdAt: d(9) },
  { id: "p3", name: "Wooden Study Chair", description: "Sturdy wooden chair, great for long study nights.", category: "Chair", price: 12000, condition: "Fair", image: "woodchair", sellerId: "u2", levels: [], availability: "own", createdAt: d(8) },
  { id: "p4", name: "Single Bed Frame + Mattress", description: "Hostel-size single bed with a 6-inch mattress. Pickup on campus only.", category: "Bed", price: 60000, condition: "Good", image: "bed", sellerId: "u2", levels: [], availability: "own", createdAt: d(7) },
  { id: "p5", name: "100L Economics Textbook Bundle", description: "Intro to Economics, Statistics I and Maths for Economists. Some highlighting.", category: "Book", price: 9500, condition: "Good", image: "book", sellerId: "u2", levels: [100], availability: "own", createdAt: d(6) },
  { id: "p6", name: "Engineering Maths (200L)", description: "K.A. Stroud Engineering Mathematics, 7th edition, clean copy.", category: "Book", price: 7000, condition: "Like new", image: "book", sellerId: "u3", levels: [200, 300], availability: "all", createdAt: d(5) },
  { id: "p7", name: "LED Desk Lamp", description: "Rechargeable lamp with 3 brightness levels. Lifesaver during power cuts.", category: "Lighting", price: 8500, condition: "Like new", image: "lamp", sellerId: "u3", levels: [], availability: "all", createdAt: d(4) },
  { id: "p8", name: "Standing Fan", description: "16-inch standing fan, quiet and works perfectly.", category: "Electronics", price: 18000, condition: "Good", image: "fan", sellerId: "u2", levels: [], availability: "own", createdAt: d(3) },
  { id: "p9", name: "Scientific Calculator", description: "Approved for exams. Comes with cover.", category: "Electronics", price: 6500, condition: "Like new", image: "calc", sellerId: "u1", levels: [100, 200], availability: "all", createdAt: d(2) },
  { id: "p10", name: "Used Laptop 8GB RAM", description: "Core i5, 256GB SSD, battery lasts ~3 hrs. Great for coding and assignments.", category: "Electronics", price: 185000, condition: "Good", image: "laptop", sellerId: "u3", levels: [], availability: "all", createdAt: d(1) },
  { id: "p11", name: "Electric Kettle", description: "1.7L stainless kettle. Check hostel rules first!", category: "Kitchen", price: 5500, condition: "Fair", image: "kettle", sellerId: "u2", levels: [], availability: "own", createdAt: d(1) },
];

export const SAMPLE_ORDERS: Order[] = [
  { id: "ACS-10231", buyerId: "u1", items: [{ productId: "p7", name: "LED Desk Lamp", price: 8500, qty: 1, image: "lamp" }], total: 8500, status: "Delivered", createdAt: d(2) },
];
