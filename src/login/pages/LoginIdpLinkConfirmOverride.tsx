/**
 * The account is already linked to another account of the identity provider
 * (login-idp-link-confirm-override.ftl): shown to confirm that the new one replaces the link.
 */
import { Button, Link, Stack, Text } from "../ui";
import type { PageProps } from "./PageProps";

export default function LoginIdpLinkConfirmOverride(props: PageProps<"login-idp-link-confirm-override.ftl">) {
    const { kcContext, i18n, Template } = props;

    const { url, idpDisplayName } = kcContext;

    const { msg } = i18n;

    return (
        <Template kcContext={kcContext} i18n={i18n} headerNode={msg("confirmOverrideIdpTitle")}>
            <form id="kc-register-form" action={url.loginAction} method="post">
                <Stack>
                    <Text as="p">
                        {msg("pageExpiredMsg1")}{" "}
                        <Link id="loginRestartLink" href={url.loginRestartFlowUrl}>
                            {msg("doClickHere")}
                        </Link>
                    </Text>
                    <Button
                        type="submit"
                        name="submitAction"
                        id="confirmOverride"
                        value="confirmOverride"
                        variant="primary"
                        block
                    >
                        {msg("confirmOverrideIdpContinue", idpDisplayName)}
                    </Button>
                </Stack>
            </form>
        </Template>
    );
}
