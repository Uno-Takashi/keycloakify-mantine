/**
 * Username alone (login-username.ftl), the first step of a flow that asks for the password or
 * another credential on a later page, with identity providers and, when the realm allows it, a passkey.
 */
import { useScript } from "keycloakify/login/pages/LoginUsername.useScript";
import { useState } from "react";
import { PasskeyLogin } from "../components/PasskeyLogin";
import { SocialProviders } from "../components/SocialProviders";
import { Button, Checkbox, Field, Link, Stack, Text, TextInput } from "../ui";
import type { PageProps } from "./PageProps";

export default function LoginUsername(props: PageProps<"login-username.ftl">) {
    const { kcContext, i18n, Template } = props;

    const {
        social,
        realm,
        url,
        usernameHidden,
        login,
        registrationDisabled,
        messagesPerField,
        enableWebAuthnConditionalUI,
        authenticators
    } = kcContext;

    const { msg } = i18n;

    const [isLoginButtonDisabled, setIsLoginButtonDisabled] = useState(false);

    const webAuthnButtonId = "authenticateWebAuthnButton";

    useScript({ webAuthnButtonId, kcContext, i18n });

    const hasError = messagesPerField.existsError("username");

    return (
        <Template
            kcContext={kcContext}
            i18n={i18n}
            displayMessage={!hasError}
            displayInfo={realm.password && realm.registrationAllowed && !registrationDisabled}
            infoNode={
                <Text id="kc-registration">
                    {msg("noAccount")} <Link href={url.registrationUrl}>{msg("doRegister")}</Link>
                </Text>
            }
            headerNode={msg("doLogIn")}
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
                                    // As in the original, this error is shown as text, not as HTML.
                                    error={hasError ? messagesPerField.getFirstError("username") : undefined}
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
                            {realm.rememberMe && !usernameHidden && (
                                <div id="kc-form-options">
                                    <Checkbox
                                        id="rememberMe"
                                        name="rememberMe"
                                        defaultChecked={!!login.rememberMe}
                                    >
                                        {msg("rememberMe")}
                                    </Checkbox>
                                </div>
                            )}
                            <div id="kc-form-buttons">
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
