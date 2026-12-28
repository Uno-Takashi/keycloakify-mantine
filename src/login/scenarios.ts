/**
 * Named states of the pages, drawn from mocked data: the development server, the stories
 * and the tests all show the same ones.
 */
import type { DeepPartial } from "keycloakify/tools/DeepPartial";
import type { KcContext } from "./KcContext";
import { getKcContextMock } from "./KcPageStory";

type PageId = KcContext["pageId"];

type Scenario<Id extends PageId = PageId> = {
    pageId: Id;
    name: string;
    overrides?: DeepPartial<Extract<KcContext, { pageId: Id }>>;
};

function scenario<Id extends PageId>(
    pageId: Id,
    name: string,
    overrides?: DeepPartial<Extract<KcContext, { pageId: Id }>>
): Scenario {
    return { pageId, name, overrides } as Scenario;
}

const socialProviders = [
    { alias: "google", providerId: "google", displayName: "Google", loginUrl: "#google" },
    { alias: "github", providerId: "github", displayName: "GitHub", loginUrl: "#github" },
    { alias: "microsoft", providerId: "microsoft", displayName: "Microsoft", loginUrl: "#microsoft" },
    { alias: "corporate", providerId: "saml", displayName: "Corporate SSO", loginUrl: "#corporate" }
];

export const scenarios: Scenario[] = [
    scenario("login.ftl", "default"),
    scenario("login.ftl", "with-error", {
        login: { username: "alice" },
        messagesPerField: {
            existsError: (...fields: string[]) => fields.includes("username") || fields.includes("password"),
            getFirstError: () => "Invalid username or password.",
            get: () => "Invalid username or password.",
            exists: (field: string) => field === "username" || field === "password"
        }
    }),
    scenario("login.ftl", "with-social-providers", {
        social: { displayInfo: true, providers: socialProviders }
    }),
    scenario("login.ftl", "with-message", {
        message: { type: "success", summary: "Your password has been updated." }
    }),
    scenario("login.ftl", "without-registration", { realm: { registrationAllowed: false } }),
    scenario("register.ftl", "default"),
    scenario("register.ftl", "with-terms", { termsAcceptanceRequired: true })
];

export function findScenario(pageId: string, name: string): Scenario | undefined {
    return scenarios.find(candidate => candidate.pageId === pageId && candidate.name === name);
}

export function getScenarioKcContext(search: URLSearchParams): KcContext {
    const pageId = search.get("page") ?? "login.ftl";
    const name = search.get("scenario") ?? "default";

    const found = findScenario(pageId, name) ?? scenario(pageId as PageId, name);

    const properties = Object.fromEntries(
        [...search].filter(([key]) => key.startsWith("LOGIN_THEME_")).map(([key, value]) => [key, value])
    );

    const locale = search.get("locale");

    return getKcContextMock({
        pageId: found.pageId,
        overrides: {
            ...found.overrides,
            ...(Object.keys(properties).length !== 0 && { properties }),
            ...(locale !== null && { locale: { currentLanguageTag: locale } })
        } as never
    });
}
