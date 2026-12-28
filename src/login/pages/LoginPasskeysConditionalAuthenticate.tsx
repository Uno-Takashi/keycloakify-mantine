/**
 * Signing in with a passkey (login-passkeys-conditional-authenticate.ftl): the browser offers
 * the passkeys in the username field when it can, and a button starts the sign-in otherwise.
 */
import { useScript } from "keycloakify/login/pages/LoginPasskeysConditionalAuthenticate.useScript";
import { Fragment } from "react";
import { Button, Field, Icon, Link, Stack, Text, TextInput } from "../ui";
import type { PageProps } from "./PageProps";

export default function LoginPasskeysConditionalAuthenticate(
    props: PageProps<"login-passkeys-conditional-authenticate.ftl">
) {
    const { kcContext, i18n, Template } = props;

    const {
        messagesPerField,
        login,
        url,
        usernameHidden,
        shouldDisplayAuthenticators,
        authenticators,
        registrationDisabled,
        realm
    } = kcContext;

    const { msg, advancedMsg } = i18n;

    const authButtonId = "authenticateWebAuthnButton";

    useScript({ authButtonId, kcContext, i18n });

    const hasAuthenticators = authenticators !== undefined && Object.keys(authenticators).length !== 0;

    return (
        <Template
            kcContext={kcContext}
            i18n={i18n}
            headerNode={msg("passkey-login-title")}
            infoNode={
                realm.registrationAllowed &&
                !registrationDisabled && (
                    <Text id="kc-registration">
                        {msg("noAccount")} <Link href={url.registrationUrl}>{msg("doRegister")}</Link>
                    </Text>
                )
            }
        >
            {/* A plain wrapper: inside a `Stack` the two forms, which show nothing, would
                still take a gap. */}
            <div id="kc-form">
                <form id="webauth" action={url.loginAction} method="post">
                    <input type="hidden" id="clientDataJSON" name="clientDataJSON" />
                    <input type="hidden" id="authenticatorData" name="authenticatorData" />
                    <input type="hidden" id="signature" name="signature" />
                    <input type="hidden" id="credentialId" name="credentialId" />
                    <input type="hidden" id="userHandle" name="userHandle" />
                    <input type="hidden" id="error" name="error" />
                </form>
                {hasAuthenticators && (
                    <form id="authn_select">
                        {authenticators.authenticators.map(authenticator => (
                            <input
                                key={authenticator.credentialId}
                                type="hidden"
                                name="authn_use_chk"
                                readOnly
                                value={authenticator.credentialId}
                            />
                        ))}
                    </form>
                )}
                <Stack id="kc-form-wrapper">
                    {hasAuthenticators && shouldDisplayAuthenticators && (
                        <>
                            {authenticators.authenticators.length > 1 && (
                                <Text as="p">{msg("passkey-available-authenticators")}</Text>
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
                                            {authenticator.transports !== undefined &&
                                                authenticator.transports.displayNameProperties !==
                                                    undefined &&
                                                authenticator.transports.displayNameProperties.length !==
                                                    0 && (
                                                    <Text
                                                        id={`kc-webauthn-authenticator-transport-${i}`}
                                                        tone="muted"
                                                        size="sm"
                                                    >
                                                        {authenticator.transports.displayNameProperties.map(
                                                            (nameProperty, index, all) => (
                                                                <Fragment key={nameProperty}>
                                                                    {advancedMsg(nameProperty)}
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
                                                    {msg("passkey-createdAt-label")}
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
                    {/* The form and the button start hidden; the script shows one of them
                        (`style.display = "block"`) once it knows whether the browser can
                        offer passkeys in the username field. */}
                    {realm.password && (
                        <form id="kc-form-login" action={url.loginAction} method="post" hidden>
                            {!usernameHidden && (
                                <Field
                                    htmlFor="username"
                                    label={msg("passkey-autofill-select")}
                                    error={
                                        messagesPerField.existsError("username")
                                            ? messagesPerField.get("username")
                                            : undefined
                                    }
                                    errorId="input-error-username"
                                >
                                    <TextInput
                                        id="username"
                                        name="username"
                                        defaultValue={login.username ?? ""}
                                        autoComplete="username webauthn"
                                        type="text"
                                        autoFocus
                                        invalid={messagesPerField.existsError("username")}
                                    />
                                </Field>
                            )}
                        </form>
                    )}
                    <div id="kc-form-passkey-button" hidden>
                        <Button id={authButtonId} type="button" autoFocus variant="primary" block>
                            {msg("passkey-doAuthenticate")}
                        </Button>
                    </div>
                </Stack>
            </div>
        </Template>
    );
}
