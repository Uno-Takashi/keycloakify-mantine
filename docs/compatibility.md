# Compatibility

|             | Versions                  | How it is known                                             |
| ----------- | ------------------------- | ----------------------------------------------------------- |
| Keycloak    | 26.8                      | End-to-end tests against `quay.io/keycloak/keycloak:26.8.4` |
| Browsers    | Chromium, Firefox, WebKit | End-to-end tests with Playwright                            |
| Keycloakify | 11.16                     | Built with it                                               |
| Mantine     | 9.9                       | Built with it                                               |
| React       | 19.3                      | Built with it                                               |

Keycloakify builds a second jar for Keycloak 22 to 25. It is not tested yet; run the end-to-end tests against
another version with:

```bash
E2E_KEYCLOAK_IMAGE=quay.io/keycloak/keycloak:25.0.6 pnpm test:e2e
```
