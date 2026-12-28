/**
 * Chooses the UI kit: one folder here for each major version of the component library.
 *
 * The rest of the theme imports the kit as `#ui`. That is the folder named under "imports" in `package.json`, or the
 * one in the environment variable `UI_KIT`, for example `UI_KIT=<folder> pnpm dev`.
 */
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const { imports } = JSON.parse(readFileSync(join(import.meta.dirname, "../package.json"), "utf8")) as {
    imports: { "#ui": string };
};

export const kit = process.env["UI_KIT"] || (imports["#ui"].split("/")[2] ?? "");

const entry = join(import.meta.dirname, kit, "index.ts");

if (!existsSync(entry)) {
    throw new Error(`There is no UI kit "${kit}" in kits/.`);
}

/** For `resolve.alias` of Vite and Vitest. */
export const kitAlias = { "#ui": entry };
