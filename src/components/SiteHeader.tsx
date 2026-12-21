import { Link } from "@tanstack/react-router";
import { Plus } from "lucide-react";

import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";

const NAV = [
  { to: "/buy-sell", label: "Buy & Sell" },
  { to: "/rent-borrow", label: "Rent & Borrow" },
  { to: "/lost-found", label: "Lost & Found" },
  { to: "/need-something", label: "Need Something?" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-2 sm:px-6">
        <div className="flex min-w-0 items-center gap-8">
          <Link to="/" aria-label="CampusKart home" className="shrink-0 rounded-lg">
            <Logo priority className="h-20 sm:h-24" />
          </Link>
          <nav aria-label="Sections" className="hidden items-center gap-1 lg:flex">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="rounded-full px-3 py-2 text-sm font-bold text-foreground/80 transition-colors hover:bg-secondary hover:text-foreground"
                activeProps={{ className: "bg-secondary text-foreground" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <Button asChild variant="ghost" className="hidden font-bold sm:inline-flex">
            <Link to="/sign-in">Sign In</Link>
          </Button>
          <Button asChild variant="outline" className="hidden border-primary font-bold text-primary md:inline-flex">
            <Link to="/create-account">Create Account</Link>
          </Button>
          <Button asChild className="bg-accent font-bold text-accent-foreground hover:bg-accent/90">
            <Link to="/post">
              <Plus aria-hidden className="size-4" />
              Post an Item
            </Link>
          </Button>
        </div>
      </div>
      <nav
        aria-label="Sections"
        className="flex gap-1 overflow-x-auto border-t border-border px-3 py-2 lg:hidden"
      >
        {NAV.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className="shrink-0 rounded-full px-3 py-1.5 text-sm font-bold text-foreground/80"
            activeProps={{ className: "bg-secondary text-foreground" }}
          >
            {item.label}
          </Link>
        ))}
        <Link to="/sign-in" className="shrink-0 rounded-full px-3 py-1.5 text-sm font-bold text-primary sm:hidden">
          Sign In
        </Link>
        <Link
          to="/create-account"
          className="shrink-0 rounded-full px-3 py-1.5 text-sm font-bold text-primary md:hidden"
        >
          Create Account
        </Link>
      </nav>
    </header>
  );
}
