/**
 * Choosing a new password (login-update-password.ftl), after a reset link, when the password
 * has expired or when an application asks for the change.
 */
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import { Button, Checkbox, Field, PasswordInput, Stack } from "../ui";
import type { PageProps } from "./PageProps";

export default function LoginUpdatePassword(props: PageProps<"login-update-password.ftl">) {
    const { kcContext, i18n, Template } = props;

    const { msg, msgStr } = i18n;

    const { url, messagesPerField, isAppInitiatedAction } = kcContext;

    const hasError = messagesPerField.existsError("password", "password-confirm");

    return (
        <Template
            kcContext={kcContext}
            i18n={i18n}
            displayMessage={!hasError}
            headerNode={msg("updatePasswordTitle")}
        >
            <form id="kc-passwd-update-form" action={url.loginAction} method="post">
                <Stack>
                    <Field
                        htmlFor="password-new"
                        label={msg("passwordNew")}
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
                            id="password-new"
                            name="password-new"
                            autoFocus
                            autoComplete="new-password"
                            invalid={hasError}
                            showLabel={msgStr("showPassword")}
                            hideLabel={msgStr("hidePassword")}
                        />
                    </Field>
                    <Field
                        htmlFor="password-confirm"
                        label={msg("passwordConfirm")}
                        error={
                            messagesPerField.existsError("password-confirm") ? (
                                <span
                                    dangerouslySetInnerHTML={{
                                        __html: kcSanitize(messagesPerField.get("password-confirm"))
                                    }}
                                />
                            ) : undefined
                        }
                        errorId="input-error-password-confirm"
                    >
                        <PasswordInput
                            id="password-confirm"
                            name="password-confirm"
                            autoComplete="new-password"
                            invalid={hasError}
                            showLabel={msgStr("showPassword")}
                            hideLabel={msgStr("hidePassword")}
                        />
                    </Field>
                    <div id="kc-form-options">
                        <Checkbox id="logout-sessions" name="logout-sessions" value="on">
                            {msg("logoutOtherSessions")}
                        </Checkbox>
                    </div>
                    <Stack id="kc-form-buttons" gap="sm">
                        <Button type="submit" variant="primary" block>
                            {msg("doSubmit")}
                        </Button>
                        {isAppInitiatedAction && (
                            <Button type="submit" name="cancel-aia" value="true" variant="default" block>
                                {msg("doCancel")}
                            </Button>
                        )}
                    </Stack>
                </Stack>
            </form>
        </Template>
    );
}
