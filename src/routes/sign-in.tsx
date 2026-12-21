import { createFileRoute, Link } from "@tanstack/react-router";
import type { FormEvent } from "react";
import { toast } from "sonner";

import { AuthCard } from "@/components/AuthCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/sign-in")({
  head: () => ({
    meta: [
      { title: "Sign In — CampusKart" },
      { name: "description", content: "Sign in to CampusKart with your campus email." },
      { property: "og:title", content: "Sign In — CampusKart" },
      { property: "og:description", content: "Sign in to CampusKart with your campus email." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SignIn,
});

function SignIn() {
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    toast("This is a prototype", { description: "Signing in isn't switched on yet." });
  };
  return (
    <AuthCard title="Sign In" subtitle="Welcome back to your campus marketplace.">
      <form onSubmit={onSubmit} className="mt-6 space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="email">Campus email</Label>
          <Input id="email" type="email" autoComplete="email" required placeholder="you@campus.edu" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" autoComplete="current-password" required />
        </div>
        <Button type="submit" className="h-11 w-full font-bold">
          Sign In
        </Button>
      </form>
      <p className="mt-5 text-center text-sm text-muted-foreground">
        New to CampusKart?{" "}
        <Link to="/create-account" className="font-bold text-primary hover:underline">
          Create Account
        </Link>
      </p>
    </AuthCard>
  );
}
