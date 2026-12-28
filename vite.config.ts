import react from "@vitejs/plugin-react";
import { keycloakify } from "keycloakify/vite-plugin";
import { defineConfig } from "vite";
import { settingNames } from "./src/login/settings.ts";

// https://vite.dev/config/
export default defineConfig({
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
