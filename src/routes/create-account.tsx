import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { AuthCard } from "@/components/AuthCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PLACES } from "@/lib/listings";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/create-account")({
  head: () => ({
    meta: [
      { title: "Create Account — CampusKart" },
      { name: "description", content: "Join CampusKart as a student, teacher or campus staff member." },
      { property: "og:title", content: "Create Account — CampusKart" },
      { property: "og:description", content: "Join CampusKart as a student, teacher or campus staff member." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CreateAccount,
});

const ROLES = ["Student", "Teaching Assistant", "Senior", "Teacher", "Staff"];

function Chips({ label, options, value, onChange }: { label: string; options: readonly string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="space-y-1.5">
      <p className="text-sm font-medium">{label}</p>
      <div className="flex flex-wrap gap-2" role="group" aria-label={label}>
        {options.map((o) => (
          <button
            key={o}
            type="button"
            aria-pressed={value === o}
            onClick={() => onChange(o)}
            className={cn(
              "rounded-full border px-3 py-1.5 text-sm font-bold transition-colors",
              value === o ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background hover:bg-secondary",
            )}
          >
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}

function CreateAccount() {
  const [role, setRole] = useState("Student");
  const [place, setPlace] = useState<string>(PLACES[0]);
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    toast("This is a prototype", { description: "Accounts aren't created or saved yet." });
  };
  return (
    <AuthCard title="Create Account" subtitle="Join your campus community.">
      <form onSubmit={onSubmit} className="mt-6 space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="name">Full name</Label>
          <Input id="name" autoComplete="name" required />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="email">Campus email</Label>
          <Input id="email" type="email" autoComplete="email" required placeholder="you@campus.edu" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" autoComplete="new-password" required minLength={8} />
        </div>
        <Chips label="I am a" options={ROLES} value={role} onChange={setRole} />
        <Chips label="Where I stay" options={PLACES} value={place} onChange={setPlace} />
        <Button type="submit" className="h-11 w-full font-bold">
          Create Account
        </Button>
      </form>
      <p className="mt-5 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link to="/sign-in" className="font-bold text-primary hover:underline">
          Sign In
        </Link>
      </p>
    </AuthCard>
  );
}
