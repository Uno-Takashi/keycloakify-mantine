# Contract: how a component library is plugged in

A kit is a folder in `kits/` that implements `src/login/ui-contract.ts` with one major version of a component library.
`kits/` is the only folder that differs between the themes of the family; a theme for another library is this repository
with another kit, and the handful of files listed under "What else names the library". Several major versions of the same
library are several kits in one repository, see [versioning.md](../../../docs/versioning.md).

The rest of the theme imports the kit as `#ui`; `kits/kit.ts` says which folder that is. A kit is a package of its own
(pnpm workspace) with the library in its own `package.json`, so that two major versions do not meet. React comes from
the catalog in `pnpm-workspace.yaml`: there must be one React only.

## Rules

1. `index.ts` exports one component per key of `UiKit`, and `export const uiKit: UiKit = {...}` so
   that a missing component or a wrong prop is a compile error.
2. Components are the library's own, used as its documentation shows. Custom CSS is for the layout of the page
   around the card (`shell.css`) and for gaps the library leaves. Colours, radii, spacing and fonts are the
   library's tokens, so that its dark scheme and a changed primary colour keep working.
3. `ThemeRoot` turns `ThemeSettings` and the colour scheme into the library's theme, in the library's own way
   (a provider, CSS variables, a `data-` attribute or class on `<html>`). It resets the browser's body margin.
   A custom primary colour needs a readable text colour on it, and usually a lighter variant for links in the
   dark scheme.
4. Nothing in a kit reads `kcContext`, calls `msg` or knows a page.

## What every implementation must get right

`tests/unit/ui-contract.test.tsx` checks these without knowing the library. They are the places where component
libraries differ from plain HTML, found while building the Ant Design theme:

- **Forms are posted by the browser.** Keycloak receives an ordinary form post; no library form component is
  used. Every control must put its value into the form under its `name`. Inputs usually do. A select that is not
  a native `<select>` posts nothing: add hidden inputs (one per value when `multiple`; none when disabled).
- **Buttons are real `<button>` elements** that pass `type`, `name`, `value`, `form`, `formNoValidate`,
  `disabled`, `className`, `id`, `data-*` and `aria-*` through. Keycloak tells "accept" from "cancel" by the
  name of the button that was pressed. A `LinkButton` is an `<a>`.
- **Checkbox and radio** are real inputs with `name` and the `value` attribute. Radios that share a `name` are
  one group even when the page does not control them: a library that keeps the state in the component must
  listen for changes in the group.
- **The password toggle** is a real button with `aria-label`, `aria-controls` and `aria-pressed`, reachable with
  Tab; pressing it must not move the focus into the field.
- **`Field`** connects label and control through `htmlFor`, shows the error in an element with `errorId` and
  `aria-live="polite"` (not `role="alert"`: the page's message is the one alert), and keeps the control in the
  form when `hidden`. Without `htmlFor` but with a label it is a `role="group"` named by the label.
- **`Alert`** has `role="alert"`. **`LocaleMenu`** keeps the ids `kc-current-locale-link` and `language-N`;
  every language is a `role="menuitem"` that is or contains a link with `lang`. Arrow keys move, Escape closes
  and gives the focus back to the button.
- **`PageShell`** puts `data-kc-page` on the element that paints the page's background and
  `data-kc-side-image` on the picture of the split layout.
- **`ItemList`** renders a real `ol`/`ul` with `li` children and passes ids through: Keycloak's script reads
  the recovery codes from it. `plain` removes the markers — check that the library's own list styles do not win.
- **Text on buttons is not altered** (Ant Design inserts a space between two CJK characters; switched off).
- **The `hidden` attribute hides, and gives way to a script.** Pages hide forms a script shows later with
  `style.display = "block"`. The resets of Tailwind, Bootstrap and Chakra hide `[hidden]` with `!important`,
  which the script cannot override: the kit has to take that `!important` away.
- **A CSS reset takes more than margins.** Texts from Keycloak contain plain `<a>` elements without a class,
  which a reset draws like the text around them: the kit styles them as links, also inside alerts. Resets make
  `svg` and `img` blocks; icons and the logo are inline.
- **The radius setting is the radius of buttons and fields.** A library with a scale of radii derives the rest;
  the end-to-end test measures the login button.
- **Colours are not always `rgb()`.** Tailwind 4 writes `oklch()`; the tests paint a colour on a canvas before
  they judge it. Buttons with a background image hide their text from axe's contrast check: remove the image.
- **Long texts wrap.** Button labels in other languages are longer; at 320 px nothing may be cut off.
- **Muted and helper text** must reach 4.5:1 contrast in both schemes; a library's "secondary" colour often
  does not.

## What else names the library

| File                                                                                                       | What                                                                                     |
| ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `package.json`                                                                                             | name, description, `#ui`                                                                 |
| `vite.config.ts`                                                                                           | `themeName`, and plugins the library needs                                               |
| `tests/library.ts`                                                                                         | name, theme name, and for each kit: packages only it may import, contrast of the palette |
| `README.md`, `docs/limits.md`, `docs/compatibility.md`, `docs/configuration.md` (defaults), `CHANGELOG.md` | text                                                                                     |
| `.specify/memory/constitution.md` (principle III), `specs/001-login-theme/spec.md`, `research.md`          | text                                                                                     |
| `.devcontainer/devcontainer.json`                                                                          | names of the container and volumes                                                       |

Everything else is the same file in every theme. Compare with `git hash-object <file>`.

## Order of work

1. `ThemeRoot`, `PageShell`, `Card`, `Heading`, `Text`, `Stack`, `Button`, `Field`, `TextInput`,
   `PasswordInput`, `Checkbox`, `Link`, `Alert`: enough for `pnpm dev` to show `login.ftl` and `register.ftl`.
2. The rest of the contract, until `pnpm typecheck` passes.
3. `pnpm test`: the contract tests, then parity (which only fails for a kit that drops ids, names or texts).
4. `pnpm build-storybook && pnpm screenshots --width=480`, light and dark: look at every page.
5. `pnpm build-keycloak-theme && pnpm test:e2e`: real Keycloak, three browsers, axe.
6. Decide `paletteHasEnoughContrast` from what axe reports, and write `docs/limits.md`.
