/**
 * "Link your account with an identity provider?" (link-idp-action.ftl): shown when an application
 * asks Keycloak to link the signed-in account to an identity provider.
 */
import { Button, Stack, Text } from "../ui";
import type { PageProps } from "./PageProps";

export default function LinkIdpAction(props: PageProps<"link-idp-action.ftl">) {
    const { kcContext, i18n, Template } = props;

    const { idpDisplayName, url } = kcContext;

    const { msg } = i18n;

    return (
        <Template
            kcContext={kcContext}
            i18n={i18n}
            headerNode={msg("linkIdpActionTitle", idpDisplayName)}
            displayMessage={false}
        >
            <Stack>
                <Text as="p" id="kc-link-text">
                    {msg("linkIdpActionMessage", idpDisplayName)}
                </Text>
                <form action={url.loginAction} method="post">
                    <Stack id="kc-form-buttons" gap="sm">
                        <Button name="continue" id="kc-continue" type="submit" variant="primary" block>
                            {msg("doContinue")}
                        </Button>
                        <Button name="cancel-aia" id="kc-cancel" type="submit" variant="default" block>
                            {msg("doCancel")}
                        </Button>
                    </Stack>
                </form>
            </Stack>
        </Template>
    );
}
