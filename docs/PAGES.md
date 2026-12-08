# Free browser demo

Deploy from the repository's **Settings → Pages → Build and deployment → Deploy from a branch → main → /(root) → Save**. The expected project URL is https://aminesla.github.io/OMRAWIZZ-Open-Source-Toolkit/ (only after Pages is enabled and deployment succeeds).

For a local preview, serve the repository root with a static HTTP server (for example `python -m http.server 8000 --bind 127.0.0.1`), then visit http://127.0.0.1:8000/. JavaScript modules require HTTP rather than opening the HTML directly.

The demo is independent: no external scripts, APIs, analytics, accounts, live prices, commercial site, or database. Values remain in the current page memory and are cleared on reload. GitHub as host may process normal access logs. All amounts are user-supplied in one of five two-decimal currencies; no currency conversion. Distance is straight-line only. The UI supports French, Arabic (RTL) and English; French is the default. Test with `npm test`. For browser QA, check each calculator and invalid input, language switching without losing entered values, keyboard navigation, and narrow/mobile screens.
