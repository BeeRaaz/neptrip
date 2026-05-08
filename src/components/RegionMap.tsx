"use client";

import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface Region {
  id: string;
  name: string;
  blurb: string;
  path: string;
}

const regions: Region[] = [
  {
    id: "kathmandu",
    name: "Kathmandu Valley",
    blurb: "Historic squares, sacred temples, and dense urban heritage routes.",
    path: "M150 120 L220 95 L260 120 L210 155 Z",
  },
  {
    id: "pokhara",
    name: "Pokhara",
    blurb: "Lake city and adventure gateway with wide Annapurna views.",
    path: "M80 125 L140 105 L165 130 L130 165 L90 150 Z",
  },
  {
    id: "chitwan",
    name: "Chitwan",
    blurb: "Subtropical plains with safari zones and Tharu communities.",
    path: "M110 180 L185 170 L195 210 L130 225 Z",
  },
  {
    id: "everest",
    name: "Everest/Khumbu",
    blurb: "High alpine Sherpa region leading toward Everest Base Camp.",
    path: "M260 95 L330 80 L355 110 L300 145 L265 130 Z",
  },
  {
    id: "annapurna",
    name: "Annapurna",
    blurb: "Classic trekking corridors over varied climate and terrain.",
    path: "M165 95 L235 70 L275 90 L220 120 L180 115 Z",
  },
  {
    id: "mustang",
    name: "Mustang",
    blurb: "Rain-shadow desert valleys and ancient walled settlements.",
    path: "M200 40 L280 25 L320 55 L255 80 L215 75 Z",
  },
];

export function RegionMap() {
  const [activeRegionId, setActiveRegionId] = useState<string>("kathmandu");
  const activeRegion = regions.find((region) => region.id === activeRegionId) ?? regions[0];

  return (
    <Card className="bg-card">
      <CardHeader>
        <CardTitle>Explore Nepal by Region</CardTitle>
        <p className="text-sm text-muted-foreground">Tap a zone on the map to see its travel character.</p>
      </CardHeader>
      <CardContent className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <div className="overflow-hidden rounded-lg border border-border bg-card p-3">
          <svg viewBox="0 0 420 260" className="h-full w-full">
            <path d="M35 175 L95 105 L215 35 L375 70 L400 130 L340 200 L205 235 L70 225 Z" fill="#EFE5D6" />
            {regions.map((region) => (
              <path
                key={region.id}
                d={region.path}
                fill={region.id === activeRegionId ? "#1B4332" : "#D4A843"}
                fillOpacity={region.id === activeRegionId ? 0.95 : 0.5}
                stroke="#1B4332"
                strokeWidth="2"
                className="cursor-pointer transition-all"
                onClick={() => setActiveRegionId(region.id)}
              />
            ))}
          </svg>
        </div>
        <div className="space-y-3 rounded-lg border border-border bg-card p-4">
          <Badge variant="accent">{activeRegion.name}</Badge>
          <p className="font-heading text-2xl text-foreground">{activeRegion.name}</p>
          <p className="text-sm leading-relaxed text-muted-foreground">{activeRegion.blurb}</p>
        </div>
      </CardContent>
    </Card>
  );
}
