# NepTrip

NepTrip is an editorial-style Nepal travel planner built for foreign tourists.  
It helps travelers discover destinations, choose the right season, estimate costs, and generate a practical multi-stop itinerary using rule-based logic.

## Highlights

- Curated destination library with 8 Nepal regions and routes
- Destination explorer with filters by region and activity type
- Dynamic destination detail pages (`/destinations/[slug]`)
- Interactive season calendar (month-by-month regional guidance)
- Regional cost estimator with live exchange rates and fallback rates
- Rule-based itinerary builder (1-3 destinations, 7/10/14/21 days, budget tier)
- Fully responsive UI with a premium Nepal-specific visual direction

## Tech Stack

- Next.js 16 (App Router)
- React 19 + TypeScript
- Tailwind CSS v4
- shadcn/ui style components (with Base UI primitives)
- `next/font/google` for typography (`Playfair Display` + `DM Sans`)

## Design System

- **Background:** `#FAF8F4`
- **Primary:** `#1B4332`
- **Accent:** `#D4A843`
- **Muted text:** `#6B6560`
- Semantic Tailwind tokens are used across the app (`bg-background`, `text-foreground`, `bg-card`, `text-muted-foreground`, etc.) for consistency and easier theming.

## Project Structure

```text
src/
  app/
    page.tsx
    destinations/
      page.tsx
      [slug]/page.tsx
    plan/page.tsx
    seasons/page.tsx
    cost/page.tsx
  components/
    Navbar.tsx
    Footer.tsx
    DestinationCard.tsx
    DestinationsExplorer.tsx
    ItineraryBuilder.tsx
    SeasonCalendar.tsx
    RegionMap.tsx
    CostEstimator.tsx
    ui/
  data/
    destinations.ts
    seasons.ts
    costs.ts
  types/
    index.ts
```

## Getting Started

### 1) Install dependencies

```bash
pnpm install
```

### 2) Start the development server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available Scripts

- `pnpm dev` - Start local development server
- `pnpm lint` - Run ESLint
- `pnpm build` - Create production build
- `pnpm start` - Run production server

## Core Routes

- `/` - Homepage
- `/destinations` - Full destination explorer
- `/destinations/[slug]` - Destination detail page
- `/plan` - Itinerary builder
- `/seasons` - Season calendar + region map
- `/cost` - Cost estimator

## Data Model Notes

- All travel content is static TypeScript data (no database in MVP).
- Destination records include:
  - best months
  - difficulty
  - activities/tags
  - permits
  - travel logistics
  - per-tier daily costs
- Itinerary generation is deterministic and rule-based (no external AI API).

## Currency Conversion Behavior

`CostEstimator` fetches rates from:

- `https://api.exchangerate-api.com/v4/latest/USD`

Supported currencies:

- USD (default), GBP, EUR, AUD, INR

If API fetch fails, the app automatically falls back to predefined approximate rates and labels the result clearly.

## MVP Scope

This version intentionally excludes:

- authentication
- bookings/payments
- database persistence
- external image hosting
- external map libraries

## Roadmap Ideas

- Saved itineraries (local storage + optional auth later)
- More granular trekking difficulty and altitude warnings
- Transport planner between selected destinations
- Packing suggestions by season and region
- Permit fee calculator per itinerary
