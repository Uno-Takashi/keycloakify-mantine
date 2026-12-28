import { createHash, createHmac, randomBytes } from "node:crypto";
import { AxeBuilder } from "@axe-core/playwright";
import type { Page } from "@playwright/test";

export const realm = "e2e";

/**
 * The address an application sends its users to. Keycloak's own account console is the
 * application: it exists in every realm and needs no setup.
 */
export function loginUrl(baseURL: string, extra: Record<string, string> = {}): string {
    const verifier = randomBytes(32).toString("base64url");
    const query = new URLSearchParams({
        client_id: "account-console",
        redirect_uri: `${baseURL}/realms/${realm}/account/`,
        response_type: "code",
        scope: "openid",
        code_challenge: createHash("sha256").update(verifier).digest("base64url"),
        code_challenge_method: "S256",
        ...extra
    });

    return `${baseURL}/realms/${realm}/protocol/openid-connect/auth?${query}`;
}

/** Keycloak sends the browser back to the application with a code once the user is signed in. */
export async function expectSignedIn(page: Page): Promise<void> {
    await page.waitForURL(
        url => url.pathname === `/realms/${realm}/account/` && url.searchParams.has("code")
    );
}

function base32Decode(text: string): Buffer {
    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
    let bits = "";

    for (const character of text.replaceAll(/[\s=]/g, "").toUpperCase()) {
        const index = alphabet.indexOf(character);

        if (index === -1) {
            throw new Error(`Not base32: ${text}`);
        }

        bits += index.toString(2).padStart(5, "0");
    }

    return Buffer.from((bits.match(/.{8}/g) ?? []).map(byte => Number.parseInt(byte, 2)));
}

/** The code an authenticator application would show now (RFC 6238, SHA-1, six digits, 30 s). */
export function totp(secret: string, now = Date.now()): string {
    const counter = Buffer.alloc(8);

    counter.writeBigUInt64BE(BigInt(Math.floor(now / 30_000)));

    const digest = createHmac("sha1", base32Decode(secret)).update(counter).digest();
    const offset = (digest.at(-1) ?? 0) & 0x0f;
    const code = (digest.readUInt32BE(offset) & 0x7f_ff_ff_ff) % 1_000_000;

    return code.toString().padStart(6, "0");
}

/** Runs in the page: whether the background of the page (`data-kc-page`) is dark. */
export function isDark(): boolean {
    const shell = document.querySelector("[data-kc-page]") ?? document.body;
    // The browser reports the colour as the stylesheet wrote it (`rgb()`, `oklch()`, ...):
    // painted on a canvas, every notation becomes red, green and blue.
    const canvas = document.createElement("canvas").getContext("2d");

    if (canvas === null) {
        throw new Error("The browser has no canvas");
    }

    canvas.fillStyle = getComputedStyle(shell).backgroundColor;
    canvas.fillRect(0, 0, 1, 1);

    const [red = 255, green = 255, blue = 255] = canvas.getImageData(0, 0, 1, 1).data;

    return red + green + blue < 3 * 128;
}

/** What axe finds on the page, one line per rule. */
export async function violations(page: Page, options: { withContrast: boolean }): Promise<string[]> {
    const builder = new AxeBuilder({ page });

    if (!options.withContrast) {
        builder.disableRules(["color-contrast"]);
    }

    const result = await builder.analyze();

    return result.violations.map(
        ({ id, nodes }) => `${id}: ${nodes.map(node => node.target.join(" ")).join(", ")}`
    );
}
