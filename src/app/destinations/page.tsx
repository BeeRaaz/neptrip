import type { Metadata } from "next";

import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { DestinationsExplorer } from "@/components/DestinationsExplorer";

export const metadata: Metadata = {
  title: "Destinations",
  description: "Browse Nepal destinations by region and travel style including trekking, wildlife, culture, and adventure.",
};

export default function DestinationsPage() {
  return (
    <Section className="pt-14">
      <Container>
        <header className="mb-8 space-y-3">
          <p className="text-sm uppercase tracking-[0.14em] text-muted-foreground">Destinations</p>
          <h1 className="font-heading text-4xl text-foreground">Find the right Nepal route for your travel style.</h1>
        </header>
        <DestinationsExplorer />
      </Container>
    </Section>
  );
}
