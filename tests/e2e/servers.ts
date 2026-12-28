/**
 * Starts or stops the Keycloak servers of the end-to-end tests by hand:
 *
 *     node tests/e2e/servers.ts up
 *     E2E_KEYCLOAK_RUNNING=1 pnpm test:e2e
 *     node tests/e2e/servers.ts down
 *
 * For running the tests somewhere without Docker (the Playwright container), and for
 * looking at the theme in a browser: http://localhost:18080/realms/e2e/account/
 */
import { servers, startKeycloak, stopKeycloak } from "./keycloak.ts";

const command = process.argv[2];

if (command === "up") {
    await Promise.all(Object.values(servers).map(server => startKeycloak(server)));

    for (const [name, server] of Object.entries(servers)) {
        process.stdout.write(`${name}: http://localhost:${server.port}/realms/e2e/account/\n`);
    }
} else if (command === "down") {
    for (const server of Object.values(servers)) {
        stopKeycloak(server);
    }
} else {
    process.stderr.write("usage: node tests/e2e/servers.ts up|down\n");
    process.exitCode = 1;
}
