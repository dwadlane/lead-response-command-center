# Lead Response Command Center

**Demo with sample data.** A portfolio demo from Gaps2Gains. The company shown, Cedar Valley Heating & Air, is fictional and every number is invented.

The point: established service businesses lose paying customers when calls and messages go unanswered. This demo shows what that looks like day to day, and what it costs.

Want the real version for your business? Book a [Free 15-Minute Call](https://gaps2gains.com/diagnosis).

## What it does

- **Dashboard** for a fictional HVAC company: inquiries today, median first reply time, missed calls, a Still Waiting list, booked jobs, and estimated dollars at risk.
- **Leak Calculator**: the Owner enters monthly inquiries, percent unanswered, close rate and average job value. It shows estimated dollars lost a month and a year, with the formula and the Owner's own numbers filled in. The result is labeled an estimate.
- Light and dark themes, text size controls, and a layout that works on a phone.

The formula:

```
lost inquiries = monthly inquiries x unanswered %
lost jobs      = lost inquiries x close rate %
dollars a month = lost jobs x average job value
dollars a year  = dollars a month x 12
```

## Screenshots

| Desktop | Mobile |
| --- | --- |
| ![Dashboard on desktop](docs/screenshots/dashboard-desktop.png) | ![Dashboard on mobile](docs/screenshots/dashboard-mobile.png) |
| ![Leak Calculator on desktop](docs/screenshots/leak-calculator-desktop.png) | ![Leak Calculator on mobile](docs/screenshots/leak-calculator-mobile.png) |

Dark mode: [desktop](docs/screenshots/leak-calculator-desktop-dark.png), [mobile](docs/screenshots/leak-calculator-mobile-dark.png).

## What is upstream and what is new

**Upstream:** the app shell comes from [satnaing/shadcn-admin](https://github.com/satnaing/shadcn-admin) by Sat Naing (MIT license, kept in `LICENSE`). That is the Vite, React, TanStack Router, Tailwind and shadcn/ui setup, the sidebar and the `src/components/ui` components.

**Removed:** every unrelated template page (users, tasks, apps, chats, settings, sign in and sign up, error pages, help center), the sign-in provider, the data fetching and table libraries, and the template's tests.

**New in this repo:**
- Both pages: `src/features/dashboard` and `src/features/leak-calculator`.
- The calculation: `src/lib/leak.ts`, with tests.
- The invented sample data: `src/data/sample.ts`.
- The Gaps2Gains look (colors, fonts, theme toggle, text size control): `src/styles`, `src/components`.
- Hash-based routing so the build works on any plain static file host.
- Screenshot and interaction scripts in `scripts/`.

## Run it

Needs Node 20 or newer and pnpm.

```
pnpm install --ignore-scripts
pnpm dev          # http://localhost:5173
pnpm build        # static files in dist/
pnpm preview      # serve dist/ locally
pnpm test         # unit tests
pnpm screenshots  # needs: pnpm exec playwright install chromium
```

No accounts, no API keys, no network calls at run time. Fonts are bundled.

## Status

Tested on 2026-11-06:
- `pnpm build` (type check and production build) passes.
- `pnpm lint` passes.
- `pnpm test`: 5 unit tests pass (the leak formula, clamping of bad input, sample data totals, the median).
- A Playwright script opened both pages at desktop (1440 px) and mobile (390 px) in light and dark, found no horizontal scroll and no console errors, and saved the screenshots above.
- A Playwright script typed new numbers into the calculator and checked the result: 100 inquiries x 10% x 50% x $1,000 gives $5,000 a month and $60,000 a year.

Not tested: browsers other than Chromium, real phones, screen readers, and a deployed copy (nothing is deployed). The sample "now" is fixed at 2:40 PM so the dashboard does not change from day to day. The dashboard is a static picture of invented data, not a live inbox.

## License

MIT. Original copyright Sat Naing, kept in `LICENSE`.
