import { createFileRoute } from "@tanstack/react-router";

import { BrowsePage } from "@/components/BrowsePage";
import { parseListingSearch } from "@/lib/listings";

export const Route = createFileRoute("/need-something")({
  validateSearch: parseListingSearch,
  head: () => ({
    meta: [
      { title: "Need Something? — CampusKart" },
      { name: "description", content: "Ask the campus community for a particular item, or help someone who is looking." },
      { property: "og:title", content: "Need Something? — CampusKart" },
      { property: "og:description", content: "Ask the campus community for a particular item, or help someone who is looking." },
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
      title="Need Something?"
      blurb="Ask the campus community for a particular item, or help someone who is looking."
      category="need"
      search={search}
      onSearchChange={(next) => void navigate({ to: ".", search: next, replace: true })}
    />
  );
}
