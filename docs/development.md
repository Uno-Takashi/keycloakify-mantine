# Development

## Structure

```text
kits/mantine9/          the contract implemented with Mantine 9 — the only place that knows it
src/login/
  ui-contract.ts        what a page may ask of the component library (types only)
  pages/                the 38 pages; *.stories.tsx are copies of Keycloakify's stories
  components/           parts shared by pages (identity providers, passkey button)
  Template.tsx          the frame of every page: brand, language menu, card, message
  UserProfileFormFields.tsx   the fields of the user profile, as configured in the realm
  settings.ts           environment variables -> settings
  colorScheme.ts        which colour scheme, and how the user changes it
  KcPage.tsx            chooses the page
```

The pages import the kit as `#ui`. A kit is one major version of the library and gives its own jars;
[versioning.md](versioning.md) says how versions are numbered and how a kit is added.

Everything outside `kits/` is the same, byte for byte, in the sister themes for other component libraries. A change
there belongs in all of them; compare with `git hash-object`.

`specs/` holds the specification (Spec Kit). `specs/001-login-theme/contracts/page-porting.md` says how a page is
written, `.specify/memory/constitution.md` what must always hold.

## Checks

| Command                                    | What it proves                                                                                                                                      |
| ------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm typecheck`                           | Types, including that every page Keycloakify knows has a page here                                                                                  |
| `pnpm lint`, `pnpm format:check`           | oxlint and oxfmt                                                                                                                                    |
| `pnpm test`                                | Unit tests: the settings, the colour scheme, the UI contract, the architecture rules, and the parity of every story with Keycloakify's default page |
| `pnpm test:e2e`                            | The built jar in Keycloak, in three browsers                                                                                                        |
| `pnpm build-storybook && pnpm screenshots` | A picture of every story in `artifacts/screenshots/`                                                                                                |

`pnpm check` runs the first three rows.

### End-to-end tests

They need Docker and the jar (`pnpm build-keycloak-theme`). Two Keycloak servers are started, one plain and one
with the theme's settings in its environment, and removed afterwards.

```bash
pnpm test:e2e --project=chromium
```

Firefox and WebKit need system libraries (`pnpm exec playwright install --with-deps`). Without them, run the
tests in Playwright's container against servers started by hand:

```bash
node tests/e2e/servers.ts up
docker run --rm --network host --ipc host --user "$(id -u):$(id -g)" -e HOME=/tmp -e E2E_KEYCLOAK_RUNNING=1 \
    -v "$PWD:/work" -w /work mcr.microsoft.com/playwright:v1.66.1-noble node_modules/.bin/playwright test
node tests/e2e/servers.ts down
```

While the servers are up the theme can be looked at in a browser: <http://localhost:18090/realms/e2e/account/>
(user `alice`, password `correct horse`). The port is `e2ePort` in `tests/library.ts`.

## Updating Keycloakify

```bash
pnpm update keycloakify
pnpm sync-stories        # copies the stories again
pnpm check
```

A new page of Keycloakify is a compile error in `KcPage.tsx` until it has a page here.

## A pull request

Small, with its entry under `## Unreleased` in `CHANGELOG.md`, and pictures when the look changes.

## Releasing

[versioning.md](versioning.md) says which number comes next.

1. In a pull request, set `version` in `package.json` and give the entries under `## Unreleased` in `CHANGELOG.md`
   a heading such as `## [0.2.0] - 2027-01-31`.
2. Merge it, then push the tag: `git tag v0.2.0 && git push origin v0.2.0`.

`.github/workflows/release.yml` runs every check again on the tag and publishes the jars it tested.
