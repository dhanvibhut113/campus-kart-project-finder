export type Category = "buy-sell" | "rent-borrow" | "lost-found" | "need";

export const PLACES = ["Campus Hostel", "Staff Accommodation", "Off-campus"] as const;
export type Place = (typeof PLACES)[number];

export type ListingIcon = "book" | "bike" | "calculator" | "bottle" | "lamp" | "coat" | "keys" | "card" | "kettle" | "drafter" | "charger" | "cycle-pump";

export interface Listing {
  id: string;
  category: Category;
  tag: string;
  title: string;
  description: string;
  price: string;
  place: Place;
  poster: string;
  role: string;
  posted: string;
  icon: ListingIcon;
  featured?: boolean;
}

export const CATEGORY_INFO: Record<Category, { label: string; blurb: string; to: "/buy-sell" | "/rent-borrow" | "/lost-found" | "/need-something" }> = {
  "buy-sell": {
    label: "Buy & Sell",
    blurb: "Second-hand items from people on campus, at a price you agree together.",
    to: "/buy-sell",
  },
  "rent-borrow": {
    label: "Rent & Borrow",
    blurb: "Things someone can lend for a while — agree dates and deposit before pickup.",
    to: "/rent-borrow",
  },
  "lost-found": {
    label: "Lost & Found",
    blurb: "Report something you lost, or help a found item get back to its owner.",
    to: "/lost-found",
  },
  need: {
    label: "Need Something?",
    blurb: "Ask the campus community for a particular item.",
    to: "/need-something",
  },
};

// Fictional sample listings for the prototype.
export const LISTINGS: Listing[] = [
  {
    id: "textbooks",
    category: "buy-sell",
    tag: "For sale",
    title: "First-year Engineering Textbooks (set of 4)",
    description: "Maths, Physics, Chemistry and Mechanics. Used for one year, light pencil notes, no torn pages.",
    price: "₹1,200",
    place: "Campus Hostel",
    poster: "Aarav M.",
    role: "Student",
    posted: "2 hours ago",
    icon: "book",
    featured: true,
  },
  {
    id: "bicycle",
    category: "buy-sell",
    tag: "For sale",
    title: "Hero Sprint Bicycle",
    description: "Two years old, new brake pads and a working bell. Lock included. Pickup near the main gate.",
    price: "₹2,800",
    place: "Off-campus",
    poster: "Priya S.",
    role: "Teaching Assistant",
    posted: "Yesterday",
    icon: "bike",
    featured: true,
  },
  {
    id: "lamp",
    category: "buy-sell",
    tag: "For sale",
    title: "LED Study Lamp",
    description: "Three brightness levels, USB charging. Used for one semester, works perfectly.",
    price: "₹350",
    place: "Staff Accommodation",
    poster: "Dr. Nair",
    role: "Staff",
    posted: "3 days ago",
    icon: "lamp",
  },
  {
    id: "calculator",
    category: "rent-borrow",
    tag: "For rent",
    title: "Scientific Calculator (Casio fx-991)",
    description: "Good for exam weeks. Return in the same condition; ₹200 deposit returned on handback.",
    price: "₹30 / day",
    place: "Campus Hostel",
    poster: "Rohan K.",
    role: "Senior",
    posted: "5 hours ago",
    icon: "calculator",
    featured: true,
  },
  {
    id: "lab-coat",
    category: "rent-borrow",
    tag: "To borrow",
    title: "Lab Coat (size M)",
    description: "Clean and ironed. Free to borrow for a lab session — just bring it back the same day.",
    price: "Free",
    place: "Campus Hostel",
    poster: "Sneha P.",
    role: "Student",
    posted: "1 day ago",
    icon: "coat",
  },
  {
    id: "kettle",
    category: "rent-borrow",
    tag: "For rent",
    title: "Electric Kettle (1.5 L)",
    description: "Available by the week during vacation. No deposit for staff quarters neighbours.",
    price: "₹50 / week",
    place: "Staff Accommodation",
    poster: "Meera T.",
    role: "Staff",
    posted: "4 days ago",
    icon: "kettle",
  },
  {
    id: "water-bottle",
    category: "lost-found",
    tag: "Found",
    title: "Blue Steel Water Bottle",
    description: "Found on a bench outside the library on Monday evening. Has a small sticker on the lid — tell me what it is to claim it.",
    price: "Found item",
    place: "Campus Hostel",
    poster: "Kabir D.",
    role: "Student",
    posted: "Today",
    icon: "bottle",
    featured: true,
  },
  {
    id: "keys",
    category: "lost-found",
    tag: "Lost",
    title: "Room Keys with Red Keychain",
    description: "Lost between the canteen and the sports ground on Friday afternoon. Two keys on a red ring.",
    price: "Lost item",
    place: "Campus Hostel",
    poster: "Ananya R.",
    role: "Student",
    posted: "2 days ago",
    icon: "keys",
  },
  {
    id: "id-card",
    category: "lost-found",
    tag: "Found",
    title: "Campus ID Card",
    description: "Found near the staff parking area. Handed to the security desk at the main gate.",
    price: "Found item",
    place: "Staff Accommodation",
    poster: "Mr. Joseph",
    role: "Staff",
    posted: "3 days ago",
    icon: "card",
  },
  {
    id: "need-drafter",
    category: "need",
    tag: "Wanted",
    title: "Looking for a Mini Drafter",
    description: "Needed for Engineering Drawing this semester. Happy to buy or rent for three months.",
    price: "Budget ₹300",
    place: "Campus Hostel",
    poster: "Ishaan V.",
    role: "Student",
    posted: "6 hours ago",
    icon: "drafter",
  },
  {
    id: "need-charger",
    category: "need",
    tag: "Wanted",
    title: "Laptop Charger (65W, Type-C) for one evening",
    description: "Mine stopped working before a submission. Need to borrow one tonight, will return tomorrow morning.",
    price: "Borrow",
    place: "Off-campus",
    poster: "Farah A.",
    role: "Teaching Assistant",
    posted: "1 hour ago",
    icon: "charger",
  },
  {
    id: "need-pump",
    category: "need",
    tag: "Wanted",
    title: "Cycle Pump",
    description: "Anyone in staff quarters with a cycle pump I could use for ten minutes?",
    price: "Borrow",
    place: "Staff Accommodation",
    poster: "Mrs. Rao",
    role: "Staff",
    posted: "Yesterday",
    icon: "cycle-pump",
  },
];

export function filterListings(
  listings: Listing[],
  opts: { category?: Category; q?: string; place?: string },
): Listing[] {
  const q = opts.q?.trim().toLowerCase() ?? "";
  return listings.filter((l) => {
    if (opts.category && l.category !== opts.category) return false;
    if (opts.place && l.place !== opts.place) return false;
    if (!q) return true;
    return [l.title, l.description, l.tag, l.poster, l.place].some((t) => t.toLowerCase().includes(q));
  });
}

export interface ListingSearch {
  q?: string;
  place?: string;
}

/** Shared validateSearch for the browsing pages. */
export function parseListingSearch(search: Record<string, unknown>): ListingSearch {
  const out: ListingSearch = {};
  const q = search["q"];
  const place = search["place"];
  if (typeof q === "string" && q.trim()) out.q = q;
  if (typeof place === "string" && place) out.place = place;
  return out;
}
