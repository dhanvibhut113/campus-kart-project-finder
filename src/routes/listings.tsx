import { createFileRoute } from "@tanstack/react-router";

import { BrowsePage } from "@/components/BrowsePage";
import { parseListingSearch } from "@/lib/listings";

export const Route = createFileRoute("/listings")({
  validateSearch: parseListingSearch,
  head: () => ({
    meta: [
      { title: "All Listings — CampusKart" },
      { name: "description", content: "Search every CampusKart listing across buying, renting, lost and found, and requests." },
      { property: "og:title", content: "All Listings — CampusKart" },
      { property: "og:description", content: "Search every CampusKart listing across buying, renting, lost and found, and requests." },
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
      title="All Listings"
      blurb="Search every CampusKart listing across buying, renting, lost and found, and requests."
      
      search={search}
      onSearchChange={(next) => void navigate({ to: ".", search: next, replace: true })}
    />
  );
}
