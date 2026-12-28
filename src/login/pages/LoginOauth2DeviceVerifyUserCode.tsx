/**
 * Entry of the code a device shows (login-oauth2-device-verify-user-code.ftl), the first page
 * of the OAuth 2.0 device authorization grant.
 */
import { Button, Field, Stack, TextInput } from "../ui";
import type { PageProps } from "./PageProps";

export default function LoginOauth2DeviceVerifyUserCode(
    props: PageProps<"login-oauth2-device-verify-user-code.ftl">
) {
    const { kcContext, i18n, Template } = props;

    const { url } = kcContext;

    const { msg } = i18n;

    return (
        <Template kcContext={kcContext} i18n={i18n} headerNode={msg("oauth2DeviceVerificationTitle")}>
            <form
                id="kc-user-verify-device-user-code-form"
                action={url.oauth2DeviceVerificationAction}
                method="post"
            >
                <Stack>
                    <Field htmlFor="device-user-code" label={msg("verifyOAuth2DeviceUserCode")}>
                        <TextInput
                            id="device-user-code"
                            name="device_user_code"
                            autoComplete="off"
                            type="text"
                            autoFocus
                        />
                    </Field>
                    <div id="kc-form-buttons">
                        <Button type="submit" variant="primary" block>
                            {msg("doSubmit")}
                        </Button>
                    </div>
                </Stack>
            </form>
        </Template>
    );
}
