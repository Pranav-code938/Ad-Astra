# Ad Astra — Ad Insight Assistant

> Get daily insights on what's wrong with your ads and how to fix it. No marketing jargon, just clear actionable signals.

**⚠️ This is a prototype / proof-of-concept build.** All ad data is simulated, there is no real Meta Ads integration, and no data is stored or sent anywhere. This version exists to demonstrate the product concept, UX flow, and rule engine logic before a production build is developed.

---

<img width="1150" height="896" alt="Screenshot from 2026-04-10 19-55-04" src="https://github.com/user-attachments/assets/0d27f54a-efee-4af9-8736-0c629e48c93d" />


## What It Does

Ad Astra is a Meta Ads analytics companion that translates raw performance data into plain-language insights and concrete recommendations — built for business owners who want answers, not spreadsheets.

No dashboards to decode. No jargon to translate. Just a clear morning briefing.

---

<img width="1150" height="896" alt="Screenshot from 2026-04-10 19-55-11" src="https://github.com/user-attachments/assets/2067ed18-b888-4a2a-9a0d-221841666de0" />




## Prototype Scope

This version is intentionally limited. Here's what's real and what's mocked:

| Feature | Status |
|---|---|
| UI / UX flow | ✅ Fully built |
| Rule engine logic | ✅ Fully working |
| Insight generation | ✅ Fully working |
| Ad metrics data | 🟡 Simulated (hardcoded mock) |
| Meta Ads OAuth | 🟡 Dummy button (no real connection) |
| Database / persistence | ❌ None (in-memory only) |
| Email / WhatsApp delivery | ❌ Not implemented |
| User authentication | ❌ Not implemented |

---

## Features

### Rule-Based Issue Detection
Ad Astra automatically detects four common failure patterns:


<img width="1150" height="896" alt="Screenshot from 2026-04-10 19-55-26" src="https://github.com/user-attachments/assets/9aae7b2d-c598-4785-8141-6ecd80f9ec24" />


| Issue | Trigger |
|---|---|
| **High CPA** | Cost per conversion exceeds your target |
| **CTR Drop** | Click-through rate fell more than 20% vs. prior period |
| **Audience Fatigue** | Ad frequency exceeds 3.5x |
| **Low Conversion Efficiency** | Spent over $2,000 with fewer than 3 conversions |

### AI-Style Insight Generation
Detected issues are combined into a readable, human-friendly summary that explains what's wrong and why — like a media buyer giving you a quick verbal debrief.

### Health Status at a Glance
- 🟢 **GOOD** — No significant issues
- 🟠 **AVERAGE** — One issue detected
- 🔴 **POOR** — Two or more issues detected

### Simulate Next Day
Hit the "Simulate Next Day" button to randomly generate new ad data and watch the rule engine and insights update in real time. Useful for demos and stress-testing the logic.

### Light / Dark Mode
Full theme support with a one-click toggle on every page.

---

## App Flow

Landing Page → Onboarding Form → Dashboard


1. **Landing** — Brand introduction and call to action
2. **Onboarding** — Simulate connecting Meta Ads, then configure your business goal, conversion event, target CPA, daily budget, and preferred delivery method
3. **Dashboard** — Your daily briefing: health status, metrics cards, flagged issues, AI insight, and recommended actions

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React + Vite + TypeScript |
| Routing | Wouter |
| Styling | Tailwind CSS + shadcn/ui |
| Theming | next-themes |
| Forms | React Hook Form + Zod |
| API Client | TanStack React Query (auto-generated hooks) |
| Backend | Node.js + Express 5 |
| API Contract | OpenAPI 3.1 → Orval codegen |
| Monorepo | pnpm workspaces |

---

## What a Production Version Would Include

- Real Meta Ads API integration via OAuth
- Persistent user accounts and campaign history
- Scheduled daily briefings via Email and WhatsApp
- Multi-account support
- Trend graphs over time
- Customizable alert thresholds
