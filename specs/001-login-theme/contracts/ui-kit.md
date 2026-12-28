# Contract: how a component library is plugged in

`src/login/ui/` implements `src/login/ui-contract.ts` with one component library. It is the only folder that
differs between the themes of the family; a theme for another library is this repository with another
`src/login/ui/`, and the handful of files listed under "What else names the library".

## Rules

1. `src/login/ui/index.ts` exports one component per key of `UiKit`, and `export const uiKit: UiKit = {...}` so
   that a missing component or a wrong prop is a compile error.
2. Components are the library's own, used as its documentation shows. Custom CSS is for the layout of the page
   around the card (`shell.css`) and for gaps the library leaves. Colours, radii, spacing and fonts are the
   library's tokens, so that its dark scheme and a changed primary colour keep working.
3. `ThemeRoot` turns `ThemeSettings` and the colour scheme into the library's theme, in the library's own way
   (a provider, CSS variables, a `data-` attribute or class on `<html>`). It resets the browser's body margin.
4. Nothing in `ui/` reads `kcContext`, calls `msg` or knows a page.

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
  `aria-live="polite"`, and keeps the control in the form when `hidden`.
- **`Alert`** has `role="alert"`. **`LocaleMenu`** keeps the ids `kc-current-locale-link` and `language-N` and
  renders the languages as links with `role="menuitem"` and `lang`.
- **`PageShell`** puts `data-kc-page` on the element that paints the page's background and
  `data-kc-side-image` on the picture of the split layout.
- **`ItemList`** renders a real `ol`/`ul` with `li` children and passes ids through: Keycloak's script reads
  the recovery codes from it. `plain` removes the markers — check that the library's own list styles do not win.
- **Text on buttons is not altered** (Ant Design inserts a space between two CJK characters; switched off).
- **The `hidden` attribute hides.** Pages hide forms a script shows later with `style.display = "block"`; a
  reset that changes `[hidden]` breaks them.
- **Muted and helper text** must reach 4.5:1 contrast in both schemes; a library's "secondary" colour often
  does not.

## What else names the library

| File                                                                                                       | What                                                                      |
| ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| `package.json`                                                                                             | name, description, dependencies                                           |
| `vite.config.ts`                                                                                           | `themeName`, and plugins the library needs                                |
| `tests/library.ts`                                                                                         | name, theme name, packages only `ui/` may import, contrast of the palette |
| `README.md`, `docs/limits.md`, `docs/compatibility.md`, `docs/configuration.md` (defaults), `CHANGELOG.md` | text                                                                      |
| `.specify/memory/constitution.md` (principle III), `specs/001-login-theme/spec.md`, `research.md`          | text                                                                      |
| `.devcontainer/devcontainer.json`                                                                          | names of the container and volumes                                        |

Everything else is the same file in every theme. Compare with `git hash-object <file>`.

## Order of work

1. `ThemeRoot`, `PageShell`, `Card`, `Heading`, `Text`, `Stack`, `Button`, `Field`, `TextInput`,
   `PasswordInput`, `Checkbox`, `Link`, `Alert`: enough for `pnpm dev` to show `login.ftl` and `register.ftl`.
2. The rest of the contract, until `pnpm typecheck` passes.
3. `pnpm test`: the contract tests, then parity (which only fails for a kit that drops ids, names or texts).
4. `pnpm build-storybook && pnpm screenshots --width=480`, light and dark: look at every page.
5. `pnpm build-keycloak-theme && pnpm test:e2e`: real Keycloak, three browsers, axe.
6. Decide `paletteHasEnoughContrast` from what axe reports, and write `docs/limits.md`.
