/**
 * "Delete this credential?" (delete-credential.ftl): shown when the person removes one of their
 * credentials (a one-time code device, a passkey, ...) from the account console.
 */
import { Button, Stack, Text } from "../ui";
import type { PageProps } from "./PageProps";

export default function DeleteCredential(props: PageProps<"delete-credential.ftl">) {
    const { kcContext, i18n, Template } = props;

    const { msg } = i18n;

    const { url, credentialLabel } = kcContext;

    return (
        <Template
            kcContext={kcContext}
            i18n={i18n}
            displayMessage={false}
            headerNode={msg("deleteCredentialTitle", credentialLabel)}
        >
            <Stack>
                <Text as="p" id="kc-delete-text">
                    {msg("deleteCredentialMessage", credentialLabel)}
                </Text>
                <form action={url.loginAction} method="POST">
                    <Stack gap="sm">
                        <Button name="accept" id="kc-accept" type="submit" variant="danger" block>
                            {msg("doConfirmDelete")}
                        </Button>
                        <Button name="cancel-aia" id="kc-decline" type="submit" variant="default" block>
                            {msg("doCancel")}
                        </Button>
                    </Stack>
                </form>
            </Stack>
        </Template>
    );
}
