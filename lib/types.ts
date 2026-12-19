export type Mood = "solo" | "together" | "curious" | "slow";
export type Shape = "pebble" | "wave" | "orb" | "arch" | "drop" | "ribbon";

export interface Product {
  slug: string;
  name: string;
  discreet_name: string;
  tagline: string;
  description: string;
  category: string;
  moods: Mood[];
  price_cents: number;
  palette: [string, string];
  shape: Shape;
  materials: string;
  features: string[];
  stock: number;
  featured: boolean;
  rating: number;
}

export const MOODS: { id: Mood; label: string; blurb: string }[] = [
  { id: "solo", label: "Solo", blurb: "Time that's entirely yours." },
  { id: "together", label: "Together", blurb: "Made to be shared." },
  { id: "curious", label: "Curious", blurb: "Gentle first steps into something new." },
  { id: "slow", label: "Slow", blurb: "Unhurried, sensory, ritual." },
];

export const CATEGORIES: Record<string, string> = {
  vibrators: "Vibrators",
  massagers: "Massagers",
  couples: "For couples",
  wellness: "Wellness",
  play: "Play",
  sets: "Gift sets",
};

export const formatPrice = (cents: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(cents / 100);
