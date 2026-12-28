/** The rules of the constitution that can be read from the source files. */
import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, expect, test } from "vitest";
import { library } from "../library.ts";

const loginDir = join(import.meta.dirname, "../../src/login");

function sourceFiles(dir: string): string[] {
    return readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
        const path = join(dir, entry.name);

        if (entry.isDirectory()) {
            return sourceFiles(path);
        }

        return /\.tsx?$/.test(entry.name) ? [path] : [];
    });
}

const files = sourceFiles(loginDir).map(path => ({
    path: relative(loginDir, path),
    source: readFileSync(path, "utf8")
}));

const outsideUi = files.filter(file => !file.path.startsWith("ui/"));
const pages = files.filter(
    file =>
        file.path.startsWith("pages/") &&
        !file.path.includes(".stories.") &&
        file.path !== "pages/PageProps.ts"
);

function importsOf(source: string): string[] {
    return [...source.matchAll(/from\s+"([^"]+)"|import\s+"([^"]+)"|import\("([^"]+)"\)/g)].map(
        match => match[1] ?? match[2] ?? match[3] ?? ""
    );
}

describe("the component library has one door", () => {
    test.each(outsideUi.map(file => [file.path, file] as const))("%s does not import it", (_path, file) => {
        const forbidden = importsOf(file.source).filter(name => library.packages.test(name));

        expect(forbidden).toEqual([]);
    });
});

/** What a page may import, see specs/001-login-theme/contracts/page-porting.md. */
const allowed = (name: string) =>
    name === "react" ||
    name === "../ui" ||
    name === "../ui-contract" ||
    name === "./PageProps" ||
    name === "../UserProfileFormFieldsProps" ||
    name.startsWith("../components/") ||
    name === "keycloakify/lib/kcSanitize" ||
    name.startsWith("keycloakify/tools/") ||
    /^keycloakify\/login\/pages\/\w+\.useScript$/.test(name);

describe("pages follow the porting contract", () => {
    test("every page of Keycloakify has a page here", () => {
        const originals = readdirSync(
            join(import.meta.dirname, "../../node_modules/keycloakify/src/login/pages")
        )
            .filter(name => /^[A-Z]\w+\.tsx$/.test(name))
            .map(name => `pages/${name}`)
            .toSorted();

        expect(
            pages
                .map(file => file.path)
                .filter(path => path !== "pages/PageProps.ts")
                .toSorted()
        ).toEqual(originals);
    });

    test.each(pages.map(file => [file.path, file] as const))("%s", (_path, file) => {
        expect(
            importsOf(file.source).filter(name => !allowed(name)),
            "imports"
        ).toEqual([]);

        expect(file.source, "styling of the default theme").not.toMatch(
            /kcClsx|doUseDefaultCss|\bpf-[a-z]|\bfa-[a-z]/
        );
        expect(file.source, "inline styles").not.toMatch(/\sstyle=\{/);
        expect(file.source, "positive tabIndex").not.toMatch(/tabIndex=\{[1-9]/);
    });
});
