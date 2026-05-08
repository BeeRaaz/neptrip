"use client";

import { useMemo, useState } from "react";

import { destinations } from "@/data/destinations";
import { DestinationCard } from "@/components/DestinationCard";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const regions = ["All", ...Array.from(new Set(destinations.map((d) => d.region)))];
const activityTypes = ["all", "trekking", "wildlife", "culture", "adventure"] as const;

type ActivityType = (typeof activityTypes)[number];

export function DestinationsExplorer() {
  const [region, setRegion] = useState<string>("All");
  const [activity, setActivity] = useState<ActivityType>("all");

  const filtered = useMemo(() => {
    return destinations.filter((destination) => {
      const regionMatch = region === "All" || destination.region === region;
      const activityMatch = activity === "all" || destination.activities.includes(activity);
      return regionMatch && activityMatch;
    });
  }, [region, activity]);

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <p className="text-sm text-muted-foreground">Filter by region</p>
        <div className="flex flex-wrap gap-2">
          {regions.map((regionItem) => (
            <Button
              key={regionItem}
              variant={region === regionItem ? "default" : "outline"}
              className={region === regionItem ? "bg-primary text-primary-foreground" : ""}
              onClick={() => setRegion(regionItem)}
            >
              {regionItem}
            </Button>
          ))}
        </div>
      </div>

      <Tabs defaultValue="all" onValueChange={(next) => setActivity(next as ActivityType)}>
        <TabsList>
          {activityTypes.map((activityItem) => (
            <TabsTrigger key={activityItem} value={activityItem}>
              {activityItem === "all" ? "All activities" : activityItem}
            </TabsTrigger>
          ))}
        </TabsList>
        {activityTypes.map((activityItem) => (
          <TabsContent key={activityItem} value={activityItem} />
        ))}
      </Tabs>

      <div className="grid gap-6 sm:grid-cols-2">
        {filtered.map((destination) => (
          <DestinationCard key={destination.id} destination={destination} />
        ))}
      </div>
    </div>
  );
}
