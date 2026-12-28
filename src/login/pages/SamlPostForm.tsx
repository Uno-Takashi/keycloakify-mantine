/**
 * The form that carries a SAML message to the other party (saml-post-form.ftl).
 * It is submitted as soon as it is on the page; the user only sees it for a moment.
 */
import { useEffect, useState } from "react";
import { Button, Stack, Text } from "../ui";
import type { PageProps } from "./PageProps";

export default function SamlPostForm(props: PageProps<"saml-post-form.ftl">) {
    const { kcContext, i18n, Template } = props;

    const { msg } = i18n;

    const { samlPost } = kcContext;

    const [htmlFormElement, setHtmlFormElement] = useState<HTMLFormElement | null>(null);

    useEffect(() => {
        if (htmlFormElement === null) {
            return;
        }

        // Storybook
        if (samlPost.url === "#") {
            alert("In a real Keycloak the user would be redirected immediately");
            return;
        }

        htmlFormElement.requestSubmit();
    }, [htmlFormElement, samlPost.url]);

    return (
        <Template kcContext={kcContext} i18n={i18n} headerNode={msg("saml.post-form.title")}>
            <Stack>
                <Text as="p">{msg("saml.post-form.message")}</Text>
                <form name="saml-post-binding" method="post" action={samlPost.url} ref={setHtmlFormElement}>
                    {samlPost.SAMLRequest && (
                        <input type="hidden" name="SAMLRequest" value={samlPost.SAMLRequest} />
                    )}
                    {samlPost.SAMLResponse && (
                        <input type="hidden" name="SAMLResponse" value={samlPost.SAMLResponse} />
                    )}
                    {samlPost.relayState && (
                        <input type="hidden" name="RelayState" value={samlPost.relayState} />
                    )}
                    <noscript>
                        <Stack>
                            <Text as="p">{msg("saml.post-form.js-disabled")}</Text>
                            <Button type="submit" variant="primary" block>
                                {msg("doContinue")}
                            </Button>
                        </Stack>
                    </noscript>
                </form>
            </Stack>
        </Template>
    );
}
