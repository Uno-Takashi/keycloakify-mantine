# Feature Specification: Mantine login theme for Keycloak

**Feature Branch**: `001-login-theme` | **Created**: 2026-12-28 | **Status**: In progress

## Why

Keycloakify lets a Keycloak theme be written in React. Its documentation lists community starter themes for
shadcn/ui and MUI only. On 2026-12-28 no reusable Keycloakify theme existed for Mantine, a React component
library with 18 million downloads a month and a common choice for the dashboards and internal tools Keycloak is
used with. Teams whose application is built with Mantine get a login page that does not look like their
application, or rewrite all 38 pages themselves.

## User Scenarios & Testing

### Story 1 — An administrator gives a realm the look of Mantine (P1)

An administrator copies one jar into Keycloak's `providers` folder, selects the theme `mantine` as the realm's
login theme, and every page a user can meet while signing in looks like a Mantine application.

**Independent test**: start Keycloak with the jar, select the theme, sign in.

1. **Given** a realm with the theme, **when** a user signs in with a correct password, **then** they reach the
   application.
2. **Given** a wrong password, **then** the page says so in text next to the fields and the fields are marked.
3. **Given** registration is allowed, **when** a user fills in the form, **then** the account exists and the
   register button was disabled until the form was valid.
4. **Given** any of Keycloak's 38 login pages, **then** it posts the same data as the default theme's page.

### Story 2 — An administrator adapts the theme without building it (P2)

Environment variables of the Keycloak server set the primary colour, the corner radius, a logo (and one for the
dark scheme), a layout with a picture beside the form, and whether the colour scheme follows the system, is light
or is dark.

1. **Given** `LOGIN_THEME_PRIMARY_COLOR=#7950f2`, **then** buttons and links use that colour in the light scheme
   and, as Mantine does with its own colours, a darker and a lighter shade of it in the dark scheme.
2. **Given** a value that is not understood, **then** the default applies and the page still works.

### Story 3 — A user reads the page their way (P2)

1. **Given** a system in dark mode, **then** the page is dark; the switch on the page changes it and the choice
   is remembered.
2. **Given** an application that links to the login page with `&dark=true`, **then** the page is dark.
3. **Given** a realm with several languages, **then** the language menu changes the language; Japanese words on
   buttons are not split by spaces; right-to-left languages are mirrored.
4. **Given** a keyboard only, **then** every control can be reached and used, including showing a password.
5. **Given** a phone 320 px wide, **then** nothing is cut off or needs sideways scrolling.

### Story 4 — A developer starts their own theme from this one (P3)

A developer clones the repository, changes `src/login/ui/` or a page, sees every state of every page in Storybook,
and builds a jar. The checks tell them when a change breaks what Keycloak relies on.

### Edge cases

- Identity providers: Keycloak's built-in ones get their mark; others show their name only.
- User profile attributes of every input type the realm can configure, including several values per attribute.
- Messages from the server that contain HTML are sanitised before they are shown.
- Local storage switched off in the browser: the colour scheme still works for the page.

## Requirements

- **FR-001**: All 38 login pages of Keycloakify 11 are implemented; an unknown page is a compile error.
- **FR-002**: Each page keeps forms, posted values, submit buttons, links, ids and texts of the default page
  (`contracts/page-porting.md`).
- **FR-003**: No stylesheet or icon font of Keycloak's default theme is loaded.
- **FR-004**: Light and dark schemes; system preference, a switch on the page, `?dark=`, and a fixed scheme.
- **FR-005**: The settings of Story 2, each ignored when invalid.
- **FR-006**: Accessible names, keyboard operation and error texts on every page; no axe violation.
- **FR-007**: The jar works in the Keycloak versions listed in `docs/compatibility.md`, each one tested.
- **FR-008**: Storybook shows every story Keycloakify ships for the login pages.

## Success Criteria

- **SC-001**: The parity test passes for every story of every page.
- **SC-002**: Signing in, a wrong password, registering and resetting a password pass in a real Keycloak in
  Chromium, Firefox and WebKit.
- **SC-003**: axe reports no violation on any story, in both colour schemes.
- **SC-004**: A page is usable at 320 px width without horizontal scrolling.

## Out of scope

The account console, the admin console and e-mails; a package installed through `npx keycloakify init` (the
extension mechanism is built on `@keycloakify/login-ui`, which its authors do not yet declare ready).
