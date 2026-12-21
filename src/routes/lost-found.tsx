import { createFileRoute } from "@tanstack/react-router";

import { BrowsePage } from "@/components/BrowsePage";
import { parseListingSearch } from "@/lib/listings";

export const Route = createFileRoute("/lost-found")({
  validateSearch: parseListingSearch,
  head: () => ({
    meta: [
      { title: "Lost & Found — CampusKart" },
      { name: "description", content: "Report something you lost or help a found item get back to its owner." },
      { property: "og:title", content: "Lost & Found — CampusKart" },
      { property: "og:description", content: "Report something you lost or help a found item get back to its owner." },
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
      title="Lost & Found"
      blurb="Report something you lost or help a found item get back to its owner."
      category="lost-found"
      search={search}
      onSearchChange={(next) => void navigate({ to: ".", search: next, replace: true })}
    />
  );
}
