import type { ReactNode } from "react";

import { Logo } from "@/components/Logo";

export function AuthCard({ title, subtitle, children }: { title: string; subtitle: string; children: ReactNode }) {
  return (
    <div className="mx-auto max-w-md px-4 py-12 sm:px-6">
      <div className="rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
        <div className="flex justify-center rounded-2xl bg-background p-3">
          <Logo priority className="h-36 sm:h-44" />
        </div>
        <h1 className="mt-6 text-center text-3xl font-bold text-primary">{title}</h1>
        <p className="mt-1 text-center text-sm text-muted-foreground">{subtitle}</p>
        {children}
      </div>
      <p className="mt-4 text-center text-xs text-muted-foreground">
        Prototype — accounts aren't created or saved yet.
      </p>
    </div>
  );
}
