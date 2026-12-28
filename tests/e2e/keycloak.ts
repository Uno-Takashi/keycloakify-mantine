/** The Keycloak the end-to-end tests run against: a container with the built theme. */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { library } from "../library.ts";

import { configuredKeycloakPort, keycloakPort } from "../../playwright.config.ts";

export type Server = {
    containerName: string;
    port: number;
    /** Environment variables of the server: the settings of the theme. */
    env: Record<string, string>;
};

const containerPrefix = process.env["E2E_KEYCLOAK_CONTAINER"] ?? `keycloakify-${library.themeName}-e2e`;

export const servers = {
    /** No setting at all: the theme as it comes. */
    plain: { containerName: containerPrefix, port: keycloakPort, env: {} },
    /** Every setting that can be combined with the others. */
    configured: {
        containerName: `${containerPrefix}-configured`,
        port: configuredKeycloakPort,
        env: {
            LOGIN_THEME_PRIMARY_COLOR: library.configuredPrimaryColor,
            LOGIN_THEME_RADIUS: "16",
            LOGIN_THEME_LOGO_URL: "/realms/e2e/logo-light.svg",
            LOGIN_THEME_LOGO_DARK_URL: "/realms/e2e/logo-dark.svg",
            LOGIN_THEME_LAYOUT: "split",
            LOGIN_THEME_SIDE_IMAGE_URL: "/realms/e2e/side.jpg"
        }
    }
} satisfies Record<string, Server>;

/** `E2E_KEYCLOAK_IMAGE` chooses another Keycloak version. */
export const image = process.env["E2E_KEYCLOAK_IMAGE"] ?? "quay.io/keycloak/keycloak:26.8.4";

const root = join(import.meta.dirname, "../..");

function docker(...args: string[]): string {
    return execFileSync("docker", args, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
}

/** Keycloak 22 to 25 need the other jar Keycloakify builds. */
function jarPath(): string {
    const major = Number(/:(\d+)\./.exec(image)?.[1] ?? Number.NaN);
    const name =
        major >= 22 && major <= 25
            ? "keycloak-theme-for-kc-22-to-25.jar"
            : "keycloak-theme-for-kc-all-other-versions.jar";
    const path = join(root, "dist_keycloak", name);

    if (!existsSync(path)) {
        throw new Error(`${path} does not exist. Run "pnpm build-keycloak-theme" first.`);
    }

    return path;
}

/** The realm of the tests, with this theme as its login theme. */
function realmPath(): string {
    const realm = JSON.parse(readFileSync(join(root, "tests/e2e/realm.json"), "utf8")) as Record<
        string,
        unknown
    >;
    const dir = join(root, "test-results");
    const path = join(dir, "realm.json");

    mkdirSync(dir, { recursive: true });
    writeFileSync(path, JSON.stringify({ ...realm, loginTheme: library.themeName }));

    return path;
}

export function stopKeycloak(server: Server): void {
    try {
        docker("rm", "--force", "--volumes", server.containerName);
    } catch {
        // It was not running.
    }
}

export async function startKeycloak(server: Server): Promise<void> {
    const { containerName, port, env } = server;

    stopKeycloak(server);

    docker(
        "run",
        "--detach",
        "--name",
        containerName,
        "--publish",
        `127.0.0.1:${port}:8080`,
        "--env",
        "KC_BOOTSTRAP_ADMIN_USERNAME=admin",
        "--env",
        "KC_BOOTSTRAP_ADMIN_PASSWORD=admin",
        ...Object.entries(env).flatMap(([name, value]) => ["--env", `${name}=${value}`]),
        "--volume",
        `${jarPath()}:/opt/keycloak/providers/login-theme.jar:ro`,
        "--volume",
        `${realmPath()}:/opt/keycloak/data/import/realm.json:ro`,
        image,
        "start-dev",
        "--import-realm"
    );

    const deadline = Date.now() + 180_000;
    const url = `http://localhost:${port}/realms/e2e/.well-known/openid-configuration`;

    while (Date.now() < deadline) {
        try {
            if ((await fetch(url)).ok) {
                return;
            }
        } catch {
            // Not listening yet.
        }

        await new Promise(resolve => setTimeout(resolve, 1000));
    }

    const logs = docker("logs", "--tail", "40", containerName);

    stopKeycloak(server);

    throw new Error(`Keycloak did not start within three minutes.\n${logs}`);
}
