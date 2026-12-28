import { createTheme, darken, lighten } from "@mantine/core";
import type { CSSVariablesResolver, MantineColorsTuple, MantineThemeOverride } from "@mantine/core";
import type { ThemeSettings } from "../../src/login/ui-contract";

/** The name of the administrator's colour among Mantine's colours. */
const customColor = "brand";

/**
 * Mantine asks for ten shades of a colour. The administrator's colour is shade 6, the one
 * Mantine paints buttons and links with in the light scheme; the lighter and darker shades
 * (hover, the dark scheme, tinted backgrounds) are mixed from it.
 */
function shadesOf(color: string): MantineColorsTuple {
    return [
        lighten(color, 0.9),
        lighten(color, 0.8),
        lighten(color, 0.66),
        lighten(color, 0.52),
        lighten(color, 0.4),
        lighten(color, 0.2),
        color,
        darken(color, 0.1),
        darken(color, 0.2),
        darken(color, 0.3)
    ];
}

export function buildTheme(settings: Pick<ThemeSettings, "primaryColor" | "radius">): MantineThemeOverride {
    const { primaryColor, radius } = settings;

    return createTheme({
        // No transitions for people who asked their system for less motion.
        respectReducedMotion: true,
        ...(primaryColor !== undefined && {
            colors: { [customColor]: shadesOf(primaryColor) },
            primaryColor: customColor
        }),
        // A number is a size in pixels; Mantine turns it into rem.
        ...(radius !== undefined && { defaultRadius: radius })
    });
}

/**
 * Mantine's colours for secondary text (`dimmed`), errors and success do not reach the
 * contrast of 4.5:1 that small text needs: 3.3:1 to 4:1 on Mantine's own backgrounds.
 * They are replaced by darker (light scheme) and lighter (dark scheme) shades of the same
 * Mantine colours, for every component that uses the variables.
 *
 * The two `--kc-` variables are the theme's own: Mantine has no colour for warning text and
 * none for a page behind a card.
 */
export const resolveCssVariables: CSSVariablesResolver = () => ({
    variables: {},
    light: {
        "--mantine-color-dimmed": "var(--mantine-color-gray-7)",
        "--mantine-color-error": "var(--mantine-color-red-8)",
        "--mantine-color-success": "var(--mantine-color-teal-9)",
        "--kc-color-warning": "var(--mantine-color-orange-9)",
        "--kc-color-page": "var(--mantine-color-gray-0)"
    },
    dark: {
        "--mantine-color-dimmed": "var(--mantine-color-dark-1)",
        "--mantine-color-error": "var(--mantine-color-red-4)",
        "--mantine-color-success": "var(--mantine-color-teal-4)",
        "--kc-color-warning": "var(--mantine-color-yellow-4)",
        "--kc-color-page": "var(--mantine-color-dark-8)"
    }
});
