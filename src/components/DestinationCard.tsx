import Link from "next/link";

import type { Destination } from "@/types";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

interface DestinationCardProps {
  destination: Destination;
}

export function DestinationCard({ destination }: DestinationCardProps) {
  const bestSeason = destination.bestMonths
    .slice(0, 2)
    .map((month) => monthNames[month - 1])
    .join(" - ");

  return (
    <Card className="flex h-full flex-col overflow-hidden bg-card">
      <div
        className="h-58 w-full border-b border-border"
        style={{ backgroundColor: destination.imageColor }}
        aria-label={`${destination.name} color placeholder`}
      />
      <CardHeader className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="muted">{destination.region}</Badge>
          <Badge variant="accent">Best: {bestSeason}</Badge>
        </div>
        <CardTitle>{destination.name}</CardTitle>
        <CardDescription>{destination.tagline}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm leading-relaxed text-muted-foreground">{destination.description}</p>
        <div className="flex flex-wrap gap-2">
          {destination.activities.slice(0, 3).map((activity) => (
            <Badge key={activity} variant="default" className="capitalize">
              {activity}
            </Badge>
          ))}
        </div>
        <p className="text-sm font-medium text-foreground">
          USD {destination.costPerDayUSD.budget} - {destination.costPerDayUSD.luxury} / day
        </p>
      </CardContent>
      <CardFooter className="mt-auto">
        <Link
          href={`/destinations/${destination.slug}`}
          className={buttonVariants({ className: "w-full" })}
        >
          Explore destination
        </Link>
      </CardFooter>
    </Card>
  );
}
