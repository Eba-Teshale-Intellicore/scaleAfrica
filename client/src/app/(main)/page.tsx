"use client";

import * as React from "react";
import {
  Plus,
  Trash2,
  ArrowRight,
  GitBranch,
  Loader2,
  Sparkles,
  Check,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import ThemeToggle from "@/components/ui/theme/theme-toggle";
import Snowfall from "react-snowfall";

export default function DesignSystemShowcase() {
  const [isLoading, setIsLoading] = React.useState(false);

  const handleSimulatedAction = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 1500);
  };

  return (
    <main className="min-h-screen p-8 text-foreground transition-colors">
      <Snowfall
        color="#F6FBFF"
        snowflakeCount={100}
        speed={[0.5, 2]}
        wind={[-0.5, 2]}
        radius={[0.5, 3]}
      />
      {/* Header */}
      <header className="mx-auto mb-10 flex max-w-5xl items-center justify-between">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold">Design System</h1>
          <span className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
            60 / 30 / 10
          </span>
        </div>

        <ThemeToggle />
      </header>

      {/* Main Content */}
      <section className="mx-auto max-w-5xl space-y-10">
        {/* Hero Intro */}
        <div>
          <p className="mb-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            COLOR & COMPONENT SYSTEM
          </p>
          <h2 className="text-4xl font-bold tracking-tight">
            Build beautiful interfaces.
          </h2>
          <p className="mt-3 max-w-xl text-muted-foreground">
            Testing all semantic color tokens, button variants, sizes, icon
            alignments, and interactive states in Tailwind CSS v4.
          </p>
        </div>

        {/* 60 / 30 / 10 Cards */}
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          <div className="surface-glass rounded-2xl border border-border p-6 shadow-sm backdrop-blur-xl">
            <div className="mb-4 size-12 rounded-xl border border-border bg-background" />
            <h3 className="font-bold">Neutral (60%)</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Main canvas & background surfaces.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm backdrop-blur-md">
            <div className="mb-4 size-12 rounded-xl bg-primary" />
            <h3 className="font-bold">Primary (30%)</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Core brand actions & key focal points.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm backdrop-blur-md">
            <div className="mb-4 size-12 rounded-xl bg-accent" />
            <h3 className="font-bold">Accent (10%)</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Highlights, badges & subtle emphasis.
            </p>
          </div>
        </div>

        {/* Full Button Test Suite */}
        <div className="space-y-8 rounded-2xl border border-border bg-card p-8 shadow-sm backdrop-blur-md">
          {/* 1. All 7 Variants */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-muted-foreground uppercase">
              1. All Variants
            </h3>
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="default">Default (Primary)</Button>
              <Button variant="accent">Accent</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="destructive">Destructive</Button>
              <Button variant="link">Link</Button>
            </div>
          </div>

          {/* 2. All 4 Sizes */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-muted-foreground uppercase">
              2. Sizes
            </h3>
            <div className="flex flex-wrap items-center gap-3">
              <Button size="sm">Small (sm)</Button>
              <Button size="default">Default</Button>
              <Button size="lg">Large (lg)</Button>
              <Button size="icon" aria-label="Add item">
                <Plus />
              </Button>
              <Button variant="outline" size="icon" aria-label="Sparkles">
                <Sparkles />
              </Button>
            </div>
          </div>

          {/* 3. Leading & Trailing Icons */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-muted-foreground uppercase">
              3. With Icons
            </h3>
            <div className="flex flex-wrap items-center gap-3">
              <Button>
                <Plus />
                Create Project
              </Button>
              <Button variant="accent">
                <Check />
                Publish Changes
              </Button>
              <Button variant="outline">
                <GitBranch />
                Connect GitHub
              </Button>
              <Button variant="secondary">
                Continue
                <ArrowRight />
              </Button>
              <Button variant="destructive">
                <Trash2 />
                Delete
              </Button>
            </div>
          </div>

          {/* 4. Interactive, Disabled & Custom Override States */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-muted-foreground uppercase">
              4. Interactive & Disabled States
            </h3>
            <div className="flex flex-wrap items-center gap-3">
              <Button onClick={handleSimulatedAction} disabled={isLoading}>
                {isLoading && <Loader2 className="animate-spin" />}
                {isLoading ? "Saving..." : "Click to Test Loading"}
              </Button>

              <Button disabled>Disabled Default</Button>

              <Button variant="outline" disabled>
                Disabled Outline
              </Button>

              <Button size="lg" className="rounded-full px-8">
                Pill Override (`rounded-full`)
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
