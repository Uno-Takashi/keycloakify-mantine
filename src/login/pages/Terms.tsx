/** The terms and conditions the user must accept (terms.ftl), a required action. */
import { Button, Stack, Text } from "../ui";
import type { PageProps } from "./PageProps";

export default function Terms(props: PageProps<"terms.ftl">) {
    const { kcContext, i18n, Template } = props;

    const { url } = kcContext;

    const { msg } = i18n;

    return (
        <Template kcContext={kcContext} i18n={i18n} displayMessage={false} headerNode={msg("termsTitle")}>
            <Stack>
                <Text as="div" id="kc-terms-text">
                    {msg("termsText")}
                </Text>
                <form action={url.loginAction} method="POST">
                    <Stack gap="sm">
                        <Button name="accept" id="kc-accept" type="submit" variant="primary" block>
                            {msg("doAccept")}
                        </Button>
                        <Button name="cancel" id="kc-decline" type="submit" variant="default" block>
                            {msg("doDecline")}
                        </Button>
                    </Stack>
                </form>
            </Stack>
        </Template>
    );
}
