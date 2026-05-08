import type { Metadata } from "next";

import { Container } from "@/components/Container";
import { RegionMap } from "@/components/RegionMap";
import { Section } from "@/components/Section";
import { SeasonCalendar } from "@/components/SeasonCalendar";

export const metadata: Metadata = {
  title: "Best Season",
  description: "See when to visit Nepal by month and region with practical climate-aware guidance.",
};

export default function SeasonsPage() {
  return (
    <Section className="pt-14">
      <Container className="space-y-8">
        <header className="space-y-3">
          <p className="text-sm uppercase tracking-[0.14em] text-muted-foreground">Best Season</p>
          <h1 className="font-heading text-4xl text-foreground">Choose your route by weather, visibility, and region.</h1>
        </header>
        <SeasonCalendar />
        <RegionMap />
      </Container>
    </Section>
  );
}
