/**
 * An account with the same e-mail already exists (login-idp-link-confirm.ftl): shown after signing in
 * with an identity provider, to review the profile or to link the provider to the existing account.
 */
import { Button, Stack } from "../ui";
import type { PageProps } from "./PageProps";

export default function LoginIdpLinkConfirm(props: PageProps<"login-idp-link-confirm.ftl">) {
    const { kcContext, i18n, Template } = props;

    const { url, idpAlias } = kcContext;

    const { msg } = i18n;

    return (
        <Template kcContext={kcContext} i18n={i18n} headerNode={msg("confirmLinkIdpTitle")}>
            <form id="kc-register-form" action={url.loginAction} method="post">
                {/* Two answers of the same weight: neither is the main action. */}
                <Stack gap="sm">
                    <Button
                        type="submit"
                        name="submitAction"
                        id="updateProfile"
                        value="updateProfile"
                        variant="default"
                        block
                    >
                        {msg("confirmLinkIdpReviewProfile")}
                    </Button>
                    <Button
                        type="submit"
                        name="submitAction"
                        id="linkAccount"
                        value="linkAccount"
                        variant="default"
                        block
                    >
                        {msg("confirmLinkIdpContinue", idpAlias)}
                    </Button>
                </Stack>
            </form>
        </Template>
    );
}
