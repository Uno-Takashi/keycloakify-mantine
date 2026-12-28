/**
 * "Delete your account?" (delete-account-confirm.ftl): shown when the person asks to delete their
 * own account, from the account console or as an action an application started.
 */
import { Alert, Button, ItemList, Stack, Text } from "../ui";
import type { PageProps } from "./PageProps";

export default function DeleteAccountConfirm(props: PageProps<"delete-account-confirm.ftl">) {
    const { kcContext, i18n, Template } = props;

    const { url, triggered_from_aia } = kcContext;

    const { msg, msgStr } = i18n;

    return (
        <Template kcContext={kcContext} i18n={i18n} headerNode={msg("deleteAccountConfirm")}>
            <form action={url.loginAction} method="post">
                <Stack>
                    <Alert tone="warning">{msg("irreversibleAction")}</Alert>
                    <Stack gap="xs">
                        <Text as="p">{msg("deletingImplies")}</Text>
                        <ItemList
                            items={[
                                {
                                    key: "loggingOutImmediately",
                                    content: <Text tone="muted">{msg("loggingOutImmediately")}</Text>
                                },
                                {
                                    key: "errasingData",
                                    content: <Text tone="muted">{msg("errasingData")}</Text>
                                }
                            ]}
                        />
                    </Stack>
                    <Text as="p">{msg("finalDeletionConfirmation")}</Text>
                    <Stack id="kc-form-buttons" gap="sm">
                        <Button type="submit" variant="danger" block>
                            {msg("doConfirmDelete")}
                        </Button>
                        {triggered_from_aia && (
                            <Button type="submit" name="cancel-aia" value="true" variant="default" block>
                                {msgStr("doCancel")}
                            </Button>
                        )}
                    </Stack>
                </Stack>
            </form>
        </Template>
    );
}
