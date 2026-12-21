import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, HandHelping, Repeat, Search, SearchCheck, ShoppingBag, type LucideIcon } from "lucide-react";
import { useState, type FormEvent } from "react";

import { ListingCard } from "@/components/ListingCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LISTINGS } from "@/lib/listings";

const DESCRIPTION =
  "Your Campus. Your Community. Your Marketplace. Buy, sell, rent, borrow and request items from others on campus.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CampusKart — Your Campus. Your Community. Your Marketplace." },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "CampusKart — Your Campus Marketplace" },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const CATEGORIES: { to: "/buy-sell" | "/lost-found" | "/rent-borrow" | "/need-something"; label: string; text: string; icon: LucideIcon }[] = [
  { to: "/buy-sell", label: "Buy & Sell", text: "Textbooks, cycles, lamps and more", icon: ShoppingBag },
  { to: "/lost-found", label: "Lost & Found", text: "Report or find belongings", icon: SearchCheck },
  { to: "/rent-borrow", label: "Rent & Borrow", text: "Lend or borrow for a while", icon: Repeat },
  { to: "/need-something", label: "Need Something?", text: "Ask the campus community", icon: HandHelping },
];

const STEPS = [
  { title: "Contact the seller", text: "Message through the listing. Keep your personal details private." },
  { title: "Agree on price and payment", text: "Settle the price and how you will pay, directly between you." },
  { title: "Meet publicly and check the item", text: "Meet in a busy campus place, such as the library, and check the item first." },
  { title: "Pay directly", text: "CampusKart does not hold money. Pay the seller yourself, then mark the listing sold." },
];

function Index() {
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const featured = LISTINGS.filter((l) => l.featured);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    void navigate({ to: "/listings", search: q.trim() ? { q: q.trim() } : {} });
  };

  return (
    <>
      <section className="border-b border-border bg-secondary/60">
        <div className="mx-auto max-w-6xl px-4 py-14 text-center sm:px-6 sm:py-20">
          <p className="text-sm font-extrabold uppercase tracking-widest text-accent-foreground/70">
            For students, teachers and campus staff
          </p>
          <h1 className="mx-auto mt-3 max-w-3xl text-4xl font-bold leading-tight text-primary sm:text-6xl">
            Your Campus. Your Community. <span className="text-accent">Your Marketplace.</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Buy, sell, rent, borrow and request items from others on campus.
          </p>
          <form onSubmit={onSubmit} role="search" className="mx-auto mt-8 flex max-w-xl gap-2">
            <div className="relative min-w-0 flex-1">
              <Search aria-hidden className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                aria-label="Search listings"
                placeholder="Search textbooks, cycles, calculators…"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                className="h-12 rounded-full bg-card pl-11 text-base"
              />
            </div>
            <Button type="submit" className="h-12 shrink-0 rounded-full px-6 font-bold">
              Search
            </Button>
          </form>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Button asChild className="bg-accent font-bold text-accent-foreground hover:bg-accent/90">
              <Link to="/post">Post an Item</Link>
            </Button>
            <Button asChild variant="outline" className="border-primary font-bold text-primary">
              <Link to="/create-account">Create Account</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6" aria-labelledby="categories">
        <h2 id="categories" className="text-2xl font-bold text-primary sm:text-3xl">
          What are you looking for?
        </h2>
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {CATEGORIES.map((c) => (
            <Link
              key={c.to}
              to={c.to}
              className="group rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-md"
            >
              <span className="flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <c.icon aria-hidden className="size-6" />
              </span>
              <span className="mt-4 block font-display text-lg font-semibold">{c.label}</span>
              <span className="mt-1 block text-sm text-muted-foreground">{c.text}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-4 sm:px-6" aria-labelledby="featured">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3">
          <div className="min-w-0">
            <h2 id="featured" className="text-2xl font-bold text-primary sm:text-3xl">
              Featured Listings
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">Sample items — names and prices are fictional.</p>
          </div>
          <Link to="/listings" className="flex shrink-0 items-center gap-1 text-sm font-bold text-primary hover:underline">
            See all <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((l) => (
            <ListingCard key={l.id} listing={l} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6" aria-labelledby="how">
        <h2 id="how" className="text-2xl font-bold text-primary sm:text-3xl">
          How an exchange works
        </h2>
        <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.title} className="rounded-2xl border border-border bg-card p-5">
              <span className="flex size-9 items-center justify-center rounded-full bg-accent font-display text-lg font-bold text-accent-foreground">
                {i + 1}
              </span>
              <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
