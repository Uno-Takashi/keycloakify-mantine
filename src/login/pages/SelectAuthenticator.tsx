/**
 * The list of ways to sign in (select-authenticator.ftl): shown after "Try another way", when the
 * person may choose between several authenticators (password, one-time code, passkey, ...).
 */
import { ChoiceButton, Stack } from "../ui";
import type { PageProps } from "./PageProps";

/** The icon of an authenticator, from the class Keycloak names for its kind. */
function getAuthenticatorIcon(iconCssClass: string | undefined) {
    switch (iconCssClass) {
        case "kcAuthenticatorPasswordClass":
            return "lock";
        case "kcAuthenticatorOTPClass":
            return "phone";
        case "kcAuthenticatorRecoveryAuthnCodesClass":
            return "shield";
        default:
            return "key";
    }
}

export default function SelectAuthenticator(props: PageProps<"select-authenticator.ftl">) {
    const { kcContext, i18n, Template } = props;

    const { url, auth } = kcContext;

    const { msg, advancedMsg } = i18n;

    return (
        <Template
            kcContext={kcContext}
            i18n={i18n}
            displayInfo={false}
            headerNode={msg("loginChooseAuthenticator")}
        >
            <form id="kc-select-credential-form" action={url.loginAction} method="post">
                <Stack gap="sm">
                    {auth.authenticationSelections.map(authenticationSelection => (
                        <ChoiceButton
                            key={authenticationSelection.authExecId}
                            type="submit"
                            name="authenticationExecution"
                            value={authenticationSelection.authExecId}
                            icon={getAuthenticatorIcon(authenticationSelection.iconCssClass)}
                            title={advancedMsg(authenticationSelection.displayName)}
                            description={advancedMsg(authenticationSelection.helpText)}
                        />
                    ))}
                </Stack>
            </form>
        </Template>
    );
}
