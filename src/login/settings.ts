/**
 * Settings read from environment variables of the Keycloak server.
 *
 * The names are declared in `vite.config.ts` (`environmentVariables`), which makes Keycloak hand
 * their values to the theme as `kcContext.properties`. A value that is not understood is ignored,
 * so a typing mistake in an environment variable never breaks the login page.
 */
import type { ThemeSettings } from "./ui-contract";

export const settingNames = [
    "LOGIN_THEME_PRIMARY_COLOR",
    "LOGIN_THEME_RADIUS",
    "LOGIN_THEME_LOGO_URL",
    "LOGIN_THEME_LOGO_DARK_URL",
    "LOGIN_THEME_LAYOUT",
    "LOGIN_THEME_SIDE_IMAGE_URL",
    "LOGIN_THEME_COLOR_SCHEME"
] as const;

export type SettingName = (typeof settingNames)[number];

const hexColor = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i;

const maxRadius = 32;

function readColor(value: string): string | undefined {
    return hexColor.test(value) ? value.toLowerCase() : undefined;
}

function readRadius(value: string): number | undefined {
    if (!/^\d{1,2}$/.test(value)) {
        return undefined;
    }

    const radius = Number(value);

    return radius <= maxRadius ? radius : undefined;
}

/** Only web addresses and paths on the same server: never `javascript:` or `data:`. */
function readUrl(value: string): string | undefined {
    if (/^https?:\/\/[^\s]+$/i.test(value)) {
        return value;
    }

    if (/^\/(?!\/)[^\s]*$/.test(value)) {
        return value;
    }

    return undefined;
}

function readChoice<Choice extends string>(
    value: string,
    choices: readonly Choice[],
    fallback: Choice
): Choice {
    const choice = choices.find(candidate => candidate === value.toLowerCase());

    return choice ?? fallback;
}

export function readThemeSettings(properties: Partial<Record<SettingName, string>>): ThemeSettings {
    const get = (name: SettingName) => (properties[name] ?? "").trim();

    return {
        primaryColor: readColor(get("LOGIN_THEME_PRIMARY_COLOR")),
        radius: readRadius(get("LOGIN_THEME_RADIUS")),
        logoUrl: readUrl(get("LOGIN_THEME_LOGO_URL")),
        logoDarkUrl: readUrl(get("LOGIN_THEME_LOGO_DARK_URL")),
        layout: readChoice(get("LOGIN_THEME_LAYOUT"), ["center", "split"], "center"),
        sideImageUrl: readUrl(get("LOGIN_THEME_SIDE_IMAGE_URL")),
        colorScheme: readChoice(get("LOGIN_THEME_COLOR_SCHEME"), ["auto", "light", "dark"], "auto")
    };
}
