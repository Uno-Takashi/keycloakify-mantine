# keycloakify-mantine

A login theme for [Keycloak](https://www.keycloak.org/) in the look of [Mantine](https://mantine.dev/), built
with [Keycloakify](https://www.keycloakify.dev/).

All 38 pages a user can meet while signing in — login, registration, password reset, one-time codes, passkeys,
consent, account linking — are drawn with Mantine 9 components. No stylesheet of Keycloak's default theme is
loaded. Works in Chrome, Firefox and Safari.

| Light                                                                                       | Dark, with an error                                                                     |
| ------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| ![The login page in the light scheme, with identity providers](docs/images/login-light.png) | ![The login page in the dark scheme, with a wrong password](docs/images/login-dark.png) |

| Split layout with a picture and another primary colour                       | On a phone                                                              |
| ---------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| ![The login form on the left, a picture on the right](docs/images/split.png) | ![The registration page at phone width](docs/images/register-phone.png) |

- **Keycloak stays Keycloak.** Every page posts the same data, with the same element ids, as the default theme;
  an automated test compares each page with it.
- **Light and dark**, following the system, a switch on the page, or the application (`&dark=true`).
- **Configured with environment variables** of the Keycloak server: colour, radius, logo, layout. No rebuild.
- **Accessible**: every control has a name, works with the keyboard, and reports errors in text.
- **In Keycloak's languages**, right-to-left included.

## Use it

1. Build the jar (Node.js 22 or later, pnpm, Java and Maven):

    ```bash
    pnpm install
    pnpm build-keycloak-theme
    ```

2. Copy `dist_keycloak/keycloak-theme-for-kc-all-other-versions.jar` (Keycloak 26 and later; for 22 to 25 take
   `keycloak-theme-for-kc-22-to-25.jar`) into `/opt/keycloak/providers/` and restart Keycloak.
3. In the admin console: _Realm settings → Themes → Login theme → `mantine`_.

See [docs/configuration.md](docs/configuration.md) for the settings and [docs/limits.md](docs/limits.md) for
what is not covered.

## Make it yours

```bash
pnpm dev                 # one page from mocked data: http://localhost:5173/?page=register.ftl
pnpm storybook           # every state of every page
pnpm check               # types, lint, format, unit tests
pnpm test:e2e            # the jar in a real Keycloak (needs Docker)
```

Pages live in `src/login/pages/` and only use the components of `src/login/ui/`, which is the one place that
imports Mantine. To change the look, change `src/login/ui/`; to change a page, change the page.
[docs/development.md](docs/development.md) explains the structure and the checks.

## Licence

[MIT](LICENSE). Brand marks of identity providers come from [Simple Icons](https://simpleicons.org/) (CC0) and
belong to their owners.
