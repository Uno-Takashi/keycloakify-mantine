/**
 * One-time code of an authenticator app (login-otp.ftl), asked after the password
 * when the account has two-factor authentication.
 */
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import { useState } from "react";
import { Button, Field, Radio, Stack, TextInput } from "../ui";
import type { PageProps } from "./PageProps";

export default function LoginOtp(props: PageProps<"login-otp.ftl">) {
    const { kcContext, i18n, Template } = props;

    const { otpLogin, url, messagesPerField } = kcContext;

    const { msg } = i18n;

    const [isSubmitting, setIsSubmitting] = useState(false);

    // Held here, not left to the inputs (`defaultChecked`): a component library that keeps the
    // state of each radio button itself would not clear the one that was chosen before.
    const [selectedCredentialId, setSelectedCredentialId] = useState(otpLogin.selectedCredentialId);

    return (
        <Template
            kcContext={kcContext}
            i18n={i18n}
            displayMessage={!messagesPerField.existsError("totp")}
            headerNode={msg("doLogIn")}
        >
            <form
                id="kc-otp-login-form"
                action={url.loginAction}
                onSubmit={() => {
                    setIsSubmitting(true);
                    return true;
                }}
                method="post"
            >
                <Stack>
                    {otpLogin.userOtpCredentials.length > 1 && (
                        <Stack gap="sm">
                            {otpLogin.userOtpCredentials.map((otpCredential, index) => (
                                <Radio
                                    key={otpCredential.id}
                                    id={`kc-otp-credential-${index}`}
                                    name="selectedCredentialId"
                                    value={otpCredential.id}
                                    checked={otpCredential.id === selectedCredentialId}
                                    onChange={() => setSelectedCredentialId(otpCredential.id)}
                                >
                                    {otpCredential.userLabel}
                                </Radio>
                            ))}
                        </Stack>
                    )}
                    <Field
                        htmlFor="otp"
                        label={msg("loginOtpOneTime")}
                        error={
                            messagesPerField.existsError("totp") ? (
                                <span
                                    dangerouslySetInnerHTML={{
                                        __html: kcSanitize(messagesPerField.get("totp"))
                                    }}
                                />
                            ) : undefined
                        }
                        errorId="input-error-otp-code"
                    >
                        <TextInput
                            id="otp"
                            name="otp"
                            autoComplete="off"
                            type="text"
                            inputMode="numeric"
                            autoFocus
                            invalid={messagesPerField.existsError("totp")}
                        />
                    </Field>
                    {/* A plain wrapper: the options are empty on this page, as in the original,
                        and would still take a gap of the `Stack`. */}
                    <div>
                        <div id="kc-form-options" />
                        <div id="kc-form-buttons">
                            <Button
                                id="kc-login"
                                name="login"
                                type="submit"
                                variant="primary"
                                block
                                disabled={isSubmitting}
                            >
                                {msg("doLogIn")}
                            </Button>
                        </div>
                    </div>
                </Stack>
            </form>
        </Template>
    );
}
