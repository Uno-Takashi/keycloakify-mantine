/**
 * Password alone (login-password.ftl), shown after a page that already asked for the username,
 * with signing in with a passkey when the realm allows it.
 */
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import { useScript } from "keycloakify/login/pages/LoginPassword.useScript";
import { useState } from "react";
import { Button, Field, Link, PasswordInput, Stack } from "../ui";
import { PasskeyLogin } from "../components/PasskeyLogin";
import type { PageProps } from "./PageProps";

export default function LoginPassword(props: PageProps<"login-password.ftl">) {
    const { kcContext, i18n, Template } = props;

    const { realm, url, messagesPerField, enableWebAuthnConditionalUI, authenticators } = kcContext;

    const { msg, msgStr } = i18n;

    const [isLoginButtonDisabled, setIsLoginButtonDisabled] = useState(false);

    const webAuthnButtonId = "authenticateWebAuthnButton";

    useScript({ webAuthnButtonId, kcContext, i18n });

    return (
        <Template
            kcContext={kcContext}
            i18n={i18n}
            headerNode={msg("doLogIn")}
            displayMessage={!messagesPerField.existsError("password")}
        >
            <Stack id="kc-form">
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
                        <Field
                            htmlFor="password"
                            label={msg("password")}
                            error={
                                messagesPerField.existsError("password") ? (
                                    <span
                                        dangerouslySetInnerHTML={{
                                            __html: kcSanitize(messagesPerField.get("password"))
                                        }}
                                    />
                                ) : undefined
                            }
                            errorId="input-error-password"
                        >
                            <PasswordInput
                                id="password"
                                name="password"
                                autoFocus
                                autoComplete="on"
                                invalid={messagesPerField.existsError("username", "password")}
                                showLabel={msgStr("showPassword")}
                                hideLabel={msgStr("hidePassword")}
                            />
                        </Field>
                        {realm.resetPasswordAllowed && (
                            <Stack id="kc-form-options" direction="row" justify="end">
                                <Link href={url.loginResetCredentialsUrl}>{msg("doForgotPassword")}</Link>
                            </Stack>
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
