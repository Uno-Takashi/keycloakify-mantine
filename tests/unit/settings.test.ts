import { describe, expect, test } from "vitest";
import { readThemeSettings } from "../../src/login/settings";

const defaults = {
    primaryColor: undefined,
    radius: undefined,
    logoUrl: undefined,
    logoDarkUrl: undefined,
    layout: "center",
    sideImageUrl: undefined,
    colorScheme: "auto"
};

describe("readThemeSettings", () => {
    test("uses the defaults when nothing is set", () => {
        expect(readThemeSettings({})).toEqual(defaults);
    });

    test("reads every setting", () => {
        expect(
            readThemeSettings({
                LOGIN_THEME_PRIMARY_COLOR: " #722ED1 ",
                LOGIN_THEME_RADIUS: "12",
                LOGIN_THEME_LOGO_URL: "https://example.com/logo.svg",
                LOGIN_THEME_LOGO_DARK_URL: "/assets/logo-dark.svg",
                LOGIN_THEME_LAYOUT: "Split",
                LOGIN_THEME_SIDE_IMAGE_URL: "https://example.com/side.jpg",
                LOGIN_THEME_COLOR_SCHEME: "DARK"
            })
        ).toEqual({
            primaryColor: "#722ed1",
            radius: 12,
            logoUrl: "https://example.com/logo.svg",
            logoDarkUrl: "/assets/logo-dark.svg",
            layout: "split",
            sideImageUrl: "https://example.com/side.jpg",
            colorScheme: "dark"
        });
    });

    test.each([
        ["LOGIN_THEME_PRIMARY_COLOR", "blue"],
        ["LOGIN_THEME_PRIMARY_COLOR", "#12345"],
        ["LOGIN_THEME_PRIMARY_COLOR", "#1677ff; background: red"],
        ["LOGIN_THEME_RADIUS", "-1"],
        ["LOGIN_THEME_RADIUS", "33"],
        ["LOGIN_THEME_RADIUS", "8px"],
        ["LOGIN_THEME_LOGO_URL", "javascript:alert(1)"],
        ["LOGIN_THEME_LOGO_URL", "data:image/svg+xml,<svg/>"],
        ["LOGIN_THEME_LOGO_URL", "//example.com/logo.svg"],
        ["LOGIN_THEME_LOGO_URL", "https://example.com/a b.svg"],
        ["LOGIN_THEME_LAYOUT", "sidebar"],
        ["LOGIN_THEME_COLOR_SCHEME", "black"]
    ] as const)("ignores %s=%s", (name, value) => {
        expect(readThemeSettings({ [name]: value })).toEqual(defaults);
    });

    test("accepts a radius of zero and the largest one", () => {
        expect(readThemeSettings({ LOGIN_THEME_RADIUS: "0" }).radius).toBe(0);
        expect(readThemeSettings({ LOGIN_THEME_RADIUS: "32" }).radius).toBe(32);
    });
});
