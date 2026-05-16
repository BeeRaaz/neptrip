import { NextResponse } from "next/server";

const EXTERNAL_RATES_URL = "https://api.exchangerate-api.com/v4/latest/USD";

export async function GET() {
  try {
    const response = await fetch(EXTERNAL_RATES_URL, {
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      return NextResponse.json({ error: "Unable to fetch live rates." }, { status: 502 });
    }

    const data = (await response.json()) as { rates?: Record<string, number> };
    return NextResponse.json(
      { rates: data.rates ?? {} },
      {
        headers: {
          "Cache-Control": "public, s-maxage=3600",
        },
      },
    );
  } catch {
    return NextResponse.json({ error: "Unable to fetch live rates." }, { status: 502 });
  }
}
