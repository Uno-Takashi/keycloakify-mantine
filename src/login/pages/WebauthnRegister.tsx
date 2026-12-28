/**
 * Registering a security key or passkey (webauthn-register.ftl), when the account must,
 * or asks to, add one.
 */
import { useScript } from "keycloakify/login/pages/WebauthnRegister.useScript";
import { Button, Checkbox, Icon, Stack } from "../ui";
import type { PageProps } from "./PageProps";

export default function WebauthnRegister(props: PageProps<"webauthn-register.ftl">) {
    const { kcContext, i18n, Template } = props;

    const { url, isSetRetry, isAppInitiatedAction } = kcContext;

    const { msg } = i18n;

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
            headerNode={
                <>
                    <Icon name="key" /> {msg("webauthn-registration-title")}
                </>
            }
        >
            <Stack>
                <form id="register" action={url.loginAction} method="post">
                    <input type="hidden" id="clientDataJSON" name="clientDataJSON" />
                    <input type="hidden" id="attestationObject" name="attestationObject" />
                    <input type="hidden" id="publicKeyCredentialId" name="publicKeyCredentialId" />
                    <input type="hidden" id="authenticatorLabel" name="authenticatorLabel" />
                    <input type="hidden" id="transports" name="transports" />
                    <input type="hidden" id="authenticatorAttachment" name="authenticatorAttachment" />
                    <input type="hidden" id="error" name="error" />
                    <div id="kc-form-options">
                        <Checkbox id="logout-sessions" name="logout-sessions" value="on">
                            {msg("logoutOtherSessions")}
                        </Checkbox>
                    </div>
                </form>
                <Stack gap="sm">
                    {/* Outside the form, as in the original: the script fills the form in
                        and submits it once the browser has created the credential. */}
                    <Button type="submit" variant="primary" block id={authButtonId}>
                        {msg("doRegisterSecurityKey")}
                    </Button>
                    {!isSetRetry && isAppInitiatedAction && (
                        <form action={url.loginAction} id="kc-webauthn-settings-form" method="post">
                            <Button
                                type="submit"
                                variant="default"
                                block
                                id="cancelWebAuthnAIA"
                                name="cancel-aia"
                                value="true"
                            >
                                {msg("doCancel")}
                            </Button>
                        </form>
                    )}
                </Stack>
            </Stack>
        </Template>
    );
}
