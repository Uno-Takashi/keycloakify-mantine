import { Box, Group } from "@mantine/core";
import type { PageShellProps } from "../../src/login/ui-contract";

export function PageShell(props: PageShellProps) {
    const { settings, brand, toolbar, children } = props;

    return (
        <div className="kc-shell" data-kc-page="" data-layout={settings.layout}>
            <div className="kc-shell__main">
                <Group className="kc-shell__toolbar" justify="flex-end" gap="xs" px="md" pt="sm">
                    {toolbar}
                </Group>
                <main className="kc-shell__content">
                    <Box
                        id="kc-header-wrapper"
                        className="kc-shell__brand"
                        mb="lg"
                        ta="center"
                        fz="h3"
                        fw="bold"
                    >
                        {brand}
                    </Box>
                    {children}
                </main>
            </div>
            {settings.layout === "split" && settings.sideImageUrl !== undefined && (
                <div
                    className="kc-shell__side"
                    data-kc-side-image=""
                    aria-hidden="true"
                    style={{ backgroundImage: `url(${JSON.stringify(settings.sideImageUrl)})` }}
                />
            )}
        </div>
    );
}
