import { DirectionProvider, MantineProvider } from "@mantine/core";
import { useMemo } from "react";
import type { ThemeRootProps } from "../../src/login/ui-contract";
import { buildTheme, resolveCssVariables } from "./theme";
// Mantine's styles in a cascade layer: the few rules of `shell.css` win without a fight
// over specificity or the order of the stylesheets.
import "@mantine/core/styles.layer.css";
import "./shell.css";

export function ThemeRoot(props: ThemeRootProps) {
    const { settings, scheme, direction, children } = props;

    const { primaryColor, radius } = settings;

    const theme = useMemo(() => buildTheme({ primaryColor, radius }), [primaryColor, radius]);

    return (
        // Mantine's components ask the provider for the direction (menus, keyboard arrows); its
        // styles follow the `dir` attribute of the document, which the template sets.
        // The provider only reads `initialDirection` once, hence the key.
        <DirectionProvider key={direction} initialDirection={direction} detectDirection={false}>
            <MantineProvider
                theme={theme}
                // The page decides the scheme (system, switch, `?dark=`), not Mantine's own storage.
                forceColorScheme={scheme}
                cssVariablesResolver={resolveCssVariables}
            >
                {children}
            </MantineProvider>
        </DirectionProvider>
    );
}
