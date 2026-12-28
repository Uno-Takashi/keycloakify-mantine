/**
 * Username and password on one page (login.ftl), with identity providers and,
 * when the realm allows it, signing in with a passkey.
 */
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import { useScript } from "keycloakify/login/pages/Login.useScript";
import { useState } from "react";
import { PasskeyLogin } from "../components/PasskeyLogin";
import { SocialProviders } from "../components/SocialProviders";
import { Button, Checkbox, Field, Link, PasswordInput, Stack, Text, TextInput } from "../ui";
import type { PageProps } from "./PageProps";

export default function Login(props: PageProps<"login.ftl">) {
    const { kcContext, i18n, Template } = props;

    const {
        social,
        realm,
        url,
        usernameHidden,
        login,
        auth,
        registrationDisabled,
        messagesPerField,
        enableWebAuthnConditionalUI,
        authenticators
    } = kcContext;

    const { msg, msgStr } = i18n;

    const [isLoginButtonDisabled, setIsLoginButtonDisabled] = useState(false);

    const webAuthnButtonId = "authenticateWebAuthnButton";

    useScript({ webAuthnButtonId, kcContext, i18n });

    const hasError = messagesPerField.existsError("username", "password");

    const errorNode = hasError ? (
        <span
            dangerouslySetInnerHTML={{
                __html: kcSanitize(messagesPerField.getFirstError("username", "password"))
            }}
        />
    ) : undefined;

    return (
        <Template
            kcContext={kcContext}
            i18n={i18n}
            displayMessage={!hasError}
            headerNode={msg("loginAccountTitle")}
            displayInfo={realm.password && realm.registrationAllowed && !registrationDisabled}
            infoNode={
                <Text id="kc-registration">
                    {msg("noAccount")} <Link href={url.registrationUrl}>{msg("doRegister")}</Link>
                </Text>
            }
            socialProvidersNode={
                realm.password && <SocialProviders providers={social?.providers} i18n={i18n} />
            }
        >
            <Stack id="kc-form">
                {realm.password && (
                    <form
                        id="kc-form-login"
                        onSubmit={() => {
                            setIsLoginButtonDisabled(true);
                            return true;
                        }}
                        action={url.loginAction}
                        method="post"
                    >
                        <Stack>
                            {!usernameHidden && (
                                <Field
                                    htmlFor="username"
                                    label={
                                        !realm.loginWithEmailAllowed
                                            ? msg("username")
                                            : !realm.registrationEmailAsUsername
                                              ? msg("usernameOrEmail")
                                              : msg("email")
                                    }
                                    error={errorNode}
                                    errorId="input-error"
                                >
                                    <TextInput
                                        id="username"
                                        name="username"
                                        defaultValue={login.username ?? ""}
                                        type="text"
                                        autoFocus
                                        autoComplete={
                                            enableWebAuthnConditionalUI ? "username webauthn" : "username"
                                        }
                                        invalid={hasError}
                                    />
                                </Field>
                            )}
                            <Field
                                htmlFor="password"
                                label={msg("password")}
                                error={usernameHidden ? errorNode : undefined}
                                errorId="input-error"
                            >
                                <PasswordInput
                                    id="password"
                                    name="password"
                                    autoComplete="current-password"
                                    autoFocus={usernameHidden}
                                    invalid={hasError}
                                    showLabel={msgStr("showPassword")}
                                    hideLabel={msgStr("hidePassword")}
                                />
                            </Field>
                            {((realm.rememberMe && !usernameHidden) || realm.resetPasswordAllowed) && (
                                <Stack
                                    id="kc-form-options"
                                    direction="row"
                                    gap="sm"
                                    align="center"
                                    justify="between"
                                    wrap
                                >
                                    {realm.rememberMe && !usernameHidden ? (
                                        <Checkbox
                                            id="rememberMe"
                                            name="rememberMe"
                                            defaultChecked={!!login.rememberMe}
                                        >
                                            {msg("rememberMe")}
                                        </Checkbox>
                                    ) : (
                                        <span />
                                    )}
                                    {realm.resetPasswordAllowed && (
                                        <Link href={url.loginResetCredentialsUrl}>
                                            {msg("doForgotPassword")}
                                        </Link>
                                    )}
                                </Stack>
                            )}
                            <div id="kc-form-buttons">
                                <input
                                    type="hidden"
                                    id="id-hidden-input"
                                    name="credentialId"
                                    value={auth.selectedCredential}
                                />
                                <Button
                                    id="kc-login"
                                    name="login"
                                    type="submit"
                                    variant="primary"
                                    block
                                    disabled={isLoginButtonDisabled}
                                >
                                    {msg("doLogIn")}
                                </Button>
                            </div>
                        </Stack>
                    </form>
                )}
                {enableWebAuthnConditionalUI && (
                    <PasskeyLogin
                        buttonId={webAuthnButtonId}
                        loginAction={url.loginAction}
                        authenticators={authenticators}
                        i18n={i18n}
                    />
                )}
            </Stack>
        </Template>
    );
}
