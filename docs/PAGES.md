# Free browser demo

Deploy from the repository's **Settings → Pages → Build and deployment → Deploy from a branch → main → /(root) → Save**. The expected project URL is https://aminesla.github.io/OMRAWIZZ-Open-Source-Toolkit/ (only after Pages is enabled and deployment succeeds).

For a local preview, serve the repository root with a static HTTP server (for example `python -m http.server 8000 --bind 127.0.0.1`), then visit http://127.0.0.1:8000/. JavaScript modules require HTTP rather than opening the HTML directly.

The demo is independent: no external scripts, APIs, analytics, accounts, live prices, commercial site, or database. Values remain in the current page memory and are cleared on reload. GitHub as host may process normal access logs. All amounts are user-supplied in one of five two-decimal currencies; no currency conversion. Distance is straight-line only. The UI supports French, Arabic (RTL) and English; French is the default. Test with `npm test`. For browser QA, check each calculator and invalid input, language switching without losing entered values, keyboard navigation, and narrow/mobile screens.

## If the public URL returns 404

Confirm Settings → Pages has source main / (root), not /docs, and inspect Actions for the pages build and deployment run. The entry file index.html and .nojekyll are at the root. If no build starts, an administrator with a verified GitHub email can make a genuine documentation update through the GitHub web interface; see https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site. Do not modify the commercial repository or custom domain. Browser QA runs against a local static server in CI and is distinct from verifying the public Pages URL.

## Alternative: explicit GitHub Actions deployment

A workflow named **Deploy public toolkit** is available. In Settings → Pages → Build and deployment, choose **GitHub Actions** as Source. Then open Actions → Deploy public toolkit → Run workflow → main. It tests the library, stages only the HTML, CSS and JS demo assets and deploys them via GitHub Pages. No credentials or commercial repository files are required. If the run fails, inspect the deployment job. A successful CI test does not prove a public site is deployed; verify the URL separately.
