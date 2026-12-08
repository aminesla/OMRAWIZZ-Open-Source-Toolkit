# npm release preparation (not yet published)

Candidate name: @omrawizz/umrah-toolkit, first version 0.1.0. The name and scope ownership are not yet confirmed. The package is intentionally marked private to prevent accidental publication. No runtime dependencies, registry credentials or publish workflow are included.

## Before first publication

1. Sign into npmjs.com with your own account; enable two-factor authentication. Create or verify the omrawizz scope belongs to you (npm user or organization). Check the exact name and ownership with npm view @omrawizz/umrah-toolkit and npm whoami. A missing package does not establish namespace ownership.
2. Review the package allowlist. Run npm test and npm run check:package; this creates a local archive and tests it offline, with no upload. Review npm pack --dry-run output.
3. After owner approval and scope verification, remove private:true in a reviewed commit. From that exact commit, run npm publish --access public interactively with 2FA. Never share passwords, OTPs or npm tokens in chat or commits.
4. Confirm npm view @omrawizz/umrah-toolkit version and install the published version in a clean test project.
5. For future releases, configure npm Trusted Publishing for the exact repository and an explicitly reviewed workflow; use OIDC and provenance, preferably staged publishing with maintainer approval. Do not add long-lived publishing tokens.

References: https://docs.npmjs.com/creating-and-publishing-scoped-public-packages/ and https://docs.npmjs.com/trusted-publishers/

## Release checks

The package includes TypeScript declarations and a restricted file list. CI checks the archive, local installation, type signatures and browser behavior. Keep private:true until scope ownership is established. A first registry release must be approved by the owner; do not publish credentials or use the commercial site's infrastructure.

## Mobile-friendly first release (Codespaces)

In the public toolkit Codespace on main, run `git pull --ff-only && node qa/first-release.mjs --stage`. The helper checks the library and package, verifies a strict list of public files, and prepares a disposable publishable copy while retaining private:true in Git. It verifies the authenticated npm username is omrawizz and opens npm web login if necessary. Use Node >=22.14 and npm >=11.15. The helper stages the release; it does not approve it. Sign in to npmjs.com, review Staged Packages and approve with 2FA. The first stage may create a public 0.0.0-stage placeholder. No token, secret, or password belongs in GitHub or chat. Without --stage, the helper only performs an offline package dry run. See https://docs.npmjs.com/staged-publishing/.
