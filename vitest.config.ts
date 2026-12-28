import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";
import { kit, kitAlias } from "./kits/kit.ts";

export default defineConfig({
    resolve: { alias: kitAlias },
    plugins: [react()],
    test: {
        environment: "jsdom",
        include: ["tests/unit/**/*.test.{ts,tsx}", `kits/${kit}/*.test.{ts,tsx}`],
        setupFiles: ["tests/unit/setup.ts"],
        restoreMocks: true,
        testTimeout: 20_000
    }
});
