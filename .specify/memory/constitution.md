# keycloakify-mantine Constitution

## Core Principles

### I. Keycloak Stays Keycloak

The theme changes how Keycloak's login pages look, never what they do. Every form, the values it posts, every
submit button, link and element id that Keycloak, its scripts or people's end-to-end tests rely on is the same as
in Keycloakify's default theme. An automated test compares each page with the default one, drawn from the same
data, and a page is not done before that test passes.

### II. One Door to the Component Library

Pages, the template and the user profile form know only the UI contract (`src/login/ui-contract.ts`). The component
library is imported in its kit (a folder in `kits/`) and nowhere else; an automated test enforces it. Everything outside
`kits/` is shared, byte for byte, with the sister themes built on other component libraries, so a fix
there belongs in all of them.

### III. Mantine First

Inside a kit, components are Mantine's own, used as its documentation describes. Colours, radii,
spacing and fonts come from Mantine's theme and its CSS variables, so the dark scheme and a changed primary colour
keep working. Custom CSS is written only for the layout of the page around the card.

### IV. Proven, Not Claimed

A Keycloak version, a browser or a page is supported only while a test runs against it. The theme is tried in a
real Keycloak, in Chromium, Firefox and WebKit: signing in, a wrong password, registering, and resetting a
password must work with the built jar. Nothing is described as supported in the documentation without a test.

### V. Usable by Everyone

Every control has a name a screen reader can announce, can be reached and operated with the keyboard in the order
it is seen, and reports errors in text, not by colour alone. Pages are checked with axe. The texts are Keycloak's
own, in the languages Keycloak ships; the few texts the theme adds are translated.

### VI. Configured Without Rebuilding

What an administrator may reasonably want to change (colour, radius, logo, layout, colour scheme) is an
environment variable of the Keycloak server, documented in `docs/configuration.md`. A value that is not
understood is ignored: a typing mistake never breaks the login page.

### VII. Its Own Version Number

The theme follows Semantic Versioning with its own number, never the component library's. Each major version of the
library is a kit in `kits/` with its own jars, and all kits share the pages. The newest major version and the one before
it are supported; adding one is a minor version of the theme, removing one a major version (`docs/versioning.md`).

## Technology Constraints

- Keycloakify 11 on React, Vite and TypeScript, at their latest stable versions; pnpm.
- Lint with oxlint, format with oxfmt. ESLint and Prettier are not used.
- Runtime dependencies are Keycloakify, React, Mantine (core and hooks), Tabler Icons and Simple Icons. Adding one
  needs a reason in the pull request.
- The stories in `src/login/pages/*.stories.tsx` are copies of Keycloakify's and are never edited
  (`scripts/sync-stories.mjs`).
- Code and markup of other Keycloak themes are not copied.

## Development Workflow

- Specifications live in `specs/` (Spec Kit). GitHub Flow with small pull requests; pictures of a visual change
  are attached to its pull request.
- Gates before a change is done: `pnpm typecheck`, `pnpm lint`, `pnpm format:check`, `pnpm test`, and for changes
  to pages or `kits/` also `pnpm test:e2e`.
- Every pull request adds its entry under `## Unreleased` in `CHANGELOG.md`.

## Governance

This constitution takes precedence over other conventions in the repository. Amendments are made in this file with
a version bump (major: a principle is removed or redefined; minor: one is added; patch: wording).

**Version**: 1.1.0 | **Ratified**: 2026-12-28 | **Last Amended**: 2026-12-29
