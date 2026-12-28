# Limits

What the theme does not do, and what was decided on purpose.

## Colour contrast of Mantine's blue in the light scheme

The primary colour is Mantine's own (`blue.6`, `#228be6`). In the light scheme white text on it, and the colour
as link text on white, has a contrast of 3.6:1; WCAG 2 level AA asks for 4.5:1 for text of this size. The theme
keeps Mantine's palette so that the login page looks like a Mantine application.

Set `LOGIN_THEME_PRIMARY_COLOR` to a colour with enough contrast when level AA is required, for example
`#1971c2` (5:1 with white, Mantine's `blue.8`). With that value axe reports no violation in the light scheme;
this is tested.

In the dark scheme Mantine paints buttons with `blue.8` and links with `blue.4`. Both have enough contrast, and
the end-to-end tests check the dark pages with axe's contrast rule switched on.

## Where the theme leaves Mantine's defaults

Some of Mantine's colours stay under 4.5:1 for small text. The theme uses other shades of the same Mantine
colours instead (`kits/mantine9/theme.ts`, `kits/mantine9/buttons.tsx`):

|                               | Mantine, light and dark                    | This theme         |
| ----------------------------- | ------------------------------------------ | ------------------ |
| Secondary text (`dimmed`)     | `gray.6` (3.3:1) and `dark.2` (4.0:1)      | `gray.7`, `dark.1` |
| Error text, border of a field | `red.6` (3.3:1) and `red.8` (3.4:1)        | `red.8`, `red.4`   |
| Button of a dangerous action  | `red.6` in the light scheme (3.3:1, white) | `red.8` in both    |
| Title of an alert             | the alert's colour (yellow on yellow: 2.7) | the colour of text |

- Links are always underlined. Mantine underlines a link only under the pointer; in the dark scheme its link
  colour and the text around it are almost equally light (1.5:1), so colour alone would not tell them apart.
- The text of a button wraps when it does not fit. Mantine's buttons are one line high and cut the text.
- Fields and buttons have Mantine's size `md`, not its default `sm`: text of 16 px keeps Safari on iOS from
  zooming into a field.

With these, axe finds only three things on the 138 stories, in both schemes: the primary colour of the light
scheme, the red text inside Google's reCAPTCHA widget, and no first-level heading on the page that shows the
user's name where the title would be (as Keycloak's own template does). This was run by hand over the built
Storybook; the end-to-end tests check the login and registration pages.

What stays as Mantine draws it, below what WCAG asks:

- The border of fields and of default buttons has a contrast of 1.5:1 against the card (WCAG 1.4.11 asks 3:1 for
  the boundary of a control). axe does not check this.
- `Text` with the tone `warning` is orange (`orange.9`, 4.3:1 on white): Mantine has no yellow or orange that
  reaches 4.5:1 there. No page uses that tone.

## Not included

- The account console, the admin console and e-mails. They keep Keycloak's own look.
- Marks of identity providers that are not in Simple Icons (Microsoft, LinkedIn) or that the theme does not know:
  the button shows the provider's name only.
- Custom pages added by Keycloak extensions. See "Styling a custom page" in Keycloakify's documentation.
- A search field in selects of the user profile: a long list of options is scrolled.

## Differences from Keycloakify's default pages

- Positive `tabindex` values are gone: the tab order is the order on the page.
- The consent page shows the links to the client's terms and privacy policy, as Keycloak's own template does
  (Keycloakify's page prints the policy's address as text instead).
- The screen-reader text "Warning alert:" on the recovery codes page, an English text that is not one of
  Keycloak's messages, is not shown; the alert is announced by its role.
- Element ids that only held PatternFly's layout together are gone: `kc-header`, `kc-content-wrapper`,
  `kc-form-wrapper`, `kc-locale-wrapper`, `kc-locale-dropdown`, `language-switch1`, `kc-registration-container`
  and `kc-form-options` on pages where it was empty.
- A select of the user profile is Mantine's `Select` or `MultiSelect`, not the browser's `<select>`. The form
  posts the same values, through hidden inputs; the element with the attribute's id is the text box of the select.

## Not tried

A real phone, real Safari (WebKit is tested through Playwright), a screen reader, Windows contrast themes,
Keycloak versions other than the ones in [compatibility.md](compatibility.md), reCAPTCHA with a real key, a real
passkey.
