import { createContext, useContext } from "react";
import type { ColorScheme, ThemeSettings } from "./ui-contract";

export type ThemeContextValue = {
    settings: ThemeSettings;
    scheme: ColorScheme;
    /** `undefined` when the scheme is fixed by the administrator. */
    toggleScheme: (() => void) | undefined;
};

export const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function useTheme(): ThemeContextValue {
    const value = useContext(ThemeContext);

    if (value === undefined) {
        throw new Error("useTheme must be used inside <KcPage>");
    }

    return value;
}
