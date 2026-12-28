/**
 * Which colour scheme to draw, and how the user changes it.
 *
 * In order of precedence:
 * 1. the scheme fixed by the administrator (`LOGIN_THEME_COLOR_SCHEME=light|dark`),
 * 2. the user's own choice, made with the switch on the page (kept in local storage),
 * 3. `?dark=true|false` in the address, which an application adds to carry its own scheme
 *    over to the login page (kept for the rest of the browser session),
 * 4. the preference of the operating system.
 */
import { useCallback, useEffect, useState } from "react";
import type { ColorScheme, ThemeSettings } from "./ui-contract";

export const userChoiceStorageKey = "kc-login-theme.scheme";
export const urlChoiceStorageKey = "kc-login-theme.scheme-from-url";

const darkQuery = "(prefers-color-scheme: dark)";

function isColorScheme(value: unknown): value is ColorScheme {
    return value === "light" || value === "dark";
}

/** Storage can be switched off in the browser, in which case reading or writing throws. */
function readStorage(storage: "localStorage" | "sessionStorage", key: string): string | null {
    try {
        return window[storage].getItem(key);
    } catch {
        return null;
    }
}

function writeStorage(storage: "localStorage" | "sessionStorage", key: string, value: string) {
    try {
        window[storage].setItem(key, value);
    } catch {
        // The choice then lasts until the page is left.
    }
}

/** Reads `?dark=`, remembers it for the session and removes it from the address. */
function readUrlChoice(): ColorScheme | undefined {
    const url = new URL(window.location.href);
    const value = url.searchParams.get("dark");

    if (value !== "true" && value !== "false") {
        const remembered = readStorage("sessionStorage", urlChoiceStorageKey);

        return isColorScheme(remembered) ? remembered : undefined;
    }

    const scheme: ColorScheme = value === "true" ? "dark" : "light";

    writeStorage("sessionStorage", urlChoiceStorageKey, scheme);
    url.searchParams.delete("dark");
    window.history.replaceState(window.history.state, "", url);

    return scheme;
}

function readSystemScheme(): ColorScheme {
    return typeof window.matchMedia === "function" && window.matchMedia(darkQuery).matches ? "dark" : "light";
}

export function resolveColorScheme(setting: ThemeSettings["colorScheme"]): ColorScheme {
    if (setting !== "auto") {
        return setting;
    }

    const userChoice = readStorage("localStorage", userChoiceStorageKey);

    if (isColorScheme(userChoice)) {
        return userChoice;
    }

    return readUrlChoice() ?? readSystemScheme();
}

export function useColorScheme(setting: ThemeSettings["colorScheme"]): {
    scheme: ColorScheme;
    /** `undefined` when the administrator fixed the scheme: there is then nothing to switch. */
    toggleScheme: (() => void) | undefined;
} {
    const [scheme, setScheme] = useState(() => resolveColorScheme(setting));

    useEffect(() => {
        if (setting !== "auto" || typeof window.matchMedia !== "function") {
            return;
        }

        const media = window.matchMedia(darkQuery);
        const follow = () => setScheme(resolveColorScheme(setting));

        media.addEventListener("change", follow);

        return () => media.removeEventListener("change", follow);
    }, [setting]);

    useEffect(() => {
        document.documentElement.style.colorScheme = scheme;
        document.documentElement.dataset.colorScheme = scheme;
    }, [scheme]);

    const toggleScheme = useCallback(() => {
        setScheme(current => {
            const next: ColorScheme = current === "dark" ? "light" : "dark";

            writeStorage("localStorage", userChoiceStorageKey, next);

            return next;
        });
    }, []);

    return { scheme, toggleScheme: setting === "auto" ? toggleScheme : undefined };
}
