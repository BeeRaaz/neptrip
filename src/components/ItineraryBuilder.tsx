"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import { destinations } from "@/data/destinations";
import type { BudgetTier, Destination, Itinerary, ItineraryDay } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const durationOptions = [7, 10, 14, 21];

const budgetLabels: Record<BudgetTier, string> = {
  budget: "Budget under $50/day",
  midrange: "Mid-range $50-120/day",
  luxury: "Luxury $120+/day",
};

interface SharedPlanPayload {
  slugs: string[];
  duration: number;
  budget: BudgetTier;
}

function parseSharedPlan(encodedState: string | null): SharedPlanPayload | null {
  if (!encodedState) return null;

  try {
    const decoded = atob(encodedState);
    const payload = JSON.parse(decoded) as SharedPlanPayload;
    const budgetValid = payload.budget === "budget" || payload.budget === "midrange" || payload.budget === "luxury";
    const durationValid = durationOptions.includes(payload.duration);
    const matchedDestinations = destinations.filter((destination) => payload.slugs.includes(destination.slug)).slice(0, 3);
    if (!budgetValid || !durationValid || matchedDestinations.length === 0) {
      return null;
    }
    return {
      slugs: matchedDestinations.map((destination) => destination.slug),
      duration: payload.duration,
      budget: payload.budget,
    };
  } catch {
    return null;
  }
}

function buildItinerary(selected: Destination[], durationDays: number, budgetTier: BudgetTier): Itinerary {
  const mins = selected.map((d) => d.estimatedDaysMin);
  const totalMin = mins.reduce((acc, value) => acc + value, 0);
  const base = selected.map((_, idx) => Math.max(1, Math.floor((mins[idx] / totalMin) * durationDays)));
  let allocated = base.reduce((acc, value) => acc + value, 0);

  let pointer = 0;
  while (allocated < durationDays) {
    base[pointer % base.length] += 1;
    allocated += 1;
    pointer += 1;
  }
  pointer = 0;
  while (allocated > durationDays) {
    const idx = pointer % base.length;
    if (base[idx] > 1) {
      base[idx] -= 1;
      allocated -= 1;
    }
    pointer += 1;
  }

  const days: ItineraryDay[] = [];
  let dayNumber = 1;
  selected.forEach((destination, destinationIdx) => {
    const daysHere = base[destinationIdx];
    for (let i = 0; i < daysHere; i += 1) {
      const highlight = destination.highlights[i % destination.highlights.length];
      days.push({
        day: dayNumber,
        destinationName: destination.name,
        activity: highlight,
        overnight: `Overnight in ${destination.name}`,
        estimatedCostUSD: destination.costPerDayUSD[budgetTier],
      });
      dayNumber += 1;
    }
  });

  const totalEstimatedCostUSD = days.reduce((acc, day) => acc + day.estimatedCostUSD, 0);
  return {
    destinations: selected,
    durationDays,
    budgetTier,
    days,
    totalEstimatedCostUSD,
  };
}

export function ItineraryBuilder() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const sharedPlan = useMemo(() => parseSharedPlan(searchParams.get("s")), [searchParams]);
  const [step, setStep] = useState<number>(sharedPlan ? 4 : 1);
  const [selectedIds, setSelectedIds] = useState<number[]>(
    sharedPlan
      ? destinations.filter((destination) => sharedPlan.slugs.includes(destination.slug)).map((destination) => destination.id)
      : [],
  );
  const [durationDays, setDurationDays] = useState<number>(sharedPlan?.duration ?? 10);
  const [budgetTier, setBudgetTier] = useState<BudgetTier>(sharedPlan?.budget ?? "midrange");

  const selectedDestinations = useMemo(
    () => destinations.filter((destination) => selectedIds.includes(destination.id)),
    [selectedIds],
  );

  const itinerary = useMemo(
    () => (selectedDestinations.length > 0 ? buildItinerary(selectedDestinations, durationDays, budgetTier) : null),
    [selectedDestinations, durationDays, budgetTier],
  );

  const toggleDestination = (id: number) => {
    setSelectedIds((current) => {
      if (current.includes(id)) return current.filter((item) => item !== id);
      if (current.length >= 3) return current;
      return [...current, id];
    });
  };

  const startOver = () => {
    setStep(1);
    setSelectedIds([]);
    setDurationDays(10);
    setBudgetTier("midrange");
  };

  const copyItinerary = async () => {
    if (!itinerary) return;
    const destinationNames = itinerary.destinations.map((destination) => destination.name).join(", ");
    const dayLines = itinerary.days.map((day) => `Day ${day.day}: ${day.destinationName} — ${day.activity}`).join("\n");

    await navigator.clipboard.writeText(
      `My Nepal Itinerary — NepTrip
${destinationNames} | ${itinerary.durationDays} days | ${budgetLabels[itinerary.budgetTier]}

${dayLines}

Total estimated cost: USD ${itinerary.totalEstimatedCostUSD}
Plan your Nepal trip at neptrip.vercel.app`,
    );
  };

  const sharePlan = async () => {
    if (!itinerary) return;
    const payload: SharedPlanPayload = {
      slugs: itinerary.destinations.map((destination) => destination.slug),
      duration: itinerary.durationDays,
      budget: itinerary.budgetTier,
    };
    const encoded = btoa(JSON.stringify(payload));
    const shareUrl = `https://neptrip.vercel.app/plan?s=${encoded}`;
    router.push(`/plan?s=${encoded}`);
    await navigator.clipboard.writeText(shareUrl);
  };

  return (
    <div className="space-y-6">
      <Card className="bg-card">
        <CardHeader>
          <CardTitle>Plan My Trip</CardTitle>
          <p className="text-sm text-muted-foreground">Step {step} of 4</p>
        </CardHeader>
        <CardContent className="space-y-6">
          {step === 1 && (
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">Pick 1-3 destinations.</p>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {destinations.map((destination) => {
                  const active = selectedIds.includes(destination.id);
                  return (
                    <button
                      key={destination.id}
                      type="button"
                      onClick={() => toggleDestination(destination.id)}
                      className={`rounded-lg border p-3 text-left transition-colors ${
                        active
                          ? "border-primary bg-primary/10"
                          : "border-border bg-card hover:border-primary/40"
                      }`}
                    >
                      <p className="font-medium text-foreground">{destination.name}</p>
                      <p className="text-sm text-muted-foreground">{destination.tagline}</p>
                    </button>
                  );
                })}
              </div>
              <Button
                variant="default"
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                disabled={selectedIds.length === 0}
                onClick={() => setStep(2)}
              >
                Continue to duration
              </Button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">Select total trip duration.</p>
              <div className="flex flex-wrap gap-2">
                {durationOptions.map((option) => (
                  <Button
                    key={option}
                    variant={durationDays === option ? "default" : "outline"}
                    className={durationDays === option ? "bg-primary text-primary-foreground" : ""}
                    onClick={() => setDurationDays(option)}
                  >
                    {option} days
                  </Button>
                ))}
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setStep(1)}>
                  Back
                </Button>
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90" onClick={() => setStep(3)}>
                  Continue to budget
                </Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">Choose your daily budget style.</p>
              <div className="grid gap-2">
                {(Object.keys(budgetLabels) as BudgetTier[]).map((tier) => (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => setBudgetTier(tier)}
                    className={`rounded-lg border p-3 text-left ${
                      budgetTier === tier ? "border-primary bg-primary/10" : "border-border bg-card"
                    }`}
                  >
                    <p className="font-medium text-foreground">{budgetLabels[tier]}</p>
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setStep(2)}>
                  Back
                </Button>
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90" onClick={() => setStep(4)}>
                  Generate itinerary
                </Button>
              </div>
            </div>
          )}

          {step === 4 && itinerary && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="accent">{itinerary.durationDays} days</Badge>
                <Badge>{budgetLabels[itinerary.budgetTier]}</Badge>
              </div>
              <Separator />
              <div className="space-y-3">
                {itinerary.days.map((day) => (
                  <div key={day.day} className="rounded-lg border border-border bg-card p-3">
                    <p className="font-medium text-foreground">
                      Day {day.day} - {day.destinationName}
                    </p>
                    <p className="text-sm text-muted-foreground">{day.activity}</p>
                    <p className="text-sm text-muted-foreground">{day.overnight}</p>
                    <p className="text-sm font-medium text-foreground">Estimated: USD {day.estimatedCostUSD}</p>
                  </div>
                ))}
              </div>
              <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
                <p className="text-sm text-muted-foreground">Total trip estimate</p>
                <p className="font-heading text-2xl text-foreground">USD {itinerary.totalEstimatedCostUSD}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" onClick={startOver}>
                  Start Over
                </Button>
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90" onClick={copyItinerary}>
                  Copy Itinerary
                </Button>
                <Button variant="outline" onClick={sharePlan}>
                  Share this plan
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
