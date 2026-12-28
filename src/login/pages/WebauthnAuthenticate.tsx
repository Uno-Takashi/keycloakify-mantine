/**
 * Signing in with a security key or passkey (webauthn-authenticate.ftl), as the only step
 * or as second factor.
 */
import { useScript } from "keycloakify/login/pages/WebauthnAuthenticate.useScript";
import { Fragment } from "react";
import { Button, Icon, Link, Stack, Text } from "../ui";
import type { PageProps } from "./PageProps";

export default function WebauthnAuthenticate(props: PageProps<"webauthn-authenticate.ftl">) {
    const { kcContext, i18n, Template } = props;

    const { url, realm, registrationDisabled, authenticators, shouldDisplayAuthenticators } = kcContext;

    const { msg, advancedMsg } = i18n;

    const authButtonId = "authenticateWebAuthnButton";

    useScript({
        authButtonId,
        kcContext,
        i18n
    });

    return (
        <Template
            kcContext={kcContext}
            i18n={i18n}
            displayInfo={realm.registrationAllowed && !registrationDisabled}
            infoNode={
                <Text id="kc-registration">
                    {msg("noAccount")}{" "}
                    {/* The type allows a page without this URL: the text is then not a link,
                        as an `<a>` without `href` in the original. */}
                    {url.registrationUrl === undefined ? (
                        msg("doRegister")
                    ) : (
                        <Link href={url.registrationUrl}>{msg("doRegister")}</Link>
                    )}
                </Text>
            }
            headerNode={msg("webauthn-login-title")}
        >
            {/* A plain wrapper: inside a `Stack` the two forms, which show nothing, would
                still take a gap. */}
            <div id="kc-form-webauthn">
                <form id="webauth" action={url.loginAction} method="post">
                    <input type="hidden" id="clientDataJSON" name="clientDataJSON" />
                    <input type="hidden" id="authenticatorData" name="authenticatorData" />
                    <input type="hidden" id="signature" name="signature" />
                    <input type="hidden" id="credentialId" name="credentialId" />
                    <input type="hidden" id="userHandle" name="userHandle" />
                    <input type="hidden" id="error" name="error" />
                </form>
                {authenticators && (
                    <form id="authn_select">
                        {authenticators.authenticators.map(authenticator => (
                            <input
                                key={authenticator.credentialId}
                                type="hidden"
                                name="authn_use_chk"
                                value={authenticator.credentialId}
                            />
                        ))}
                    </form>
                )}
                <Stack>
                    {authenticators && shouldDisplayAuthenticators && (
                        <>
                            {authenticators.authenticators.length > 1 && (
                                <Text as="p">{msg("webauthn-available-authenticators")}</Text>
                            )}
                            <Stack gap="sm">
                                {authenticators.authenticators.map((authenticator, i) => (
                                    <Stack
                                        key={authenticator.credentialId}
                                        id={`kc-webauthn-authenticator-item-${i}`}
                                        direction="row"
                                        gap="sm"
                                        align="center"
                                    >
                                        <Icon name="key" size={24} />
                                        <Stack gap="none">
                                            <Text id={`kc-webauthn-authenticator-label-${i}`} strong>
                                                {advancedMsg(authenticator.label)}
                                            </Text>
                                            {authenticator.transports.displayNameProperties !== undefined &&
                                                authenticator.transports.displayNameProperties.length !==
                                                    0 && (
                                                    <Text
                                                        id={`kc-webauthn-authenticator-transport-${i}`}
                                                        tone="muted"
                                                        size="sm"
                                                    >
                                                        {authenticator.transports.displayNameProperties.map(
                                                            (displayNameProperty, index, all) => (
                                                                <Fragment key={displayNameProperty}>
                                                                    {advancedMsg(displayNameProperty)}
                                                                    {index !== all.length - 1 && (
                                                                        <span>, </span>
                                                                    )}
                                                                </Fragment>
                                                            )
                                                        )}
                                                    </Text>
                                                )}
                                            <Text tone="muted" size="sm">
                                                <span id={`kc-webauthn-authenticator-createdlabel-${i}`}>
                                                    {msg("webauthn-createdAt-label")}
                                                </span>{" "}
                                                <span id={`kc-webauthn-authenticator-created-${i}`}>
                                                    {authenticator.createdAt}
                                                </span>
                                            </Text>
                                        </Stack>
                                    </Stack>
                                ))}
                            </Stack>
                        </>
                    )}
                    <div id="kc-form-buttons">
                        <Button id={authButtonId} type="button" autoFocus variant="primary" block>
                            {msg("webauthn-doAuthenticate")}
                        </Button>
                    </div>
                </Stack>
            </div>
        </Template>
    );
}
