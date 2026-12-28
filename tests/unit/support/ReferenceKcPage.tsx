/**
 * The page as Keycloakify's default theme renders it (without its stylesheets):
 * what the pages of this theme are compared with.
 */
import DefaultPage from "keycloakify/login/DefaultPage";
import Template from "keycloakify/login/Template";
import UserProfileFormFields from "keycloakify/login/UserProfileFormFields";
import { useI18n } from "../../../src/login/i18n";
import type { KcContext } from "../../../src/login/KcContext";

export function ReferenceKcPage(props: { kcContext: KcContext }) {
    const { kcContext } = props;

    const { i18n } = useI18n({ kcContext });

    return (
        <DefaultPage
            kcContext={kcContext}
            i18n={i18n}
            classes={{}}
            Template={Template}
            doUseDefaultCss={false}
            UserProfileFormFields={UserProfileFormFields}
            doMakeUserConfirmPassword={true}
        />
    );
}
