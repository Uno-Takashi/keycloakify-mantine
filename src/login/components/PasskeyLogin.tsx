import type { I18n } from "../i18n";
import { Button } from "../ui";

/**
 * "Sign in with a passkey" under a login form: the button and the forms Keycloak's script
 * fills in and submits. The page's `useScript` hook attaches the script to `buttonId`.
 */
export function PasskeyLogin(props: {
    buttonId: string;
    loginAction: string;
    /** Passkeys the account is known to have, when Keycloak already knows the account. */
    authenticators: { authenticators: { credentialId: string }[] } | undefined;
    i18n: I18n;
}) {
    const { buttonId, loginAction, authenticators, i18n } = props;

    const { msg } = i18n;

    return (
        // One element, so that the forms, which show nothing, take no space of their own.
        <div>
            <form id="webauth" action={loginAction} method="post">
                <input type="hidden" id="clientDataJSON" name="clientDataJSON" />
                <input type="hidden" id="authenticatorData" name="authenticatorData" />
                <input type="hidden" id="signature" name="signature" />
                <input type="hidden" id="credentialId" name="credentialId" />
                <input type="hidden" id="userHandle" name="userHandle" />
                <input type="hidden" id="error" name="error" />
            </form>
            {authenticators !== undefined && authenticators.authenticators.length !== 0 && (
                <form id="authn_select">
                    {authenticators.authenticators.map(authenticator => (
                        <input
                            key={authenticator.credentialId}
                            type="hidden"
                            name="authn_use_chk"
                            readOnly
                            value={authenticator.credentialId}
                        />
                    ))}
                </form>
            )}
            <Button id={buttonId} type="button" icon="key" block>
                {msg("passkey-doAuthenticate")}
            </Button>
        </div>
    );
}
