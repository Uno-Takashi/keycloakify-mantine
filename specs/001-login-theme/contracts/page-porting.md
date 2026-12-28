# Contract: how a login page is written

Every page of the login theme lives in `src/login/pages/<Name>.tsx` and replaces the page of the same name in
Keycloakify's default theme (`node_modules/keycloakify/src/login/pages/<Name>.tsx`, the _original_). The pages are
shared, byte for byte, by every theme of this family; only `src/login/ui/` differs between component libraries.

## What a page may import

- `../ui` — the components of the UI contract (`src/login/ui-contract.ts`). This is the only source of visual
  components. A page never imports the component library, never writes a `className` of the library, and has no
  stylesheet of its own.
- `./PageProps`, `../components/*`, `../UserProfileFormFieldsProps`, and types from `../ui-contract`.
- From Keycloakify: `keycloakify/lib/kcSanitize`, the `use...Script` hooks next to the original page
  (`keycloakify/login/pages/<Name>.useScript`), `keycloakify/tools/*` helpers the original uses, and types.
- `react`.

Not allowed: `getKcClsx`, `kcClsx`, `classes`, `doUseDefaultCss`, `clsx`, PatternFly class names (`pf-...`),
Font Awesome class names, inline `style`, `tabIndex` with a positive number.

## What must stay exactly as in the original

Keycloak, its scripts and people's tests depend on these, so they are copied, not redesigned:

1. Every `<form>`: its `id`, `action`, `method`, and `onSubmit` behaviour.
2. Every form control: `name`, `id`, `type`, `value`/`defaultValue`, `autoComplete`, `autoFocus`, and hidden inputs.
   A plain `<input type="hidden">` stays a plain element.
3. Every submit button: `name`, and its `value` when the original is a `<button>` with a `value` (for example
   `name="cancel-aia" value="true"`). An original `<input type="submit" value={msgStr("x")}>` becomes
   `<Button type="submit" ...>{msg("x")}</Button>` with the same `name` and `id`; the text moves into the children.
4. Every link: its `href` and `id`.
5. Every `id` that the page's script hook, Keycloak's JavaScript or an end-to-end test may look for
   (`kc-...`, `input-error...`, `authenticateWebAuthnButton`, `kc-recovery-codes-list`, ...). When in doubt, keep it.
6. The conditions under which something is shown, and the arguments passed to the `use...Script` hook.
7. Message keys: the same `msg(...)`/`msgStr(...)`/`advancedMsg(...)` calls. No new English text is written in a
   page; a text that does not exist in Keycloak's messages is not added.
8. HTML from the server is rendered as the original does: `dangerouslySetInnerHTML={{ __html: kcSanitize(...) }}`.

## What changes

- Markup that only existed for PatternFly (wrapper `div`s, grid columns, icon `<i>` elements) is dropped.
- Layout uses `Stack`; spacing comes from its `gap`. The content of a page is one `Stack` (default gap), and a form
  wraps its fields in a `Stack` too.
- A label, its control and its error message are one `Field`. The error goes into `error` with the original
  element's id in `errorId`; the control gets `invalid`.
- Text is `Text` (`as="p"` for paragraphs, `tone="muted"` for secondary text); headings inside a page are
  `Heading level={2}` (the page title is rendered by the template from `headerNode`).
- The main action of a form is `variant="primary"` and `block`; a secondary action in the same form is
  `variant="default"` and `block`, placed under the primary one. Cancel/back actions that are links are `Link`
  or `LinkButton`.
- Lists of facts are `DescriptionList`; bullet or numbered lists are `ItemList`; a code to copy is `CodeBlock`.
- A list of choices that each submit the form (authenticators, organizations) is a `Stack` of `ChoiceButton`s.
- Icons come from `IconName`; decorative icons of the original that have no counterpart are dropped.

## Props of a page

```tsx
import type { PageProps } from "./PageProps";

export default function LoginOtp(props: PageProps<"login-otp.ftl">) {
    const { kcContext, i18n, Template } = props;
    ...
    return (
        <Template kcContext={kcContext} i18n={i18n} headerNode={msg("doLogIn")} displayMessage={...}>
            ...
        </Template>
    );
}
```

`Template` takes `kcContext`, `i18n`, `headerNode`, `children`, and optionally `displayInfo`, `displayMessage`,
`displayRequiredFields`, `socialProvidersNode`, `infoNode`, `documentTitle` — the same meaning as in the original.
Pages that render the user profile also receive `UserProfileFormFields` and `doMakeUserConfirmPassword`
(see `Register.tsx`).

## Examples

`src/login/pages/Login.tsx` and `src/login/pages/Register.tsx` are the reference for style, naming and comments.
Each file starts with a one-sentence comment that says which page it is and when Keycloak shows it.

## Checks

- `pnpm exec tsc` — no error in the file.
- `pnpm exec oxlint src/login/pages/<Name>.tsx` — no finding. A rule is only switched off on one line, with the
  reason after `--`.
- `pnpm exec oxfmt src/login/pages/<Name>.tsx`.
- `tests/unit/parity.test.tsx` renders the original and the new page from the same data and compares forms,
  controls, submit buttons and links.
