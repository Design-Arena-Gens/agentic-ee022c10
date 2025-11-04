# Photon Scout – Intelligent Photo Selection

Photon Scout is an AI-assisted dashboard designed for high-volume photography shoots. It triages
thousands of frames, surfaces the strongest candidates against the brief, aligns them with client
requirements, and packages the final selection for delivery.

## ✨ Highlights

- AI-driven quality scoring that spotlights highlight, consider, and backup frames
- Dynamic filters (score thresholds, focus, mood, lighting, faces) to steer curation in real time
- Client brief panel that tracks coverage against requirements and captures new requests instantly
- Selection staging workspace with delivery packaging, focus & lighting breakdowns, and send simulation
- Workflow timeline to keep the team aligned on the next action toward delivery

## 🚀 Getting Started

> Requires Node.js 18.17+ (the minimum supported version for Next.js 14).

### Installation

```bash
npm install
npm run dev
```

Visit `http://localhost:3000` to explore the dashboard.

### Production Build

```bash
npm run build
npm start
```

## 📂 Key Structure

```
src/
  app/               # App Router entry point & layout
  components/        # Dashboard building blocks
  lib/               # Scoring logic and seeded shoot data
```

## 🧠 How it Works

1. `src/lib/photoData.ts` seeds 60+ frames with metadata (scores, focus, lighting, tags).
2. `src/lib/analysis.ts` ranks frames, applies mood-aware weighting, and emits insights.
3. UI components render highlight tiers, filters, requirement coverage, and delivery tooling.

Feel free to swap in live data, wire up authentication, or integrate asset delivery tooling such as
PhotoShelter, Dropbox, or Frame.io.
