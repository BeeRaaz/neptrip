import type { Metadata } from "next";

import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { ItineraryBuilder } from "@/components/ItineraryBuilder";

export const metadata: Metadata = {
  title: "Plan My Trip",
  description: "Build a rule-based Nepal itinerary by destination, duration, and budget in minutes.",
};

export default function PlanPage() {
  return (
    <Section className="pt-14">
      <Container className="max-w-5xl">
        <header className="mb-8 space-y-3">
          <p className="text-sm uppercase tracking-[0.14em] text-muted-foreground">Plan My Trip</p>
          <h1 className="font-heading text-4xl text-foreground">Generate a practical Nepal itinerary in four steps.</h1>
        </header>
        <ItineraryBuilder />
      </Container>
    </Section>
  );
}
