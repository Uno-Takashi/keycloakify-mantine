# Compatibility

|             | Versions                  | How it is known                                               |
| ----------- | ------------------------- | ------------------------------------------------------------- |
| Keycloak    | 26                        | End-to-end tests against 26.8.4, in three browser engines     |
|             | 22 to 25 (its own jar)    | End-to-end tests in Chromium, in CI against 22.0.5 and 25.0.6 |
| Browsers    | Chromium, Firefox, WebKit | End-to-end tests with Playwright                              |
| Keycloakify | 11.16                     | Built with it                                                 |
| Mantine     | 9.9                       | Built with it                                                 |
| React       | 19.3                      | Built with it                                                 |

[versioning.md](versioning.md) says how long a major version stays supported.

Run the end-to-end tests against another version with:

```bash
E2E_KEYCLOAK_IMAGE=quay.io/keycloak/keycloak:24.0.5 pnpm test:e2e
```
