/**
 * "We sent you an e-mail to link the accounts" (login-idp-link-email.ftl): shown while Keycloak waits
 * for the person to confirm, by e-mail, that the identity provider may be linked to their account.
 */
import { Link, Stack, Text } from "../ui";
import type { PageProps } from "./PageProps";

export default function LoginIdpLinkEmail(props: PageProps<"login-idp-link-email.ftl">) {
    const { kcContext, i18n, Template } = props;

    const { url, realm, brokerContext, idpAlias } = kcContext;

    const { msg } = i18n;

    return (
        <Template kcContext={kcContext} i18n={i18n} headerNode={msg("emailLinkIdpTitle", idpAlias)}>
            <Stack>
                <Text as="p" id="instruction1">
                    {msg("emailLinkIdp1", idpAlias, brokerContext.username, realm.displayName)}
                </Text>
                <Text as="p" id="instruction2">
                    {msg("emailLinkIdp2")} <Link href={url.loginAction}>{msg("doClickHere")}</Link>{" "}
                    {msg("emailLinkIdp3")}
                </Text>
                <Text as="p" id="instruction3">
                    {msg("emailLinkIdp4")} <Link href={url.loginAction}>{msg("doClickHere")}</Link>{" "}
                    {msg("emailLinkIdp5")}
                </Text>
            </Stack>
        </Template>
    );
}
