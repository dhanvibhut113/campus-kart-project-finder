import { Search } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import { ListingCard } from "@/components/ListingCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LISTINGS, PLACES, filterListings, type Category, type ListingSearch } from "@/lib/listings";
import { cn } from "@/lib/utils";

interface Props {
  title: string;
  blurb: string;
  category?: Category;
  search: ListingSearch;
  onSearchChange: (next: ListingSearch) => void;
}

export function BrowsePage({ title, blurb, category, search, onSearchChange }: Props) {
  const [text, setText] = useState(search.q ?? "");
  useEffect(() => setText(search.q ?? ""), [search.q]);

  const results = filterListings(LISTINGS, {
    ...(category ? { category } : {}),
    ...search,
  });

  const update = (q: string, place: string | undefined) => {
    const next: ListingSearch = {};
    if (q.trim()) next.q = q.trim();
    if (place) next.place = place;
    onSearchChange(next);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    update(text, search.place);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-bold text-primary sm:text-4xl">{title}</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">{blurb}</p>

      <form onSubmit={onSubmit} role="search" className="mt-6 flex max-w-2xl gap-2">
        <div className="relative min-w-0 flex-1">
          <Search aria-hidden className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            aria-label={`Search ${title}`}
            placeholder="Search listings…"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="h-11 rounded-full bg-card pl-9"
          />
        </div>
        <Button type="submit" className="h-11 shrink-0 rounded-full px-5 font-bold">
          Search
        </Button>
      </form>

      <div className="mt-4 flex flex-wrap items-center gap-2" role="group" aria-label="Filter by accommodation">
        <span className="text-sm font-bold text-muted-foreground">Accommodation:</span>
        {[undefined, ...PLACES].map((place) => {
          const active = search.place === place;
          return (
            <button
              key={place ?? "all"}
              type="button"
              aria-pressed={active}
              onClick={() => update(text, place)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-sm font-bold transition-colors",
                active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-foreground hover:bg-secondary",
              )}
            >
              {place ?? "All"}
            </button>
          );
        })}
      </div>

      <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">
        {results.length} {results.length === 1 ? "listing" : "listings"} · fictional examples
      </p>

      {results.length > 0 ? (
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((l) => (
            <ListingCard key={l.id} listing={l} />
          ))}
        </div>
      ) : (
        <div className="mt-4 rounded-2xl border border-dashed border-border bg-card p-10 text-center">
          <p className="text-lg font-bold">No listings match that yet</p>
          <p className="mt-1 text-sm text-muted-foreground">Try a different word or clear the accommodation filter.</p>
          <Button variant="outline" className="mt-4 font-bold" onClick={() => onSearchChange({})}>
            Clear search
          </Button>
        </div>
      )}
    </div>
  );
}
