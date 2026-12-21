import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CATEGORY_INFO, PLACES, type Category } from "@/lib/listings";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/post")({
  head: () => ({
    meta: [
      { title: "Post an Item — CampusKart" },
      { name: "description", content: "Sell, lend, report or request an item on your campus marketplace." },
      { property: "og:title", content: "Post an Item — CampusKart" },
      { property: "og:description", content: "Sell, lend, report or request an item on your campus marketplace." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PostItem,
});

const TYPES = Object.keys(CATEGORY_INFO) as Category[];

function Field({ id, label, ...props }: { id: string; label: string } & React.ComponentProps<typeof Input>) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} {...props} />
    </div>
  );
}

function PostItem() {
  const [type, setType] = useState<Category>("buy-sell");
  const [place, setPlace] = useState<string>(PLACES[0]);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    toast("This is a prototype", { description: "Your post wasn't saved or published." });
  };

  const chip = (active: boolean) =>
    cn(
      "rounded-full border px-3.5 py-1.5 text-sm font-bold transition-colors",
      active ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background hover:bg-secondary",
    );

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-bold text-primary sm:text-4xl">Post an Item</h1>
      <p className="mt-2 text-muted-foreground">Tell the campus what you're selling, lending, looking for or have found.</p>

      <form onSubmit={onSubmit} className="mt-6 space-y-5 rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
        <div className="space-y-1.5">
          <p className="text-sm font-medium">What kind of post is this?</p>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Post type">
            {TYPES.map((t) => (
              <button key={t} type="button" aria-pressed={type === t} onClick={() => setType(t)} className={chip(type === t)}>
                {CATEGORY_INFO[t].label}
              </button>
            ))}
          </div>
          <p className="text-sm text-muted-foreground">{CATEGORY_INFO[type].blurb}</p>
        </div>

        <Field id="title" label="Item name" required placeholder="e.g. Scientific calculator" />
        <div className="space-y-1.5">
          <Label htmlFor="description">Description</Label>
          <Textarea id="description" required rows={4} placeholder="Condition, how long it's been used, anything a campus member should know" />
        </div>

        {type === "buy-sell" && (
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="original" label="Original purchase price (₹)" type="number" min={0} inputMode="numeric" />
            <Field id="price" label="Asking price (₹)" type="number" min={0} inputMode="numeric" required />
          </div>
        )}
        {type === "rent-borrow" && (
          <>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="fee" label="Rental fee (₹, 0 if free)" type="number" min={0} inputMode="numeric" required />
              <Field id="duration" label="How long it can be kept" placeholder="e.g. up to 1 week" required />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="deposit" label="Deposit, if any (₹)" type="number" min={0} inputMode="numeric" />
              <Field id="terms" label="Return terms" placeholder="e.g. same condition, by Friday" />
            </div>
          </>
        )}
        {type === "lost-found" && (
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="where" label="Where it was lost or found" placeholder="e.g. outside the library" required />
            <Field id="when" label="When" type="date" required />
          </div>
        )}
        {type === "need" && <Field id="budget" label="Budget, if any (₹)" type="number" min={0} inputMode="numeric" />}

        <div className="space-y-1.5">
          <p className="text-sm font-medium">Accommodation</p>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Accommodation">
            {PLACES.map((p) => (
              <button key={p} type="button" aria-pressed={place === p} onClick={() => setPlace(p)} className={chip(place === p)}>
                {p}
              </button>
            ))}
          </div>
        </div>

        <Button type="submit" className="h-11 w-full bg-accent font-bold text-accent-foreground hover:bg-accent/90">
          Post Item
        </Button>
        <p className="text-center text-xs text-muted-foreground">
          Prototype — posts aren't saved or published. Keep phone numbers and home addresses private.
        </p>
      </form>
    </div>
  );
}
