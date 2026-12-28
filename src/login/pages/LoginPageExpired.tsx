/**
 * "Page has expired" (login-page-expired.ftl), shown when a form of an outdated step is sent,
 * for example after the browser's back button; offers to restart or to continue the login.
 */
import { Link, Text } from "../ui";
import type { PageProps } from "./PageProps";

export default function LoginPageExpired(props: PageProps<"login-page-expired.ftl">) {
    const { kcContext, i18n, Template } = props;

    const { url } = kcContext;

    const { msg } = i18n;

    return (
        <Template kcContext={kcContext} i18n={i18n} headerNode={msg("pageExpiredTitle")}>
            <Text as="p" id="instruction1">
                {msg("pageExpiredMsg1")}{" "}
                <Link id="loginRestartLink" href={url.loginRestartFlowUrl}>
                    {msg("doClickHere")}
                </Link>
                .<br />
                {msg("pageExpiredMsg2")}{" "}
                <Link id="loginContinueLink" href={url.loginAction}>
                    {msg("doClickHere")}
                </Link>
                .
            </Text>
        </Template>
    );
}
