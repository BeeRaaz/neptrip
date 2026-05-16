import type { Metadata } from "next";
import { Suspense } from "react";

import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { ItineraryBuilder } from "@/components/ItineraryBuilder";

export const metadata: Metadata = {
  title: "Plan My Trip | NepTrip",
  description: "Build a rule-based Nepal itinerary by destination, duration, and budget in minutes.",
  openGraph: {
    title: "Plan My Trip — Nepal Travel Guide | NepTrip",
    description: "Build a rule-based Nepal itinerary by destination, duration, and budget in minutes.",
    type: "article",
    url: "https://neptrip.vercel.app/plan",
    images: [
      {
        url: "https://neptrip.vercel.app/opengraph-image",
        width: 1200,
        height: 630,
        alt: "NepTrip Plan My Trip",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Plan My Trip — Nepal Travel Guide | NepTrip",
    description: "Build a rule-based Nepal itinerary by destination, duration, and budget in minutes.",
  },
};

export default function PlanPage() {
  return (
    <Section className="pt-14">
      <Container className="max-w-5xl">
        <header className="mb-8 space-y-3">
          <p className="text-sm uppercase tracking-[0.14em] text-muted-foreground">Plan My Trip</p>
          <h1 className="font-heading text-4xl text-foreground">Generate a practical Nepal itinerary in four steps.</h1>
        </header>
        <Suspense fallback={<p className="text-sm text-muted-foreground">Loading itinerary builder...</p>}>
          <ItineraryBuilder />
        </Suspense>
      </Container>
    </Section>
  );
}
