import { Link } from "@tanstack/react-router";

import { Logo } from "@/components/Logo";

export function SiteFooter() {
  return (
    <footer className="mt-16 bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[auto_1fr_1fr]">
        <div>
          <Link to="/" aria-label="CampusKart home" className="inline-block rounded-2xl bg-background p-3">
            <Logo className="h-28 sm:h-32" />
          </Link>
          <p className="mt-4 max-w-xs text-sm text-primary-foreground/80">
            Your Campus. Your Community. Your Marketplace.
          </p>
        </div>
        <div>
          <h2 className="text-lg font-semibold">Explore</h2>
          <ul className="mt-3 space-y-2 text-sm text-primary-foreground/85">
            <li><Link to="/buy-sell" className="hover:underline">Buy &amp; Sell</Link></li>
            <li><Link to="/rent-borrow" className="hover:underline">Rent &amp; Borrow</Link></li>
            <li><Link to="/lost-found" className="hover:underline">Lost &amp; Found</Link></li>
            <li><Link to="/need-something" className="hover:underline">Need Something?</Link></li>
            <li><Link to="/post" className="hover:underline">Post an Item</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="text-lg font-semibold">Stay safe</h2>
          <ul className="mt-3 space-y-2 text-sm text-primary-foreground/85">
            <li>Meet in a busy campus place, such as the library.</li>
            <li>Check the item before you pay.</li>
            <li>Keep phone numbers and home addresses private.</li>
            <li>CampusKart does not hold money — pay each other directly.</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/20">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-primary-foreground/75 sm:px-6">
          Prototype — listings, names and prices are fictional examples. Actions are not saved or published.
        </p>
      </div>
    </footer>
  );
}
