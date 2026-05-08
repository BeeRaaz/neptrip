"use client";

import { useEffect, useMemo, useState } from "react";

import { regionCosts } from "@/data/costs";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectItem } from "@/components/ui/select";

type CurrencyCode = "USD" | "GBP" | "EUR" | "AUD" | "INR";

const fallbackRates: Record<CurrencyCode, number> = {
  USD: 1,
  GBP: 0.79,
  EUR: 0.92,
  AUD: 1.5,
  INR: 83.5,
};

export function CostEstimator() {
  const [currency, setCurrency] = useState<CurrencyCode>("USD");
  const [rates, setRates] = useState<Record<CurrencyCode, number>>(fallbackRates);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    const fetchRates = async () => {
      try {
        const response = await fetch("https://api.exchangerate-api.com/v4/latest/USD");
        if (!response.ok) throw new Error("Rate fetch failed.");
        const data = (await response.json()) as { rates: Partial<Record<CurrencyCode, number>> };
        const merged: Record<CurrencyCode, number> = {
          USD: data.rates.USD ?? fallbackRates.USD,
          GBP: data.rates.GBP ?? fallbackRates.GBP,
          EUR: data.rates.EUR ?? fallbackRates.EUR,
          AUD: data.rates.AUD ?? fallbackRates.AUD,
          INR: data.rates.INR ?? fallbackRates.INR,
        };
        setRates(merged);
        setIsLive(true);
      } catch {
        setRates(fallbackRates);
        setIsLive(false);
      }
    };

    void fetchRates();
  }, []);

  const converted = useMemo(() => {
    const rate = rates[currency];
    return regionCosts.map((row) => ({
      ...row,
      budget: Math.round(row.daily.budget * rate),
      midrange: Math.round(row.daily.midrange * rate),
      luxury: Math.round(row.daily.luxury * rate),
    }));
  }, [currency, rates]);

  return (
    <Card className="bg-card">
      <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <CardTitle>Regional Cost Guide</CardTitle>
          <p className="text-sm text-muted-foreground">Daily estimates for accommodation, food, transport, and local activities.</p>
        </div>
        <div className="w-full sm:w-48">
          <Select value={currency} onChange={(event) => setCurrency(event.target.value as CurrencyCode)}>
            <SelectItem value="USD">USD</SelectItem>
            <SelectItem value="GBP">GBP</SelectItem>
            <SelectItem value="EUR">EUR</SelectItem>
            <SelectItem value="AUD">AUD</SelectItem>
            <SelectItem value="INR">INR</SelectItem>
          </Select>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <Badge variant={isLive ? "default" : "muted"}>{isLive ? "Live rates" : "Approximate rates"}</Badge>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[620px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left text-muted-foreground">
                <th className="py-2 pr-4 font-medium">Region</th>
                <th className="py-2 pr-4 font-medium">Budget</th>
                <th className="py-2 pr-4 font-medium">Mid-range</th>
                <th className="py-2 pr-4 font-medium">Luxury</th>
                <th className="py-2 font-medium">Notes</th>
              </tr>
            </thead>
            <tbody>
              {converted.map((row) => (
                <tr key={row.region} className="border-b border-border/50 align-top">
                  <td className="py-3 pr-4 font-medium text-foreground">{row.region}</td>
                  <td className="py-3 pr-4">
                    {currency} {row.budget}
                  </td>
                  <td className="py-3 pr-4">
                    {currency} {row.midrange}
                  </td>
                  <td className="py-3 pr-4">
                    {currency} {row.luxury}
                  </td>
                  <td className="py-3 text-muted-foreground">{row.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
