import { createFileRoute } from "@tanstack/react-router";

import { BrowsePage } from "@/components/BrowsePage";
import { parseListingSearch } from "@/lib/listings";

export const Route = createFileRoute("/buy-sell")({
  validateSearch: parseListingSearch,
  head: () => ({
    meta: [
      { title: "Buy & Sell — CampusKart" },
      { name: "description", content: "Browse second-hand items offered by students, teachers and staff on campus." },
      { property: "og:title", content: "Buy & Sell — CampusKart" },
      { property: "og:description", content: "Browse second-hand items offered by students, teachers and staff on campus." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <BrowsePage
      title="Buy & Sell"
      blurb="Browse second-hand items offered by students, teachers and staff on campus."
      category="buy-sell"
      search={search}
      onSearchChange={(next) => void navigate({ to: ".", search: next, replace: true })}
    />
  );
}
