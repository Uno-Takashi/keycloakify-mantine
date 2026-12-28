/**
 * The new recovery codes of the account (login-recovery-authn-code-config.ftl), shown once
 * so that they can be printed, downloaded or copied before they are saved.
 */
import { useScript } from "keycloakify/login/pages/LoginRecoveryAuthnCodeConfig.useScript";
import { useState } from "react";
import { Alert, Button, Checkbox, ItemList, Stack } from "../ui";
import type { PageProps } from "./PageProps";

export default function LoginRecoveryAuthnCodeConfig(
    props: PageProps<"login-recovery-authn-code-config.ftl">
) {
    const { kcContext, i18n, Template } = props;

    const { recoveryAuthnCodesConfigBean, isAppInitiatedAction } = kcContext;

    const { msg, msgStr } = i18n;

    // The codes can only be saved once the user says they have kept them.
    const [areCodesKept, setAreCodesKept] = useState(false);

    const olRecoveryCodesListId = "kc-recovery-codes-list";

    useScript({ olRecoveryCodesListId, i18n });

    return (
        <Template kcContext={kcContext} i18n={i18n} headerNode={msg("recovery-code-config-header")}>
            <Stack>
                <Alert tone="warning" title={msg("recovery-code-config-warning-title")}>
                    {msg("recovery-code-config-warning-message")}
                </Alert>
                {/* The script reads the text of every `li` to copy and download the codes,
                    and the HTML of the list to print them. */}
                <ItemList
                    ordered
                    plain
                    id={olRecoveryCodesListId}
                    items={recoveryAuthnCodesConfigBean.generatedRecoveryAuthnCodesList.map(
                        (code, index) => ({
                            key: code,
                            content: (
                                <>
                                    <span>{index + 1}:</span>{" "}
                                    {`${code.slice(0, 4)}-${code.slice(4, 8)}-${code.slice(8)}`}
                                </>
                            )
                        })
                    )}
                />
                <Stack direction="row" gap="sm" wrap>
                    <Button id="printRecoveryCodes" type="button" variant="text" icon="print">
                        {msg("recovery-codes-print")}
                    </Button>
                    <Button id="downloadRecoveryCodes" type="button" variant="text" icon="download">
                        {msg("recovery-codes-download")}
                    </Button>
                    <Button id="copyRecoveryCodes" type="button" variant="text" icon="copy">
                        {msg("recovery-codes-copy")}
                    </Button>
                </Stack>
                <Checkbox
                    id="kcRecoveryCodesConfirmationCheck"
                    name="kcRecoveryCodesConfirmationCheck"
                    checked={areCodesKept}
                    onChange={setAreCodesKept}
                >
                    {msg("recovery-codes-confirmation-message")}
                </Checkbox>
                <form action={kcContext.url.loginAction} id="kc-recovery-codes-settings-form" method="post">
                    <input
                        type="hidden"
                        name="generatedRecoveryAuthnCodes"
                        value={recoveryAuthnCodesConfigBean.generatedRecoveryAuthnCodesAsString}
                    />
                    <input
                        type="hidden"
                        name="generatedAt"
                        value={recoveryAuthnCodesConfigBean.generatedAt}
                    />
                    <input
                        type="hidden"
                        id="userLabel"
                        name="userLabel"
                        value={msgStr("recovery-codes-label-default")}
                    />
                    <Stack>
                        <div id="kc-form-options">
                            <Checkbox id="logout-sessions" name="logout-sessions" value="on">
                                {msg("logoutOtherSessions")}
                            </Checkbox>
                        </div>
                        <Stack gap="sm">
                            <Button
                                type="submit"
                                variant="primary"
                                block
                                id="saveRecoveryAuthnCodesBtn"
                                disabled={!areCodesKept}
                            >
                                {msg("recovery-codes-action-complete")}
                            </Button>
                            {isAppInitiatedAction && (
                                <Button
                                    type="submit"
                                    variant="default"
                                    block
                                    id="cancelRecoveryAuthnCodesBtn"
                                    name="cancel-aia"
                                    value="true"
                                >
                                    {msg("recovery-codes-action-cancel")}
                                </Button>
                            )}
                        </Stack>
                    </Stack>
                </form>
            </Stack>
        </Template>
    );
}
