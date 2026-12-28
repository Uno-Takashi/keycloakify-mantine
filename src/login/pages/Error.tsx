/** An error that ends the flow (error.ftl), for example an invalid or expired link. */
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import { Link, Stack, Text } from "../ui";
import type { PageProps } from "./PageProps";

// Not named `Error`: that would shadow the global `Error` in this file.
export default function ErrorPage(props: PageProps<"error.ftl">) {
    const { kcContext, i18n, Template } = props;

    const { message, client, skipLink } = kcContext;

    const { msg } = i18n;

    return (
        <Template kcContext={kcContext} i18n={i18n} displayMessage={false} headerNode={msg("errorTitle")}>
            <Stack id="kc-error-message">
                <Text as="p" className="instruction">
                    <span dangerouslySetInnerHTML={{ __html: kcSanitize(message.summary) }} />
                </Text>
                {!skipLink && !!client?.baseUrl && (
                    <Text as="p">
                        <Link id="backToApplication" href={client.baseUrl}>
                            {msg("backToApplication")}
                        </Link>
                    </Text>
                )}
            </Stack>
        </Template>
    );
}
