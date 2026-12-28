# Research

## What exists (2026-12-28)

| Library    | npm downloads / month | Reusable Keycloakify theme                                                   |
| ---------- | --------------------- | ---------------------------------------------------------------------------- |
| MUI        | 62.8 M                | a starter on the official list, last changed 2026-07, not packaged           |
| Bootstrap  | 34.2 M                | none                                                                         |
| Ant Design | 23.8 M                | none                                                                         |
| Mantine    | 18.2 M                | none                                                                         |
| Chakra UI  | 9.7 M                 | none current (one for Chakra 1 and Keycloakify 2)                            |
| daisyUI    | 6.7 M                 | none                                                                         |
| shadcn/ui  | —                     | `@oussemasahbeni/keycloakify-login-shadcn`, maintained, on the official list |
| Basecoat   | 0.4 M                 | none                                                                         |

Sources: the "Starter Themes" page of the Keycloakify documentation, GitHub repository and code search, the npm
registry.

## Decisions

- **Classic Keycloakify 11 project, not an extension package.** `npx keycloakify init` can install a theme from
  npm, but that route is built on `@keycloakify/login-ui`, whose README says not to use it yet. A project that
  ejects every page works with the stable API and can be cloned and changed, which is how Keycloakify themes are
  shared today. Reconsider when `login-ui` is announced.
- **A UI contract between pages and library.** 38 pages times six libraries would be 228 pages to keep correct.
  With the contract there are 38 pages and six small adapters (26 components each), and a fix to a page is the same
  file in every theme.
- **No `@mantine/form`.** Keycloak expects the browser to post a plain HTML form. Mantine's inputs, checkboxes
  and radios are the browser's own controls and post by themselves. Its `Select` posts through a hidden input of
  its own; its `MultiSelect` would post all values in one entry, so the adapter adds one hidden input per value.
- **`Field` is made of the parts of `Input.Wrapper`** (`Input.Label`, `Input.Description`, `Input.Error`), not of
  the wrapper itself. The wrapper hands its own id and `aria-describedby` to every `Input` inside it; a field of
  this theme may hold several controls, and each keeps the id Keycloak gave it. For the same reason the adapter
  passes `aria-describedby` through Mantine's `attributes` prop, which is applied last (for `MultiSelect`, whose
  text box that prop does not reach, on the element itself).
- **Own password field.** Mantine's `PasswordInput` can make its toggle focusable (`visibilityToggleFocusable`),
  but it replaces `aria-describedby` and sets `autocomplete="off"` when the page gives none. The adapter uses an
  `Input` with an `ActionIcon` in its right section.
- **Mantine's styles in a cascade layer** (`@mantine/core/styles.layer.css`), so that the few rules of
  `ui/shell.css` win whatever their specificity and the order of the stylesheets in the bundle.
- **The administrator's colour becomes a Mantine colour of ten shades.** The colour itself is shade 6, the one
  Mantine uses for buttons and links in the light scheme; the others are mixed from it with Mantine's `lighten`
  and `darken`. `@mantine/colors-generator` would add `chroma-js` and does not keep the given colour at a fixed
  shade.
- **Shades with enough contrast for secondary and error text.** Mantine's `dimmed`, `error` and `success`
  colours stay below 4.5:1 on its own backgrounds. `cssVariablesResolver` replaces them by other shades of the same colours,
  which reaches every Mantine component at once.
- **Controls of size `md`.** Mantine's default (`sm`) sets inputs in 14 px; Safari on iOS zooms into a field
  whose text is smaller than 16 px.
- **Links underlined, button texts that wrap.** Mantine underlines a link only under the pointer and cuts the
  text of a button that does not fit in one line. A login page has links inside sentences, in a dark scheme where
  link and text are almost equally light, and texts in thirty languages on a card 288 px wide on a small phone.
- **Tabler Icons**, the icon set Mantine's documentation uses.
- **Brand marks from Simple Icons** (CC0) instead of the Font Awesome classes Keycloak sends, which need the
  default theme's stylesheets. Microsoft and LinkedIn are not in that collection and show their name only.
- **Settings as server environment variables**, the mechanism Keycloakify documents; the names are the same in
  every theme of the family (`LOGIN_THEME_*`).
- **Keycloakify's own stories as test data.** They cover 38 pages in many states and are maintained upstream.
- **Positive `tabIndex` values of the default theme are dropped**: the order of the page is the tab order.

## Open

- Whether importing Mantine's styles per component (`@mantine/core/styles/Button.css`, ...) instead of the whole
  stylesheet is worth it for the first paint. The order of those imports matters and changes between versions.
- Whether long lists of options (countries) should make the select searchable.
