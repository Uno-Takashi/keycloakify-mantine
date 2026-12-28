/**
 * One of the account's recovery codes (login-recovery-authn-code-input.ftl), asked as second
 * factor when the user chooses to sign in with a recovery code.
 */
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import { Button, Field, Stack, TextInput } from "../ui";
import type { PageProps } from "./PageProps";

export default function LoginRecoveryAuthnCodeInput(props: PageProps<"login-recovery-authn-code-input.ftl">) {
    const { kcContext, i18n, Template } = props;

    const { url, messagesPerField, recoveryAuthnCodesInputBean } = kcContext;

    const { msg } = i18n;

    return (
        <Template
            kcContext={kcContext}
            i18n={i18n}
            headerNode={msg("auth-recovery-code-header")}
            displayMessage={!messagesPerField.existsError("recoveryCodeInput")}
        >
            <form id="kc-recovery-code-login-form" action={url.loginAction} method="post">
                <Stack>
                    <Field
                        htmlFor="recoveryCodeInput"
                        label={msg("auth-recovery-code-prompt", `${recoveryAuthnCodesInputBean.codeNumber}`)}
                        error={
                            messagesPerField.existsError("recoveryCodeInput") ? (
                                <span
                                    dangerouslySetInnerHTML={{
                                        __html: kcSanitize(messagesPerField.get("recoveryCodeInput"))
                                    }}
                                />
                            ) : undefined
                        }
                        errorId="input-error"
                    >
                        <TextInput
                            id="recoveryCodeInput"
                            name="recoveryCodeInput"
                            autoComplete="off"
                            type="text"
                            autoFocus
                            invalid={messagesPerField.existsError("recoveryCodeInput")}
                        />
                    </Field>
                    {/* A plain wrapper: the options are empty on this page, as in the original,
                        and would still take a gap of the `Stack`. */}
                    <div>
                        <div id="kc-form-options" />
                        <div id="kc-form-buttons">
                            <Button id="kc-login" name="login" type="submit" variant="primary" block>
                                {msg("doLogIn")}
                            </Button>
                        </div>
                    </div>
                </Stack>
            </form>
        </Template>
    );
}
