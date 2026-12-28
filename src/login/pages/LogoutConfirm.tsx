/**
 * Confirmation before signing out (logout-confirm.ftl), shown when the logout request
 * does not prove that it comes from the user's own application.
 */
import { Button, Link, Stack, Text } from "../ui";
import type { PageProps } from "./PageProps";

export default function LogoutConfirm(props: PageProps<"logout-confirm.ftl">) {
    const { kcContext, i18n, Template } = props;

    const { url, client, logoutConfirm } = kcContext;

    const { msg } = i18n;

    return (
        <Template kcContext={kcContext} i18n={i18n} headerNode={msg("logoutConfirmTitle")}>
            <Stack id="kc-logout-confirm">
                <Text as="p" className="instruction">
                    {msg("logoutConfirmHeader")}
                </Text>
                <form action={url.logoutConfirmAction} method="POST">
                    <input type="hidden" name="session_code" value={logoutConfirm.code} />
                    <div id="kc-form-buttons">
                        <Button name="confirmLogout" id="kc-logout" type="submit" variant="primary" block>
                            {msg("doLogout")}
                        </Button>
                    </div>
                </form>
                {!logoutConfirm.skipLink && !!client?.baseUrl && (
                    <Text as="p" id="kc-info-message">
                        <Link href={client.baseUrl}>{msg("backToApplication")}</Link>
                    </Text>
                )}
            </Stack>
        </Template>
    );
}
