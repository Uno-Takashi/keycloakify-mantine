import { servers, startKeycloak } from "./keycloak.ts";

export default async function globalSetup(): Promise<void> {
    // `E2E_KEYCLOAK_RUNNING=1` reuses the servers that are already up (faster while writing tests).
    if (process.env["E2E_KEYCLOAK_RUNNING"] === undefined) {
        await Promise.all(Object.values(servers).map(server => startKeycloak(server)));
    }
}
