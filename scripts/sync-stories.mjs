/**
 * Copies the stories Keycloakify ships for its login pages into `src/login/pages/`.
 *
 * The stories describe many states of every page (errors, long texts, several credentials ...).
 * They are the scenarios of Storybook and of the parity tests, so they are kept as upstream writes
 * them: run this script again after updating Keycloakify, never edit the copies.
 */
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const sourceDir = join(root, "node_modules/keycloakify/stories/login/pages");
const targetDir = join(root, "src/login/pages");

const header = `// Copied from keycloakify/stories/login/pages by scripts/sync-stories.mjs. Do not edit.\n`;

await mkdir(targetDir, { recursive: true });

const names = (await readdir(sourceDir)).filter(name => name.endsWith(".stories.tsx")).toSorted();

for (const name of names) {
    const source = await readFile(join(sourceDir, name), "utf8");

    const patched = source
        // The automatic JSX runtime needs no React in scope.
        .replace(/^import React from "react";\n/m, "")
        // Storybook 9 and later: the types come from the framework package.
        .replace(/from "@storybook\/react";/g, 'from "@storybook/react-vite";')
        // Upstream imports its own build output; here it is a package.
        .replace(/from "(?:\.\.\/)+dist\/login";/g, 'from "keycloakify/login/KcContext";');

    await writeFile(join(targetDir, name), header + patched);
}

process.stdout.write(`${names.length} story files written to src/login/pages\n`);
