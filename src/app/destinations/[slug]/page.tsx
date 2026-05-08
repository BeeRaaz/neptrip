import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { destinations } from "@/data/destinations";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function generateStaticParams() {
  return destinations.map((destination) => ({ slug: destination.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const destination = destinations.find((item) => item.slug === slug);
  if (!destination) {
    return {
      title: "Destination Not Found",
      description: "The requested destination is unavailable.",
    };
  }
  return {
    title: destination.name,
    description: destination.description,
  };
}

export default async function DestinationDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const destination = destinations.find((item) => item.slug === slug);
  if (!destination) notFound();

  const sampleItinerary = [
    `Arrival and orientation walk in ${destination.name}`,
    destination.highlights[0],
    destination.highlights[1],
  ];

  return (
    <Section className="pt-14">
      <Container className="max-w-5xl">
        <section className="overflow-hidden rounded-2xl border border-border bg-card">
          <div className="h-52 w-full border-b border-border" style={{ backgroundColor: destination.imageColor }} />
          <div className="space-y-4 p-6 sm:p-8">
            <div className="flex flex-wrap gap-2">
              <Badge>{destination.region}</Badge>
              <Badge variant="accent" className="capitalize">
                {destination.difficulty}
              </Badge>
            </div>
            <h1 className="font-heading text-4xl text-foreground">{destination.name}</h1>
            <p className="max-w-3xl text-base leading-relaxed text-muted-foreground">{destination.description}</p>
          </div>
        </section>

        <section className="mt-8 grid gap-8 md:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <div className="rounded-xl border border-border bg-card p-5">
              <h2 className="font-heading text-2xl text-foreground">Highlights</h2>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                {destination.highlights.map((highlight) => (
                  <li key={highlight}>- {highlight}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-border bg-card p-5">
              <h2 className="font-heading text-2xl text-foreground">Sample 3-Day Itinerary</h2>
              <div className="mt-3 space-y-3">
                {sampleItinerary.map((item, index) => (
                  <div key={item} className="rounded-md border border-border p-3">
                    <p className="text-sm font-medium text-foreground">Day {index + 1}</p>
                    <p className="text-sm text-muted-foreground">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="space-y-4 rounded-xl border border-border bg-card p-5">
            <h2 className="font-heading text-2xl text-foreground">Trip Essentials</h2>
            <Separator />
            <div>
              <p className="text-sm font-medium text-foreground">Best months</p>
              <p className="text-sm text-muted-foreground">{destination.bestMonths.map((m) => monthNames[m - 1]).join(", ")}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">Getting there</p>
              <p className="text-sm text-muted-foreground">{destination.gettingThere}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">Permits needed</p>
              <p className="text-sm text-muted-foreground">
                {destination.permits.length > 0 ? destination.permits.join(", ") : "No special permits required."}
              </p>
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">Estimated stay</p>
              <p className="text-sm text-muted-foreground">
                {destination.estimatedDaysMin}-{destination.estimatedDaysMax} days
              </p>
            </div>
            <div className="rounded-md bg-primary/5 p-3">
              <p className="text-sm text-muted-foreground">Estimated daily costs</p>
              <p className="text-sm text-foreground">Budget: USD {destination.costPerDayUSD.budget}</p>
              <p className="text-sm text-foreground">Mid-range: USD {destination.costPerDayUSD.midrange}</p>
              <p className="text-sm text-foreground">Luxury: USD {destination.costPerDayUSD.luxury}</p>
            </div>
          </aside>
        </section>
      </Container>
    </Section>
  );
}
