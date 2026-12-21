import {
  BatteryCharging,
  Bike,
  BookOpen,
  Calculator,
  Coffee,
  CreditCard,
  GlassWater,
  KeyRound,
  Lamp,
  MapPin,
  Ruler,
  Shirt,
  Wind,
  type LucideIcon,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import type { Listing, ListingIcon } from "@/lib/listings";

const ICONS: Record<ListingIcon, LucideIcon> = {
  book: BookOpen,
  bike: Bike,
  calculator: Calculator,
  bottle: GlassWater,
  lamp: Lamp,
  coat: Shirt,
  keys: KeyRound,
  card: CreditCard,
  kettle: Coffee,
  drafter: Ruler,
  charger: BatteryCharging,
  "cycle-pump": Wind,
};

export function ListingCard({ listing }: { listing: Listing }) {
  const Icon = ICONS[listing.icon];
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-xs transition-shadow hover:shadow-md">
      <div className="relative flex h-32 items-center justify-center bg-secondary">
        <Icon aria-hidden className="size-14 text-primary" strokeWidth={1.5} />
        <span className="absolute left-3 top-3 rounded-full bg-accent px-2.5 py-1 text-xs font-extrabold text-accent-foreground">
          {listing.tag}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-lg font-semibold leading-snug">{listing.title}</h3>
        <p className="mt-1.5 text-sm text-muted-foreground">{listing.description}</p>
        <p className="mt-3 text-xl font-extrabold text-primary">{listing.price}</p>
        <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
          <MapPin aria-hidden className="size-4 shrink-0" />
          {listing.place}
        </p>
        <div className="mt-auto grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3 pt-4">
          <p className="min-w-0 text-sm">
            <span className="font-bold">{listing.poster}</span>
            <span className="text-muted-foreground"> · {listing.role}</span>
            <span className="block text-xs text-muted-foreground">{listing.posted}</span>
          </p>
          <Button
            size="sm"
            className="shrink-0 font-bold"
            onClick={() =>
              toast("This is a prototype", {
                description: `Messages to ${listing.poster} aren't sent yet.`,
              })
            }
          >
            Contact
          </Button>
        </div>
      </div>
    </article>
  );
}
