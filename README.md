# BAML in 100 Seconds

This repository contains the demo project for the “BAML in 100 Seconds” video.
It showcases a typed BAML workflow that powers a tiny Next.js UI. The example
app generates a “City Sprint” mini-itinerary for any city and vibe you enter.

## Project Layout

- `baml/` – BAML source defining the `CityGuide` output struct and planner.
- `ui/` – Minimal Next.js application that calls the BAML planner and renders
  the typed results.

## Getting Started

1. Install dependencies:

   ```bash
   cd ui
   npm install
   ```

2. Generate BAML bindings (after installing the `baml` CLI):

   ```bash
   cd baml
   baml generate --out ../ui/lib/baml
   ```

3. Start the Next.js dev server:

   ```bash
   cd ../ui
   npm run dev
   ```

## Demo Flow

1. Change the `highlight` field in `city_guide.baml` from a single `Highlight`
   to `highlights: Highlight[]`.
2. Regenerate the bindings and refresh the UI – the cards instantly expand to
   show multiple highlights, thanks to the typed contract.

