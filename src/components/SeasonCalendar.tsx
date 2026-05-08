"use client";

import { useState } from "react";

import { seasons } from "@/data/seasons";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function SeasonCalendar() {
  const [activeMonth, setActiveMonth] = useState<number>(10);
  const active = seasons.find((month) => month.month === activeMonth) ?? seasons[0];

  return (
    <Card className="bg-card">
      <CardHeader>
        <CardTitle>Best Season by Month</CardTitle>
        <p className="text-sm text-muted-foreground">Select any month to see where conditions are usually most favorable.</p>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
          {seasons.map((month) => (
            <button
              key={month.month}
              type="button"
              onClick={() => setActiveMonth(month.month)}
              className={`rounded-md border px-3 py-2 text-sm ${
                activeMonth === month.month
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground"
              }`}
            >
              {month.monthName.slice(0, 3)}
            </button>
          ))}
        </div>

        <div className="rounded-lg border border-border bg-card p-4">
          <p className="font-heading text-2xl text-foreground">{active.monthName}</p>
          <p className="mt-2 text-sm text-muted-foreground">{active.notes}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {active.idealRegions.map((region) => (
              <Badge key={region} variant="accent">
                {region}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
