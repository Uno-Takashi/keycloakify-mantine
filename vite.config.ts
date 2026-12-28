import react from "@vitejs/plugin-react";
import { keycloakify } from "keycloakify/vite-plugin";
import { defineConfig } from "vite";
import { kitAlias } from "./kits/kit.ts";
import { settingNames } from "./src/login/settings.ts";

// https://vite.dev/config/
export default defineConfig({
    resolve: { alias: kitAlias },
    // The jar contains other people's code: their licences go with it.
    build: { license: { fileName: "third-party-licenses.md" } },
    plugins: [
        react(),
        keycloakify({
            themeName: "mantine",
            accountThemeImplementation: "none",
            // Keycloak passes these environment variables of the server to the theme.
            environmentVariables: settingNames.map(name => ({ name, default: "" }))
        })
    ]
});
