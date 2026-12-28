/**
 * Every page of the theme, in every state Keycloakify's stories describe, is compared with the
 * page of Keycloakify's default theme drawn from the same data. The look differs; what Keycloak,
 * its scripts and end-to-end tests rely on must not.
 */
import { render, waitFor } from "@testing-library/react";
import { fetchMessages_defaultSet } from "keycloakify/login/i18n/messages_defaultSet";
import { describe, expect, test } from "vitest";
import KcPage from "../../src/login/KcPage";
import type { KcContext } from "../../src/login/KcContext";
import { ReferenceKcPage } from "./support/ReferenceKcPage";
import { describePage, type PageSignature } from "./support/signature";
import { storyCases } from "./support/stories";

/** Ids of the default theme that only existed to style or script its own markup. */
const droppedIds = new Set([
    "kc-header",
    "kc-content-wrapper",
    "kc-form-wrapper",
    "kc-locale-wrapper",
    "kc-locale-dropdown",
    "language-switch1",
    "kc-registration-container",
    // A wrapper around remember-me and the like; empty on most pages.
    "kc-form-options"
]);

/**
 * Texts of the default theme that this theme leaves out on purpose.
 *
 * - `login-oauth-grant.ftl`: the original prints the address of the client's privacy policy as
 *   text and shows no link (a slip in its condition). Keycloak's own template shows the links
 *   to the policy and to the terms; so does this theme.
 * - `login-recovery-authn-code-config.ftl`: "Warning alert:" is an English text for screen
 *   readers that is written into the original, not one of Keycloak's messages.
 */
const droppedTexts: Partial<Record<KcContext["pageId"], RegExp>> = {
    "login-oauth-grant.ftl": /^https?:\/\//,
    "login-recovery-authn-code-config.ftl": /^Warning alert:$/
};

async function describeRendered(
    Page: (props: { kcContext: KcContext }) => React.ReactNode,
    kcContext: KcContext,
    options: { withSubmitValues: boolean }
): Promise<PageSignature> {
    // Until its translations have arrived a page shows English, for longer on a slow machine than the check below looks.
    await fetchMessages_defaultSet(kcContext.locale?.currentLanguageTag ?? "en");

    const { container, unmount } = render(<Page kcContext={kcContext} />);

    // The page and its translations are loaded lazily.
    await waitFor(() => expect(container.querySelector("#kc-page-title, #kc-username")).not.toBeNull());

    // Effects change the page once more (the user profile form, scripts that show a part):
    // the page is described when two looks in a row see the same.
    let previous = "";
    let signature = describePage(container, options);

    await waitFor(
        () => {
            signature = describePage(container, options);

            const current = JSON.stringify(signature);
            const isSettled = current === previous;

            previous = current;

            expect(isSettled).toBe(true);
        },
        { interval: 20 }
    );

    unmount();

    return signature;
}

describe.each(storyCases.map(storyCase => [`${storyCase.pageId} › ${storyCase.name}`, storyCase] as const))(
    "%s",
    (_title, storyCase) => {
        test("keeps what Keycloak relies on", async () => {
            const reference = await describeRendered(ReferenceKcPage, storyCase.getKcContext(), {
                withSubmitValues: true
            });
            const actual = await describeRendered(KcPage, storyCase.getKcContext(), {
                withSubmitValues: true
            });

            expect
                .soft(
                    actual.forms.map(({ id, action, method, posted }) => ({ id, action, method, posted })),
                    "forms and the values they post"
                )
                .toEqual(
                    reference.forms.map(({ id, action, method, posted }) => ({ id, action, method, posted }))
                );

            expect
                .soft(
                    actual.forms.map(form => form.submits),
                    "submit buttons (name|id|value|state)"
                )
                .toEqual(reference.forms.map(form => form.submits));

            expect
                .soft(
                    reference.links.filter(href => !actual.links.includes(href)),
                    "links of the original that are missing"
                )
                .toEqual([]);

            expect
                .soft(
                    reference.ids.filter(
                        id => !droppedIds.has(id) && !/^language-\d+$/.test(id) && !actual.ids.includes(id)
                    ),
                    "ids of the original that are missing"
                )
                .toEqual([]);

            const actualText = actual.texts.join(" ");

            expect
                .soft(
                    reference.texts.filter(
                        text =>
                            !/^[*|:]+$/.test(text) &&
                            droppedTexts[storyCase.pageId]?.test(text) !== true &&
                            !actualText.includes(text)
                    ),
                    "texts of the original that are missing"
                )
                .toEqual([]);
        });
    }
);
