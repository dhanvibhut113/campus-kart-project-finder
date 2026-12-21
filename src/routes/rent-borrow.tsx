import { createFileRoute } from "@tanstack/react-router";

import { BrowsePage } from "@/components/BrowsePage";
import { parseListingSearch } from "@/lib/listings";

export const Route = createFileRoute("/rent-borrow")({
  validateSearch: parseListingSearch,
  head: () => ({
    meta: [
      { title: "Rent & Borrow — CampusKart" },
      { name: "description", content: "Items people on campus can lend for a while. Agree rental dates and deposit terms before pickup." },
      { property: "og:title", content: "Rent & Borrow — CampusKart" },
      { property: "og:description", content: "Items people on campus can lend for a while. Agree rental dates and deposit terms before pickup." },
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
      title="Rent & Borrow"
      blurb="Items people on campus can lend for a while. Agree rental dates and deposit terms before pickup."
      category="rent-borrow"
      search={search}
      onSearchChange={(next) => void navigate({ to: ".", search: next, replace: true })}
    />
  );
}
