/**
 * A Keycloak whose environment holds the theme's settings (`servers.configured`):
 * what the administrator sets reaches the page.
 */
import { expect, test } from "@playwright/test";
import { configuredKeycloakPort } from "../../playwright.config.ts";
import { library } from "../library.ts";
import { servers } from "./keycloak.ts";
import { isDark, loginUrl, violations } from "./support.ts";

const baseURL = `http://localhost:${configuredKeycloakPort}`;

test.use({ baseURL });

test.beforeEach(async ({ page }) => {
    await page.goto(loginUrl(baseURL));
    await expect(page.locator("#kc-page-title")).toBeVisible();
});

function rgb(hex: string): string {
    const [red, green, blue] = [1, 3, 5].map(start => Number.parseInt(hex.slice(start, start + 2), 16));

    return `rgb(${red}, ${green}, ${blue})`;
}

test("the primary colour and the radius are the administrator's", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "light" });

    const login = page.locator("#kc-login");

    await expect(login).toHaveCSS("background-color", rgb(library.configuredPrimaryColor));
    await expect(login).toHaveCSS("border-radius", `${servers.configured.env.LOGIN_THEME_RADIUS}px`);
    await expect(page.getByRole("link", { name: "Register" })).toHaveCSS(
        "color",
        rgb(library.configuredPrimaryColor)
    );
});

test("the logo replaces the realm's name, with one for each colour scheme", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "light" });

    const logo = page.getByRole("img", { name: "Example Realm" });

    await expect(logo).toHaveAttribute("src", servers.configured.env.LOGIN_THEME_LOGO_URL);

    await page.emulateMedia({ colorScheme: "dark" });
    await expect.poll(() => page.evaluate(isDark)).toBe(true);
    await expect(logo).toHaveAttribute("src", servers.configured.env.LOGIN_THEME_LOGO_DARK_URL);
});

test("the split layout shows the picture beside the form on a wide screen only", async ({ page }) => {
    const picture = page.locator("[data-kc-side-image]");

    await page.setViewportSize({ width: 1280, height: 800 });
    await expect(picture).toBeVisible();
    await expect(picture).toHaveCSS(
        "background-image",
        `url("${baseURL}${servers.configured.env.LOGIN_THEME_SIDE_IMAGE_URL}")`
    );

    const form = await page.locator("#kc-form-login").boundingBox();

    expect((form?.x ?? 0) + (form?.width ?? 0)).toBeLessThan(640);

    await page.setViewportSize({ width: 800, height: 800 });
    await expect(picture).toBeHidden();
});

test("with a primary colour of enough contrast, axe finds nothing at all in the light scheme", async ({
    page
}) => {
    await page.emulateMedia({ colorScheme: "light" });

    expect(await violations(page, { withContrast: true })).toEqual([]);

    await page.getByRole("link", { name: "Register" }).click();
    await expect(page.locator("#kc-page-title")).toHaveText("Register");

    expect(await violations(page, { withContrast: true })).toEqual([]);
});
