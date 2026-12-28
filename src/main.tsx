import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { KcPage } from "./kc.gen";

// With `pnpm dev` there is no Keycloak: the page is drawn from mocked data instead.
// `?page=register.ftl&scenario=with-errors` chooses what to show, see `src/login/scenarios.ts`.
if (import.meta.env.DEV && window.kcContext === undefined) {
    const { getScenarioKcContext } = await import("./login/scenarios");

    window.kcContext = getScenarioKcContext(new URLSearchParams(window.location.search));
}

const root = document.getElementById("root");

if (root === null) {
    throw new Error("The page has no #root element");
}

createRoot(root).render(
    <StrictMode>
        {window.kcContext === undefined ? (
            <h1>No Keycloak Context</h1>
        ) : (
            <KcPage kcContext={window.kcContext} />
        )}
    </StrictMode>
);
