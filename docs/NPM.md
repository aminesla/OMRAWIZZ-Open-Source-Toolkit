# npm release preparation (not yet published)

Candidate: `@omrawizz/umrah-toolkit@0.1.0`. Registry availability and scope ownership must be confirmed by the maintainer. Keep `private: true` in the repository: the release helper removes it only from a disposable, allowlisted copy. No credentials or publishing workflow are required in GitHub.

## First release (existing public toolkit Codespace)

1. Open the existing Codespace for this public repository. Check `git status --short`; do not discard local changes. On main, synchronize with `git pull --ff-only`. Review the exact commit and ensure the corresponding GitHub Actions test run has passed.
2. Check `node --version` and `npm --version`. Staging requires Node >=22.14 and npm >=11.15, using mutually compatible versions. If Node is compatible but npm is too old, install a compatible npm CLI (for example `npm install --global npm@11.15.0`).
3. Run `node qa/first-release.mjs` for an offline release dry run. It runs unit and packaging checks and confirms the exact allowlist. Review the archive manifest. CI also runs browser and TypeScript tests.
4. On npmjs.com, verify ownership of the `omrawizz` user scope and that 2FA is enabled. Run `npm view @omrawizz/umrah-toolkit versions --json --registry=https://registry.npmjs.org/`. An E404 alone does not prove ownership or availability; a network or permission error is not an E404. If a package or staged placeholder exists, inspect it before proceeding; do not overwrite or reject another release.
5. Run `node qa/first-release.mjs --stage`. The helper verifies the npm username is `omrawizz` (opening web login if necessary), checks the exact file manifest, and stages the package without publishing 0.1.0. Never paste tokens, passwords or security codes into chat or commit them.
6. On npmjs.com, open Staged Packages and review the package name, version and contents. Approve with 2FA only if everything matches. For a new package, staging can expose a `0.0.0-stage` placeholder; it is not the release.
7. After approval, independently verify the public version and install it in a new temporary project:

   ```sh
   npm view @omrawizz/umrah-toolkit@0.1.0 version dist.integrity --registry=https://registry.npmjs.org/
   tmp="$(mktemp -d)"
   cd "$tmp"
   npm init -y
   npm install --ignore-scripts --registry=https://registry.npmjs.org/ @omrawizz/umrah-toolkit@0.1.0
   node --input-type=module -e "import {countNights} from '@omrawizz/umrah-toolkit'; if(countNights('2027-01-01','2027-01-03')!==2) process.exit(1); console.log('Registry smoke test passed')"
   ```

8. Only after registry verification, update the README and release notes, and create the GitHub release for the tested source commit. For subsequent versions, consider npm Trusted Publishing with a reviewed OIDC workflow and provenance; prefer staging and maintainer approval, without long-lived publishing tokens.

## Official references

- https://docs.npmjs.com/staged-publishing/
- https://docs.npmjs.com/cli/v11/commands/npm-stage/
- https://docs.npmjs.com/creating-and-publishing-scoped-public-packages/
- https://docs.npmjs.com/trusted-publishers/
