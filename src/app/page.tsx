import Link from "next/link";

import { DestinationCard } from "@/components/DestinationCard";
import { RegionMap } from "@/components/RegionMap";
import { destinations } from "@/data/destinations";
import { regionCosts } from "@/data/costs";
import { Section } from "@/components/Section";
import { Container } from "@/components/Container";
import { buttonVariants } from "@/components/ui/button";

export default function HomePage() {
  const featuredDestinations = destinations.slice(0, 4);
  const startingBudget = Math.min(
    ...regionCosts.map((cost) => cost.daily.budget),
  );

  return (
    <>
      <Section className="pt-14">
        <Container>
          <div className="rounded-2xl border border-border bg-muted px-6 py-14 sm:px-12">
            <p className="text-sm uppercase tracking-[0.18em] text-muted-foreground">
              Nepal Travel Planner
            </p>
            <h1 className="mt-4 max-w-3xl font-heading text-4xl leading-tight text-foreground sm:text-5xl">
              Plan Nepal with local context, not generic travel templates.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
              Discover heritage cities, Himalayan trekking routes, and wildlife
              landscapes with season-first guidance and transparent daily
              budgets.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 flex-col sm:flex-row">
              <Link
                href="/plan"
                className={buttonVariants({ className: "w-full sm:w-auto" })}
              >
                Plan my trip
              </Link>
              <Link
                href="/destinations"
                className={buttonVariants({ variant: "outline", className: "w-full sm:w-auto" })}
              >
                Browse destinations
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="space-y-6">
            <div className="flex items-end justify-between">
              <div>
                <h2 className="font-heading text-3xl text-foreground">
                  Destination Highlights
                </h2>
                <p className="text-sm text-muted-foreground">
                  Curated places for first-time and repeat visitors.
                </p>
              </div>
              <Link
                href="/destinations"
                className="text-sm text-foreground underline underline-offset-4"
              >
                View all destinations
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              {featuredDestinations.map((destination) => (
                <DestinationCard
                  key={destination.id}
                  destination={destination}
                />
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <RegionMap />
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-border bg-card p-6">
              <p className="text-sm uppercase tracking-[0.14em] text-muted-foreground">
                Best Season
              </p>
              <h3 className="mt-2 font-heading text-2xl text-foreground">
                October-November is peak clarity.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                For trekking, autumn offers crisp mountain views. For monsoon
                months, Mustang is the strongest rain-shadow option.
              </p>
              <Link
                href="/seasons"
                className="mt-4 inline-flex text-sm text-foreground underline underline-offset-4"
              >
                Explore month-by-month guidance
              </Link>
            </div>
            <div className="rounded-xl border border-border bg-card p-6">
              <p className="text-sm uppercase tracking-[0.14em] text-muted-foreground">
                Cost Overview
              </p>
              <h3 className="mt-2 font-heading text-2xl text-foreground">
                Travel starts around USD {startingBudget}/day.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Compare budget, mid-range, and luxury ranges by region with live
                currency conversion for easier planning.
              </p>
              <Link
                href="/cost"
                className="mt-4 inline-flex text-sm text-foreground underline underline-offset-4"
              >
                Open cost guide
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
