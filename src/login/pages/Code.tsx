/**
 * The authorization code to copy into an application (code.ftl), or the error that
 * prevented it, for clients that cannot receive a redirect.
 */
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import { Stack, Text, TextInput } from "../ui";
import type { PageProps } from "./PageProps";

export default function Code(props: PageProps<"code.ftl">) {
    const { kcContext, i18n, Template } = props;

    const { code } = kcContext;

    const { msg, msgStr } = i18n;

    return (
        <Template
            kcContext={kcContext}
            i18n={i18n}
            headerNode={code.success ? msg("codeSuccessTitle") : msg("codeErrorTitle", code.error)}
        >
            <Stack id="kc-code">
                {code.success ? (
                    <>
                        <Text as="p">{msg("copyCodeInstruction")}</Text>
                        <TextInput
                            id="code"
                            defaultValue={code.code}
                            readOnly
                            aria-label={msgStr("copyCodeInstruction")}
                        />
                    </>
                ) : (
                    code.error && (
                        <Text as="p" id="error">
                            <span dangerouslySetInnerHTML={{ __html: kcSanitize(code.error) }} />
                        </Text>
                    )
                )}
            </Stack>
        </Template>
    );
}
