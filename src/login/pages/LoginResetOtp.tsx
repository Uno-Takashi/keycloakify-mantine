/**
 * Choice of the authenticator app to remove (login-reset-otp.ftl), shown while resetting
 * credentials when the account has more than one.
 */
import { useState } from "react";
import { Button, Radio, Stack, Text } from "../ui";
import type { PageProps } from "./PageProps";

export default function LoginResetOtp(props: PageProps<"login-reset-otp.ftl">) {
    const { kcContext, i18n, Template } = props;

    const { url, messagesPerField, configuredOtpCredentials } = kcContext;

    const { msg } = i18n;

    // Held here, not left to the inputs (`defaultChecked`): a component library that keeps the
    // state of each radio button itself would not clear the one that was chosen before.
    const [selectedCredentialId, setSelectedCredentialId] = useState(
        configuredOtpCredentials.selectedCredentialId
    );

    return (
        <Template
            kcContext={kcContext}
            i18n={i18n}
            displayMessage={!messagesPerField.existsError("totp")}
            headerNode={msg("doLogIn")}
        >
            <form id="kc-otp-reset-form" action={url.loginAction} method="post">
                <Stack>
                    <Text as="p" id="kc-otp-reset-form-description">
                        {msg("otp-reset-description")}
                    </Text>
                    <Stack gap="sm">
                        {configuredOtpCredentials.userOtpCredentials.map((otpCredential, index) => (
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
                    <div id="kc-form-buttons">
                        <Button id="kc-otp-reset-form-submit" type="submit" variant="primary" block>
                            {msg("doSubmit")}
                        </Button>
                    </div>
                </Stack>
            </form>
        </Template>
    );
}
