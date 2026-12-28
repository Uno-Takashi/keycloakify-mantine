/**
 * A message for the user (info.ftl), shown after an action such as a verified e-mail address
 * or before the required actions of a link sent by an administrator.
 */
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import { Link, Stack, Text } from "../ui";
import type { PageProps } from "./PageProps";

export default function Info(props: PageProps<"info.ftl">) {
    const { kcContext, i18n, Template } = props;

    const { messageHeader, message, requiredActions, skipLink, pageRedirectUri, actionUri, client } =
        kcContext;

    const { advancedMsgStr, msg } = i18n;

    return (
        <Template
            kcContext={kcContext}
            i18n={i18n}
            displayMessage={false}
            headerNode={
                <span
                    dangerouslySetInnerHTML={{
                        __html: kcSanitize(messageHeader ? advancedMsgStr(messageHeader) : message.summary)
                    }}
                />
            }
        >
            <Stack id="kc-info-message">
                <Text as="p" className="instruction">
                    <span
                        dangerouslySetInnerHTML={{
                            __html: kcSanitize(
                                (() => {
                                    let html = message.summary?.trim();

                                    if (requiredActions) {
                                        html += " <b>";

                                        html += requiredActions
                                            .map(requiredAction =>
                                                advancedMsgStr(`requiredAction.${requiredAction}`)
                                            )
                                            .join(", ");

                                        html += "</b>";
                                    }

                                    return html;
                                })()
                            )
                        }}
                    />
                </Text>
                {(() => {
                    if (skipLink) {
                        return null;
                    }

                    if (pageRedirectUri) {
                        return (
                            <Text as="p">
                                <Link href={pageRedirectUri}>{msg("backToApplication")}</Link>
                            </Text>
                        );
                    }

                    if (actionUri) {
                        return (
                            <Text as="p">
                                <Link href={actionUri}>{msg("proceedWithAction")}</Link>
                            </Text>
                        );
                    }

                    if (client?.baseUrl) {
                        return (
                            <Text as="p">
                                <Link href={client.baseUrl}>{msg("backToApplication")}</Link>
                            </Text>
                        );
                    }

                    return null;
                })()}
            </Stack>
        </Template>
    );
}
