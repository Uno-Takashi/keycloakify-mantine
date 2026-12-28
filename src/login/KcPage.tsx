import { lazy, Suspense, useMemo } from "react";
import { useColorScheme } from "./colorScheme";
import { readDirection } from "./direction";
import { useI18n } from "./i18n";
import type { KcContext } from "./KcContext";
import { readThemeSettings } from "./settings";
import Template from "./Template";
import { ThemeContext } from "./theme-context";
import { ThemeRoot } from "./ui";
import UserProfileFormFields from "./UserProfileFormFields";

const Code = lazy(() => import("./pages/Code"));
const DeleteAccountConfirm = lazy(() => import("./pages/DeleteAccountConfirm"));
const DeleteCredential = lazy(() => import("./pages/DeleteCredential"));
const ErrorPage = lazy(() => import("./pages/Error"));
const FrontchannelLogout = lazy(() => import("./pages/FrontchannelLogout"));
const IdpReviewUserProfile = lazy(() => import("./pages/IdpReviewUserProfile"));
const Info = lazy(() => import("./pages/Info"));
const LinkIdpAction = lazy(() => import("./pages/LinkIdpAction"));
const Login = lazy(() => import("./pages/Login"));
const LoginConfigTotp = lazy(() => import("./pages/LoginConfigTotp"));
const LoginIdpLinkConfirm = lazy(() => import("./pages/LoginIdpLinkConfirm"));
const LoginIdpLinkConfirmOverride = lazy(() => import("./pages/LoginIdpLinkConfirmOverride"));
const LoginIdpLinkEmail = lazy(() => import("./pages/LoginIdpLinkEmail"));
const LoginOauth2DeviceVerifyUserCode = lazy(() => import("./pages/LoginOauth2DeviceVerifyUserCode"));
const LoginOauthGrant = lazy(() => import("./pages/LoginOauthGrant"));
const LoginOtp = lazy(() => import("./pages/LoginOtp"));
const LoginPageExpired = lazy(() => import("./pages/LoginPageExpired"));
const LoginPasskeysConditionalAuthenticate = lazy(
    () => import("./pages/LoginPasskeysConditionalAuthenticate")
);
const LoginPassword = lazy(() => import("./pages/LoginPassword"));
const LoginRecoveryAuthnCodeConfig = lazy(() => import("./pages/LoginRecoveryAuthnCodeConfig"));
const LoginRecoveryAuthnCodeInput = lazy(() => import("./pages/LoginRecoveryAuthnCodeInput"));
const LoginResetOtp = lazy(() => import("./pages/LoginResetOtp"));
const LoginResetPassword = lazy(() => import("./pages/LoginResetPassword"));
const LoginUpdatePassword = lazy(() => import("./pages/LoginUpdatePassword"));
const LoginUpdateProfile = lazy(() => import("./pages/LoginUpdateProfile"));
const LoginUsername = lazy(() => import("./pages/LoginUsername"));
const LoginVerifyEmail = lazy(() => import("./pages/LoginVerifyEmail"));
const LoginX509Info = lazy(() => import("./pages/LoginX509Info"));
const LogoutConfirm = lazy(() => import("./pages/LogoutConfirm"));
const Register = lazy(() => import("./pages/Register"));
const SamlPostForm = lazy(() => import("./pages/SamlPostForm"));
const SelectAuthenticator = lazy(() => import("./pages/SelectAuthenticator"));
const SelectOrganization = lazy(() => import("./pages/SelectOrganization"));
const Terms = lazy(() => import("./pages/Terms"));
const UpdateEmail = lazy(() => import("./pages/UpdateEmail"));
const WebauthnAuthenticate = lazy(() => import("./pages/WebauthnAuthenticate"));
const WebauthnError = lazy(() => import("./pages/WebauthnError"));
const WebauthnRegister = lazy(() => import("./pages/WebauthnRegister"));

/** Ask for the password twice when it is set. */
const doMakeUserConfirmPassword = true;

export default function KcPage(props: { kcContext: KcContext }) {
    const { kcContext } = props;

    const settings = useMemo(() => readThemeSettings(kcContext.properties), [kcContext.properties]);

    const { scheme, toggleScheme } = useColorScheme(settings.colorScheme);

    const themeContext = useMemo(
        () => ({ settings, scheme, toggleScheme }),
        [settings, scheme, toggleScheme]
    );

    return (
        <ThemeRoot settings={settings} scheme={scheme} direction={readDirection(kcContext.locale)}>
            <ThemeContext value={themeContext}>
                <KcPageContent kcContext={kcContext} />
            </ThemeContext>
        </ThemeRoot>
    );
}

const userProfileProps = { UserProfileFormFields, doMakeUserConfirmPassword };

function KcPageContent(props: { kcContext: KcContext }) {
    const { kcContext } = props;

    const { i18n } = useI18n({ kcContext });

    const pageProps = { i18n, Template };

    return (
        <Suspense>
            {(() => {
                switch (kcContext.pageId) {
                    case "login.ftl":
                        return <Login kcContext={kcContext} {...pageProps} />;
                    case "register.ftl":
                        return <Register kcContext={kcContext} {...pageProps} {...userProfileProps} />;
                    case "info.ftl":
                        return <Info kcContext={kcContext} {...pageProps} />;
                    case "error.ftl":
                        return <ErrorPage kcContext={kcContext} {...pageProps} />;
                    case "login-reset-password.ftl":
                        return <LoginResetPassword kcContext={kcContext} {...pageProps} />;
                    case "login-verify-email.ftl":
                        return <LoginVerifyEmail kcContext={kcContext} {...pageProps} />;
                    case "terms.ftl":
                        return <Terms kcContext={kcContext} {...pageProps} />;
                    case "login-oauth2-device-verify-user-code.ftl":
                        return <LoginOauth2DeviceVerifyUserCode kcContext={kcContext} {...pageProps} />;
                    case "login-oauth-grant.ftl":
                        return <LoginOauthGrant kcContext={kcContext} {...pageProps} />;
                    case "login-otp.ftl":
                        return <LoginOtp kcContext={kcContext} {...pageProps} />;
                    case "login-username.ftl":
                        return <LoginUsername kcContext={kcContext} {...pageProps} />;
                    case "login-password.ftl":
                        return <LoginPassword kcContext={kcContext} {...pageProps} />;
                    case "webauthn-authenticate.ftl":
                        return <WebauthnAuthenticate kcContext={kcContext} {...pageProps} />;
                    case "webauthn-register.ftl":
                        return <WebauthnRegister kcContext={kcContext} {...pageProps} />;
                    case "login-update-password.ftl":
                        return <LoginUpdatePassword kcContext={kcContext} {...pageProps} />;
                    case "link-idp-action.ftl":
                        return <LinkIdpAction kcContext={kcContext} {...pageProps} />;
                    case "login-update-profile.ftl":
                        return (
                            <LoginUpdateProfile kcContext={kcContext} {...pageProps} {...userProfileProps} />
                        );
                    case "login-idp-link-confirm.ftl":
                        return <LoginIdpLinkConfirm kcContext={kcContext} {...pageProps} />;
                    case "login-idp-link-email.ftl":
                        return <LoginIdpLinkEmail kcContext={kcContext} {...pageProps} />;
                    case "login-page-expired.ftl":
                        return <LoginPageExpired kcContext={kcContext} {...pageProps} />;
                    case "login-config-totp.ftl":
                        return <LoginConfigTotp kcContext={kcContext} {...pageProps} />;
                    case "logout-confirm.ftl":
                        return <LogoutConfirm kcContext={kcContext} {...pageProps} />;
                    case "idp-review-user-profile.ftl":
                        return (
                            <IdpReviewUserProfile
                                kcContext={kcContext}
                                {...pageProps}
                                {...userProfileProps}
                            />
                        );
                    case "update-email.ftl":
                        return <UpdateEmail kcContext={kcContext} {...pageProps} {...userProfileProps} />;
                    case "select-authenticator.ftl":
                        return <SelectAuthenticator kcContext={kcContext} {...pageProps} />;
                    case "saml-post-form.ftl":
                        return <SamlPostForm kcContext={kcContext} {...pageProps} />;
                    case "delete-credential.ftl":
                        return <DeleteCredential kcContext={kcContext} {...pageProps} />;
                    case "code.ftl":
                        return <Code kcContext={kcContext} {...pageProps} />;
                    case "delete-account-confirm.ftl":
                        return <DeleteAccountConfirm kcContext={kcContext} {...pageProps} />;
                    case "frontchannel-logout.ftl":
                        return <FrontchannelLogout kcContext={kcContext} {...pageProps} />;
                    case "login-recovery-authn-code-config.ftl":
                        return <LoginRecoveryAuthnCodeConfig kcContext={kcContext} {...pageProps} />;
                    case "login-recovery-authn-code-input.ftl":
                        return <LoginRecoveryAuthnCodeInput kcContext={kcContext} {...pageProps} />;
                    case "login-reset-otp.ftl":
                        return <LoginResetOtp kcContext={kcContext} {...pageProps} />;
                    case "login-x509-info.ftl":
                        return <LoginX509Info kcContext={kcContext} {...pageProps} />;
                    case "webauthn-error.ftl":
                        return <WebauthnError kcContext={kcContext} {...pageProps} />;
                    case "login-passkeys-conditional-authenticate.ftl":
                        return <LoginPasskeysConditionalAuthenticate kcContext={kcContext} {...pageProps} />;
                    case "login-idp-link-confirm-override.ftl":
                        return <LoginIdpLinkConfirmOverride kcContext={kcContext} {...pageProps} />;
                    case "select-organization.ftl":
                        return <SelectOrganization kcContext={kcContext} {...pageProps} />;
                    default:
                        // Fails to compile when Keycloakify knows a page this theme does not.
                        return assertNoOtherPage(kcContext);
                }
            })()}
        </Suspense>
    );
}

function assertNoOtherPage(kcContext: never): never {
    throw new Error(`No page for ${(kcContext as KcContext).pageId}`);
}
