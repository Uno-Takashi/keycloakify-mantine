/**
 * What the tests need to know about the component library of this theme.
 * Every other test file is the same in all themes of the family.
 */
export const library = {
    name: "Mantine",

    /** The name of the theme in Keycloak, as in `vite.config.ts`. */
    themeName: "mantine",

    /**
     * Where the first Keycloak of the end-to-end tests listens (the second one on the next
     * port). Each theme of the family has its own, so that their tests can run side by side.
     */
    e2ePort: 18090,

    /** Packages only `src/login/ui/` may import. */
    packages: /^(@mantine\/|@tabler\/)/,

    /**
     * Whether the library's own colours have the contrast WCAG AA asks for (4.5:1).
     * Mantine's primary colour does not in the light scheme, see docs/limits.md: the pages are
     * then checked for everything but contrast, and for contrast with `configuredPrimaryColor`.
     */
    paletteHasEnoughContrast: { light: false, dark: true },

    /** A primary colour with enough contrast in the light scheme: Mantine's `blue.8`. */
    configuredPrimaryColor: "#1971c2"
} as const;
