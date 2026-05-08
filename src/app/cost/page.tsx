import type { Metadata } from "next";

import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { CostEstimator } from "@/components/CostEstimator";

export const metadata: Metadata = {
  title: "Cost Guide",
  description: "Compare Nepal travel budgets by region with live currency conversion for better planning.",
};

export default function CostPage() {
  return (
    <Section className="pt-14">
      <Container className="space-y-8">
        <header className="space-y-3">
          <p className="text-sm uppercase tracking-[0.14em] text-muted-foreground">Cost Guide</p>
          <h1 className="font-heading text-4xl text-foreground">Estimate your Nepal budget with real-time currency context.</h1>
        </header>
        <CostEstimator />
      </Container>
    </Section>
  );
}
