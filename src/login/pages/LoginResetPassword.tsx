/** "Forgot your password?" (login-reset-password.ftl): asks for the username to send a reset link to. */
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import { Button, Field, Link, Stack, Text, TextInput } from "../ui";
import type { PageProps } from "./PageProps";

export default function LoginResetPassword(props: PageProps<"login-reset-password.ftl">) {
    const { kcContext, i18n, Template } = props;

    const { url, realm, auth, messagesPerField } = kcContext;

    const { msg } = i18n;

    const hasError = messagesPerField.existsError("username");

    return (
        <Template
            kcContext={kcContext}
            i18n={i18n}
            displayInfo
            displayMessage={!hasError}
            infoNode={
                <Text as="p">
                    {realm.duplicateEmailsAllowed ? msg("emailInstructionUsername") : msg("emailInstruction")}
                </Text>
            }
            headerNode={msg("emailForgotTitle")}
        >
            <form id="kc-reset-password-form" action={url.loginAction} method="post">
                <Stack>
                    <Field
                        htmlFor="username"
                        label={
                            !realm.loginWithEmailAllowed
                                ? msg("username")
                                : !realm.registrationEmailAsUsername
                                  ? msg("usernameOrEmail")
                                  : msg("email")
                        }
                        error={
                            hasError ? (
                                <span
                                    dangerouslySetInnerHTML={{
                                        __html: kcSanitize(messagesPerField.get("username"))
                                    }}
                                />
                            ) : undefined
                        }
                        errorId="input-error-username"
                    >
                        <TextInput
                            type="text"
                            id="username"
                            name="username"
                            autoFocus
                            defaultValue={auth.attemptedUsername ?? ""}
                            invalid={hasError}
                        />
                    </Field>
                    <div id="kc-form-buttons">
                        <Button type="submit" variant="primary" block>
                            {msg("doSubmit")}
                        </Button>
                    </div>
                    <Stack id="kc-form-options" align="center">
                        <Link href={url.loginUrl}>{msg("backToLogin")}</Link>
                    </Stack>
                </Stack>
            </form>
        </Template>
    );
}
