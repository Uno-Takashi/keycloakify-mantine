/**
 * The theme in a real Keycloak, from the jar: what a user does on the way into an application.
 * Elements are found by the ids and roles every theme of the family shares, never by classes
 * of the component library.
 */
import { expect, test } from "@playwright/test";
import { library } from "../library.ts";
import { expectSignedIn, isDark, loginUrl, totp, violations } from "./support.ts";

test.beforeEach(async ({ page, baseURL }) => {
    await page.goto(loginUrl(baseURL ?? ""));
    await expect(page.locator("#kc-page-title")).toBeVisible();
});

test("signs in with a correct password", async ({ page }) => {
    await expect(page).toHaveTitle("Sign in to Example Realm");
    await expect(page.locator("#kc-page-title")).toHaveText("Sign in to your account");

    await page.locator("#username").fill("alice");
    await page.locator("#password").fill("correct horse");
    await page.locator("#kc-login").click();

    await expectSignedIn(page);
});

test("says in text that the password is wrong and marks the fields", async ({ page }) => {
    await page.locator("#username").fill("alice");
    await page.locator("#password").fill("wrong");
    await page.locator("#kc-login").click();

    await expect(page.locator("#input-error")).toHaveText("Invalid username or password.");
    await expect(page.locator("#username")).toHaveAttribute("aria-invalid", "true");
    await expect(page.locator("#password")).toHaveAttribute("aria-invalid", "true");
    await expect(page.locator("#username")).toHaveValue("alice");
});

test("can be used with the keyboard alone, in the order of the page", async ({ page, browserName }) => {
    // Safari only stops at links and buttons with Option+Tab unless the user changed a setting.
    const tab = browserName === "webkit" ? "Alt+Tab" : "Tab";

    await expect(page.locator("#username")).toBeFocused();
    await page.keyboard.type("alice");

    await page.keyboard.press(tab);
    await expect(page.locator("#password")).toBeFocused();
    await page.keyboard.type("correct horse");

    await page.keyboard.press(tab);
    await expect(page.getByRole("button", { name: "Show password" })).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.locator("#password")).toHaveAttribute("type", "text");
    await expect(page.getByRole("button", { name: "Hide password" })).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.locator("#password")).toHaveAttribute("type", "password");

    await page.keyboard.press(tab);
    await expect(page.locator("#rememberMe")).toBeFocused();

    await page.keyboard.press(tab);
    await expect(page.getByRole("link", { name: "Forgot Password?" })).toBeFocused();

    await page.keyboard.press(tab);
    await expect(page.locator("#kc-login")).toBeFocused();
    await page.keyboard.press("Enter");

    await expectSignedIn(page);
});

test("registers a new account, with the button disabled until the form is valid", async ({
    page,
    browserName
}) => {
    await page.getByRole("link", { name: "Register" }).click();
    await expect(page.locator("#kc-page-title")).toHaveText("Register");

    const submit = page.getByRole("button", { name: "Register" });

    await expect(submit).toBeDisabled();

    const name = `new-${browserName}-${Date.now()}`;

    await page.locator("#username").fill(name);
    await page.locator("#password").fill("a new password");
    await page.locator("#password-confirm").fill("another one");
    await page.locator("#email").fill(`${name}@example.com`);
    await page.locator("#firstName").fill("New");
    await page.locator("#lastName").fill("User");
    await page.locator("#lastName").blur();

    await expect(page.locator("#input-error-password-confirm")).toBeVisible();
    await expect(submit).toBeDisabled();

    await page.locator("#password-confirm").fill("a new password");
    await expect(submit).toBeEnabled();
    await submit.click();

    await expectSignedIn(page);
});

test("asks for a new password when the old one was temporary", async ({ page, browserName }) => {
    test.skip(browserName !== "chromium", "the account can change its password once");

    await page.locator("#username").fill("newpass");
    await page.locator("#password").fill("temporary one");
    await page.locator("#kc-login").click();

    await expect(page.locator("#kc-page-title")).toHaveText("Update password");
    await page.locator("#password-new").fill("a lasting password");
    await page.locator("#password-confirm").fill("a lasting password");
    await page.getByRole("button", { name: "Submit" }).click();

    await expectSignedIn(page);
});

test("sets up an authenticator application", async ({ page, browserName }) => {
    test.skip(browserName !== "chromium", "the account can set it up once");

    await page.locator("#username").fill("otp");
    await page.locator("#password").fill("correct horse");
    await page.locator("#kc-login").click();

    await expect(page.locator("#kc-page-title")).toHaveText("Mobile Authenticator Setup");
    await expect(page.locator("#kc-totp-secret-qr-code")).toBeVisible();

    await page.locator("#mode-manual").click();

    const secret = await page.locator("#kc-totp-secret-key").innerText();

    await page.locator("#totp").fill(totp(secret));
    await page.locator("#userLabel").fill("Test device");
    await page.locator("#saveTOTPBtn").click();

    await expectSignedIn(page);
});

test("the password reset page keeps the look and answers", async ({ page }) => {
    await page.getByRole("link", { name: "Forgot Password?" }).click();
    await expect(page.locator("#kc-page-title")).toHaveText("Forgot Your Password?");

    await page.locator("#username").fill("alice");
    await page.getByRole("button", { name: "Submit" }).click();

    // No mail server is configured. Keycloak 26 says so in an alert, older versions on the error page.
    await expect(page.getByRole("alert").or(page.locator("#kc-error-message"))).toBeVisible();
});

test("changes the language, and does not split Japanese words", async ({ page }) => {
    await page.locator("#kc-current-locale-link").click();
    await page.getByRole("menuitem", { name: "日本語" }).click();

    await expect(page.locator("html")).toHaveAttribute("lang", "ja");
    await expect(page.locator("#kc-current-locale-link")).toContainText("日本語");
    await expect(page.locator("#kc-login")).toHaveText(/^\S+$/);
});

test("mirrors the page for a language written from right to left", async ({ page }) => {
    await page.locator("#kc-current-locale-link").click();
    await page.getByRole("menuitem", { name: "عربي" }).click();

    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");

    const label = await page.locator('label[for="username"]').boundingBox();
    const input = await page.locator("#username").boundingBox();

    // The label ends where the field ends, on the right.
    expect(
        Math.abs((label?.x ?? 0) + (label?.width ?? 0) - ((input?.x ?? 0) + (input?.width ?? 0)))
    ).toBeLessThan(2);
});

test.describe("colour scheme", () => {
    test("follows the system, and the switch on the page is remembered", async ({ page }) => {
        await page.emulateMedia({ colorScheme: "dark" });
        await expect.poll(() => page.evaluate(isDark)).toBe(true);

        await page.getByRole("button", { name: "Switch to light mode" }).click();
        await expect.poll(() => page.evaluate(isDark)).toBe(false);

        await page.reload();
        await expect(page.getByRole("button", { name: "Switch to dark mode" })).toBeVisible();
        expect(await page.evaluate(isDark)).toBe(false);
    });

    test("an application carries its scheme over with ?dark=true", async ({ page, baseURL }) => {
        await page.emulateMedia({ colorScheme: "light" });
        await page.goto(loginUrl(baseURL ?? "", { dark: "true" }));

        await expect.poll(() => page.evaluate(isDark)).toBe(true);
        await expect(page).not.toHaveURL(/[?&]dark=/);

        // The next page of the same login is dark too.
        await page.getByRole("link", { name: "Register" }).click();
        await expect(page.locator("#kc-page-title")).toHaveText("Register");
        expect(await page.evaluate(isDark)).toBe(true);
    });
});

test("fits a narrow phone without scrolling sideways", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });

    for (const next of [undefined, "Register"]) {
        if (next !== undefined) {
            await page.getByRole("link", { name: next }).click();
            await expect(page.locator("#kc-page-title")).toHaveText(next);
        }

        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

        expect(overflow).toBeLessThanOrEqual(0);
    }
});

for (const colorScheme of ["light", "dark"] as const) {
    // docs/limits.md: where the library's own colours have too little contrast, the pages are
    // checked for everything else here, and for contrast in settings.spec.ts.
    const withContrast = library.paletteHasEnoughContrast[colorScheme];

    test(`has no accessibility violation${withContrast ? "" : " other than the contrast of the library's colours"} (${colorScheme})`, async ({
        page
    }) => {
        await page.emulateMedia({ colorScheme });
        // The page follows the system a moment later: axe must not look at the scheme before.
        await expect.poll(() => page.evaluate(isDark)).toBe(colorScheme === "dark");

        const check = async () => expect(await violations(page, { withContrast })).toEqual([]);

        await check();

        await page.locator("#username").fill("alice");
        await page.locator("#password").fill("wrong");
        await page.locator("#kc-login").click();
        await expect(page.locator("#input-error")).toBeVisible();
        await check();

        await page.getByRole("link", { name: "Register" }).click();
        await expect(page.locator("#kc-page-title")).toHaveText("Register");
        await check();
    });
}
