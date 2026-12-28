/**
 * "Verify your email address" (login-verify-email.ftl), shown after Keycloak sent the
 * verification email, with a link to send it again.
 */
import { Link, Text } from "../ui";
import type { PageProps } from "./PageProps";

export default function LoginVerifyEmail(props: PageProps<"login-verify-email.ftl">) {
    const { kcContext, i18n, Template } = props;

    const { msg } = i18n;

    const { url, user } = kcContext;

    return (
        <Template
            kcContext={kcContext}
            i18n={i18n}
            displayInfo
            headerNode={msg("emailVerifyTitle")}
            infoNode={
                <Text as="p">
                    {msg("emailVerifyInstruction2")}
                    <br />
                    <Link href={url.loginAction}>{msg("doClickHere")}</Link>
                    &nbsp;
                    {msg("emailVerifyInstruction3")}
                </Text>
            }
        >
            <Text as="p">{msg("emailVerifyInstruction1", user?.email ?? "")}</Text>
        </Template>
    );
}
