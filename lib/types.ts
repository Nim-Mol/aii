export type Audience = "staff" | "leadership" | "people-supported";

export interface Package {
  slug: string;
  name: string;
  audience: Audience;
  summary: string;
  description: string;
  price_cents: number;
  price_note: string;
  sessions: number;
  duration: string;
  formats: string[];
  includes: string[];
  outcomes: string[];
  featured: boolean;
}

export interface Article {
  slug: string;
  title: string;
  summary: string;
  topic: string;
  read_minutes: number;
  published_at: string; // YYYY-MM-DD
  body: string[];
}

export const AUDIENCES: Record<Audience, { label: string; blurb: string }> = {
  "people-supported": { label: "Training for people with a physical or intellectual disability", blurb: "Accessible courses taught by specialist trainers, in groups or one to one." },
  staff: { label: "Training for support staff", blurb: "So the people around each participant can back up what they learn." },
  leadership: { label: "For organisations", blurb: "Policy, referrals and a yearly training plan for everyone you support." },
};

export const TOPICS: Record<string, string> = {
  toys: "Aids and equipment",
  support: "Support practice",
  health: "Health and the body",
  rights: "Rights and consent",
};

export const formatPrice = (cents: number) =>
  new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(cents / 100);

export const formatDate = (iso: string) =>
  new Date(iso + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
