import { defineConfig, devices } from "@playwright/test";
import { library } from "./tests/library.ts";

/**
 * Where the two Keycloak servers of the end-to-end tests listen, see `tests/e2e/keycloak.ts`:
 * one as it comes, one with the theme's settings in its environment.
 */
export const keycloakPort = Number(process.env["E2E_KEYCLOAK_PORT"] ?? library.e2ePort);
export const configuredKeycloakPort = keycloakPort + 1;

export default defineConfig({
    testDir: "tests/e2e",
    globalSetup: "tests/e2e/global-setup.ts",
    globalTeardown: "tests/e2e/global-teardown.ts",
    fullyParallel: true,
    forbidOnly: process.env["CI"] !== undefined,
    retries: process.env["CI"] !== undefined ? 1 : 0,
    reporter: process.env["CI"] !== undefined ? [["github"], ["html", { open: "never" }]] : "list",
    use: {
        baseURL: `http://localhost:${keycloakPort}`,
        trace: "retain-on-failure",
        locale: "en-US"
    },
    projects: [
        { name: "chromium", use: { ...devices["Desktop Chrome"] } },
        { name: "firefox", use: { ...devices["Desktop Firefox"] } },
        { name: "webkit", use: { ...devices["Desktop Safari"] } }
    ]
});
