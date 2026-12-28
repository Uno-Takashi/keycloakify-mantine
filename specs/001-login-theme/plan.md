# Implementation Plan: Mantine login theme

**Branch**: `001-login-theme` | **Date**: 2026-12-28 | **Spec**: [spec.md](spec.md)

## Summary

A Keycloakify 11 project in which every login page is rewritten against a small UI contract, and the contract is
implemented with Mantine 9. Parity with Keycloakify's default pages is tested from Keycloakify's own stories;
behaviour is tested in a real Keycloak in three browsers.

## Technical Context

- **Language**: TypeScript 7, React 19
- **Dependencies**: Keycloakify 11.16, Mantine 9.9 (core and hooks), Tabler Icons 3, Simple Icons 16
- **Build**: Vite 8, pnpm 12; the jar is packed by Keycloakify with Maven
- **Checks**: oxlint 1.99, oxfmt 0.84, Vitest 5 (jsdom), Playwright 1.66 with axe, Storybook 11
- **Target**: Keycloak 26.8 (jar for 22 to 25 is built, not tested); Chromium, Firefox, WebKit
- **Constraints**: no stylesheet of the default theme; forms posted by the browser; no ESLint, no Prettier

## Constitution Check

| Principle                         | How the plan meets it                                                                      |
| --------------------------------- | ------------------------------------------------------------------------------------------ |
| I. Keycloak stays Keycloak        | `tests/unit/parity.test.tsx` over all 138 stories                                          |
| II. One door to the library       | `tests/unit/architecture.test.ts`; `uiKit: UiKit`                                          |
| III. Mantine first                | Mantine's theme, CSS variables and style props; custom CSS only in `ui/shell.css`          |
| IV. Proven, not claimed           | `tests/e2e`, `docs/compatibility.md`                                                       |
| V. Usable by everyone             | contract tests for names and keyboard; axe in the e2e tests; `docs/limits.md` for contrast |
| VI. Configured without rebuilding | `settings.ts`, `tests/unit/settings.test.ts`, `tests/e2e/settings.spec.ts`                 |

## Structure

See [docs/development.md](../../docs/development.md). Contracts: [page-porting.md](contracts/page-porting.md)
(pages) and [ui-kit.md](contracts/ui-kit.md) (the library).

## Phases

1. **Skeleton**: starter, latest versions, oxlint/oxfmt, the contract, the Mantine kit, login and register.
2. **Pages**: the other 36 pages, four groups in parallel, each against `page-porting.md`.
3. **Proof**: parity test, contract tests, architecture test; jar; end-to-end tests; axe.
4. **Look**: pictures of every story, light and dark, phone width; fix what is seen.
5. **Hand-over**: documentation, CI, Dev Container; `ui-kit.md` for the sister themes.

## Risks

- `@keycloakify/login-ui` may replace the page API of Keycloakify 11. The pages are then ported once more; the
  kit and the tests stay.
- Mantine's whole stylesheet is loaded (272 kB, 39 kB gzip) although the pages use about thirty of its
  components. The JavaScript of the pages and the kit is 362 kB (109 kB gzip).
