/**
 * Consent to what an application asks for (login-oauth-grant.ftl), shown when the client
 * requires consent and the user has not yet granted the requested scopes.
 */
import { Button, Heading, ItemList, Link, Stack, Text } from "../ui";
import type { PageProps } from "./PageProps";

export default function LoginOauthGrant(props: PageProps<"login-oauth-grant.ftl">) {
    const { kcContext, i18n, Template } = props;

    const { url, oauth, client } = kcContext;

    const { msg, advancedMsg, advancedMsgStr } = i18n;

    return (
        <Template
            kcContext={kcContext}
            i18n={i18n}
            headerNode={
                <Stack gap="sm" align="start">
                    {client.attributes.logoUri && <img src={client.attributes.logoUri} alt="" />}
                    <span>
                        {client.name
                            ? msg("oauthGrantTitle", advancedMsgStr(client.name))
                            : msg("oauthGrantTitle", client.clientId)}
                    </span>
                </Stack>
            }
        >
            <Stack id="kc-oauth">
                <Heading level={2}>{msg("oauthGrantRequest")}</Heading>
                <ItemList
                    items={oauth.clientScopesRequested.map(clientScope => ({
                        key: clientScope.consentScreenText,
                        content: (
                            <>
                                {advancedMsg(clientScope.consentScreenText)}
                                {clientScope.dynamicScopeParameter && (
                                    <>
                                        : <Text strong>{clientScope.dynamicScopeParameter}</Text>
                                    </>
                                )}
                            </>
                        )
                    }))}
                />
                {/* As in Keycloak's login-oauth-grant.ftl. Keycloakify's page writes
                    `policyUri || (tosUri && ...)`, which prints the address of the privacy policy
                    as text and hides both links whenever the client has a privacy policy. */}
                {(client.attributes.policyUri || client.attributes.tosUri) && (
                    <Text as="p">
                        {client.name
                            ? msg("oauthGrantInformation", advancedMsgStr(client.name))
                            : msg("oauthGrantInformation", client.clientId)}
                        {client.attributes.tosUri && (
                            <>
                                {" "}
                                {msg("oauthGrantReview")}
                                <Link href={client.attributes.tosUri} external>
                                    {msg("oauthGrantTos")}
                                </Link>
                            </>
                        )}
                        {client.attributes.policyUri && (
                            <>
                                {" "}
                                {msg("oauthGrantReview")}
                                <Link href={client.attributes.policyUri} external>
                                    {msg("oauthGrantPolicy")}
                                </Link>
                            </>
                        )}
                    </Text>
                )}
                <form action={url.oauthAction} method="POST">
                    <input type="hidden" name="code" value={oauth.code} />
                    <Stack id="kc-form-buttons" gap="sm">
                        <Button name="accept" id="kc-login" type="submit" variant="primary" block>
                            {msg("doYes")}
                        </Button>
                        <Button name="cancel" id="kc-cancel" type="submit" variant="default" block>
                            {msg("doNo")}
                        </Button>
                    </Stack>
                </form>
            </Stack>
        </Template>
    );
}
