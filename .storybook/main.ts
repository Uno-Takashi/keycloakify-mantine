import type { StorybookConfig } from "@storybook/react-vite";

const config: StorybookConfig = {
    stories: ["../src/**/*.mdx", "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"],
    addons: [],
    framework: {
        name: "@storybook/react-vite",
        options: {}
    },
    // Not when building: Keycloakify's Vite plugin deletes the folder from the output while Storybook still copies it, and
    // the build fails now and then. The script "build-storybook" copies it afterwards.
    staticDirs: (_dirs, { configType }) => (configType === "DEVELOPMENT" ? ["../public"] : []),
    core: { disableTelemetry: true }
};
export default config;
