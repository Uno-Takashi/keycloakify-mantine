/**
 * A security key or passkey could not be used (webauthn-error.ftl): the browser refused,
 * the user cancelled or the time ran out. Offers to try again.
 */
import { Button, Stack } from "../ui";
import type { PageProps } from "./PageProps";

export default function WebauthnError(props: PageProps<"webauthn-error.ftl">) {
    const { kcContext, i18n, Template } = props;

    const { url, isAppInitiatedAction, execution } = kcContext;

    const { msg, msgStr } = i18n;

    return (
        <Template kcContext={kcContext} i18n={i18n} displayMessage headerNode={msg("webauthn-error-title")}>
            {/* A plain wrapper: inside a `Stack` the first form, which shows nothing, would
                still take a gap. */}
            <div>
                <form id="kc-error-credential-form" action={url.loginAction} method="post">
                    <input type="hidden" id="executionValue" name="authenticationExecution" />
                    <input type="hidden" id="isSetRetry" name="isSetRetry" />
                </form>
                <Stack gap="sm">
                    <Button
                        type="button"
                        variant="primary"
                        block
                        name="try-again"
                        id="kc-try-again"
                        onClick={() => {
                            const form = document.querySelector<HTMLFormElement>("#kc-error-credential-form");
                            const retryInput = document.querySelector<HTMLInputElement>("#isSetRetry");
                            const executionInput =
                                document.querySelector<HTMLInputElement>("#executionValue");

                            if (form === null || retryInput === null || executionInput === null) {
                                return;
                            }

                            retryInput.value = "retry";
                            executionInput.value = execution;
                            form.requestSubmit();
                        }}
                    >
                        {msg("doTryAgain")}
                    </Button>
                    {isAppInitiatedAction && (
                        <form action={url.loginAction} id="kc-webauthn-settings-form" method="post">
                            <Button
                                type="submit"
                                variant="default"
                                block
                                id="cancelWebAuthnAIA"
                                name="cancel-aia"
                                value="true"
                            >
                                {msgStr("doCancel")}
                            </Button>
                        </form>
                    )}
                </Stack>
            </div>
        </Template>
    );
}
