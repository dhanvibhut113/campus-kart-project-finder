import logo from "@/assets/campuskart-logo.jpeg.asset.json";
import { cn } from "@/lib/utils";

/**
 * The official CampusKart logo. Always the uploaded artwork, shown whole
 * (object-contain) at its own proportions. Size it by height only.
 */
export function Logo({ className, priority = false }: { className?: string; priority?: boolean }) {
  return (
    <img
      src={logo.url}
      alt="CampusKart"
      width={1280}
      height={1005}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={cn("h-16 w-auto shrink-0 object-contain", className)}
    />
  );
}
