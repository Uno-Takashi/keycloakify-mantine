/**
 * Takes a picture of every story of the built Storybook, for looking through all pages at once
 * and for attaching to pull requests.
 *
 *     pnpm build-storybook && node scripts/screenshots.mjs [--scheme=dark] [--width=390] [--filter=login-otp]
 *
 * The pictures go to artifacts/screenshots/<scheme>-<width>/.
 */
import { createServer } from "node:http";
import { mkdir, readFile, rm } from "node:fs/promises";
import { dirname, extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const staticDir = join(root, "storybook-static");

const options = Object.fromEntries(
    process.argv.slice(2).map(argument => {
        const [name, value = "true"] = argument.replace(/^--/, "").split("=");

        return [name, value];
    })
);

const scheme = options.scheme === "dark" ? "dark" : "light";
const width = Number(options.width ?? 1280);
const outDir = join(root, "artifacts/screenshots", `${scheme}-${width}`);

const types = {
    ".html": "text/html",
    ".js": "text/javascript",
    ".css": "text/css",
    ".json": "application/json",
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".woff2": "font/woff2"
};

const server = createServer(async (request, response) => {
    const path = normalize(decodeURIComponent(new URL(request.url ?? "/", "http://localhost").pathname));
    const file = join(staticDir, path === "/" ? "index.html" : path);

    try {
        const body = await readFile(file);

        response.writeHead(200, { "content-type": types[extname(file)] ?? "application/octet-stream" });
        response.end(body);
    } catch {
        response.writeHead(404).end();
    }
});

await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));

const { port } = server.address();
const index = JSON.parse(await readFile(join(staticDir, "index.json"), "utf8"));
const stories = Object.values(index.entries)
    .filter(entry => entry.type === "story")
    .filter(entry => options.filter === undefined || entry.id.includes(options.filter));

// With a filter the other pictures of an earlier run stay.
if (options.filter === undefined) {
    await rm(outDir, { recursive: true, force: true });
}

await mkdir(outDir, { recursive: true });

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width, height: 800 }, colorScheme: scheme });
const problems = [];

for (const story of stories) {
    const page = await context.newPage();

    page.on("console", message => {
        if (message.type() === "error" || message.type() === "warning") {
            problems.push(`${story.id}: ${message.type()}: ${message.text().slice(0, 300)}`);
        }
    });
    page.on("pageerror", error => problems.push(`${story.id}: ${String(error).slice(0, 300)}`));

    await page.goto(`http://127.0.0.1:${port}/iframe.html?id=${story.id}&viewMode=story`);

    try {
        await page.waitForSelector("#kc-page-title, #kc-username", { timeout: 10_000 });
        await page.waitForTimeout(250);
    } catch {
        problems.push(`${story.id}: the page did not appear`);
    }

    await page.screenshot({ path: join(outDir, `${story.id}.png`), fullPage: true });
    await page.close();
}

await browser.close();
server.close();

process.stdout.write(`${stories.length} pictures in ${outDir}\n`);

if (problems.length !== 0) {
    process.stdout.write(
        `${problems.length} messages in the browser console:\n${[...new Set(problems)].join("\n")}\n`
    );
}
