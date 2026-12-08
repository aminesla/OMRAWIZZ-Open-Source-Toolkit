# OMRAWIZZ Open Source Toolkit

Offline JavaScript utilities for pilgrimage travel planning. Independent from any commercial OMRAWIZZ service. No runtime dependencies, account, API, database, telemetry, or live booking integration.

[Français](docs/FR.md) · [العربية](docs/AR.md)

## Free browser demo

Four calculators with French, Arabic (RTL) and English support. No signup, analytics, external scripts or booking. [Pages deployment and local preview](docs/PAGES.md). The expected public URL after activation is https://aminesla.github.io/OMRAWIZZ-Open-Source-Toolkit/.

## Getting started

Node.js 22 or newer. From the repository directory:

```sh
npm test
npm run example
```

```js
import { calculateBudget, countNights, distanceKm, planStays, compareOffers } from './src/index.js';
const budget = calculateBudget({
  travelers: 2, currency: 'EUR',
  perPerson: [{label: 'Example flight', amount: 20000}],
  group: [{label: 'Example lodging', amount: 15000}]
});
console.log(budget.total); // 55000 minor units = EUR 550 (synthetic example)
```

| Function | Contract |
| --- | --- |
| `calculateBudget` | Separate per-person and group costs; returns integer minor-unit totals, rounded-down average and remainder. |
| `countNights` | ISO calendar dates, checkout excluded; same-day returns zero. |
| `distanceKm` | Coordinates `{lat, lon}` in degrees; approximate spherical great-circle distance, not a route. |
| `planStays` | Ordered non-overlapping positive-night stays `{city, checkIn, checkOut}`; reports gaps separately. |
| `compareOffers` | Sorts `{id, currency, travelers, total}` by cost for identical party size and currency, without mutation. |

The caller supplies the currency's minor-unit convention and all prices. Currency codes are syntax-checked, not validated against a live registry. No exchange-rate conversions. Always independently verify offer inclusions, dates, current prices, walking routes, official travel and religious requirements. These functions provide calculations only; no travel sales or religious guidance. All examples are fictitious. The library works as a local module; no npm package has been published.

## Contribute

See [CONTRIBUTING](CONTRIBUTING.md), [security guidance](SECURITY.md) and [roadmap](docs/ROADMAP.md). Use synthetic data only; do not submit credentials or traveler details. MIT license covers this repository's code, not commercial OMRAWIZZ systems, names or logos.
