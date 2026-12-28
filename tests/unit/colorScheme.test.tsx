import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, test, vi } from "vitest";
import {
    resolveColorScheme,
    urlChoiceStorageKey,
    useColorScheme,
    userChoiceStorageKey
} from "../../src/login/colorScheme";

function setSystemScheme(scheme: "light" | "dark") {
    vi.spyOn(window, "matchMedia").mockImplementation(
        query =>
            ({
                matches: scheme === "dark" && query.includes("dark"),
                media: query,
                addEventListener: () => undefined,
                removeEventListener: () => undefined
            }) as unknown as MediaQueryList
    );
}

afterEach(() => {
    window.history.replaceState(null, "", "/");
});

describe("resolveColorScheme", () => {
    test("a scheme fixed by the administrator wins over everything", () => {
        setSystemScheme("dark");
        window.localStorage.setItem(userChoiceStorageKey, "dark");
        window.history.replaceState(null, "", "/?dark=true");

        expect(resolveColorScheme("light")).toBe("light");
        expect(window.location.search).toBe("?dark=true");
    });

    test("follows the system when nothing else is known", () => {
        setSystemScheme("dark");
        expect(resolveColorScheme("auto")).toBe("dark");

        setSystemScheme("light");
        expect(resolveColorScheme("auto")).toBe("light");
    });

    test("?dark= wins over the system, is remembered for the session and leaves the address", () => {
        setSystemScheme("light");
        window.history.replaceState(null, "", "/realms/a/login?client_id=app&dark=true&tab_id=1");

        expect(resolveColorScheme("auto")).toBe("dark");
        expect(window.location.search).toBe("?client_id=app&tab_id=1");
        expect(window.sessionStorage.getItem(urlChoiceStorageKey)).toBe("dark");

        // The next page of the same login has no parameter any more.
        expect(resolveColorScheme("auto")).toBe("dark");
    });

    test("?dark=false asks for the light scheme", () => {
        setSystemScheme("dark");
        window.history.replaceState(null, "", "/?dark=false");

        expect(resolveColorScheme("auto")).toBe("light");
    });

    test("a value of ?dark= that is not a boolean is ignored and stays in the address", () => {
        setSystemScheme("light");
        window.history.replaceState(null, "", "/?dark=yes");

        expect(resolveColorScheme("auto")).toBe("light");
        expect(window.location.search).toBe("?dark=yes");
    });

    test("the user's own choice wins over ?dark= and the system", () => {
        setSystemScheme("dark");
        window.localStorage.setItem(userChoiceStorageKey, "light");
        window.history.replaceState(null, "", "/?dark=true");

        expect(resolveColorScheme("auto")).toBe("light");
    });

    test("a stored value that is not a scheme is ignored", () => {
        setSystemScheme("dark");
        window.localStorage.setItem(userChoiceStorageKey, "purple");

        expect(resolveColorScheme("auto")).toBe("dark");
    });

    test("works when storage is switched off", () => {
        setSystemScheme("dark");
        vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
            throw new DOMException("denied", "SecurityError");
        });
        vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
            throw new DOMException("denied", "SecurityError");
        });
        window.history.replaceState(null, "", "/?dark=false");

        expect(resolveColorScheme("auto")).toBe("light");
    });
});

describe("useColorScheme", () => {
    test("the switch changes the scheme, remembers it and tells the browser", () => {
        setSystemScheme("light");

        const { result } = renderHook(() => useColorScheme("auto"));

        expect(result.current.scheme).toBe("light");
        expect(document.documentElement.style.colorScheme).toBe("light");

        act(() => result.current.toggleScheme?.());

        expect(result.current.scheme).toBe("dark");
        expect(window.localStorage.getItem(userChoiceStorageKey)).toBe("dark");
        expect(document.documentElement.style.colorScheme).toBe("dark");
        expect(document.documentElement.dataset["colorScheme"]).toBe("dark");
    });

    test("there is no switch when the administrator fixed the scheme", () => {
        const { result } = renderHook(() => useColorScheme("dark"));

        expect(result.current.scheme).toBe("dark");
        expect(result.current.toggleScheme).toBeUndefined();
    });

    test("follows the system while the page is open", () => {
        let notify: (() => void) | undefined;
        let isDark = false;

        vi.spyOn(window, "matchMedia").mockImplementation(
            query =>
                ({
                    get matches() {
                        return isDark;
                    },
                    media: query,
                    addEventListener: (_type: string, listener: () => void) => {
                        notify = listener;
                    },
                    removeEventListener: () => undefined
                }) as unknown as MediaQueryList
        );

        const { result } = renderHook(() => useColorScheme("auto"));

        expect(result.current.scheme).toBe("light");

        isDark = true;
        act(() => notify?.());

        expect(result.current.scheme).toBe("dark");
    });
});
