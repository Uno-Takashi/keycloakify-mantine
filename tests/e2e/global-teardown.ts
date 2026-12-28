import { servers, stopKeycloak } from "./keycloak.ts";

export default function globalTeardown(): void {
    // `E2E_KEYCLOAK_KEEP=1` leaves the servers up for `E2E_KEYCLOAK_RUNNING=1`.
    if (process.env["E2E_KEYCLOAK_RUNNING"] === undefined && process.env["E2E_KEYCLOAK_KEEP"] === undefined) {
        for (const server of Object.values(servers)) {
            stopKeycloak(server);
        }
    }
}
