import { kcSanitize } from "keycloakify/lib/kcSanitize";
import { useInitialize } from "keycloakify/login/Template.useInitialize";
import { useEffect } from "react";
import { readDirection } from "./direction";
import type { TemplateProps } from "./TemplateProps";
import { useTheme } from "./theme-context";
import {
    Alert,
    Button,
    Card,
    Heading,
    Icon,
    IconButton,
    Link,
    LocaleMenu,
    PageShell,
    Stack,
    Text
} from "./ui";

export default function Template(props: TemplateProps) {
    const {
        displayInfo = false,
        displayMessage = true,
        displayRequiredFields = false,
        headerNode,
        socialProvidersNode = null,
        infoNode = null,
        documentTitle,
        kcContext,
        i18n,
        children
    } = props;

    const { msg, msgStr, currentLanguage, enabledLanguages } = i18n;

    const { realm, auth, url, message, isAppInitiatedAction } = kcContext;

    const { settings, scheme, toggleScheme } = useTheme();

    const realmName = realm.displayName || realm.name;

    useEffect(() => {
        document.title = documentTitle ?? msgStr("loginTitle", realmName);
    }, [documentTitle, msgStr, realmName]);

    const direction = readDirection(kcContext.locale);

    useEffect(() => {
        document.documentElement.lang = currentLanguage.languageTag;
        document.documentElement.dir = direction;
    }, [currentLanguage.languageTag, direction]);

    // Loads the scripts Keycloak asks for and watches the session. No stylesheet of the
    // default theme is loaded: every style comes from the component library.
    const { isReadyToRender } = useInitialize({ kcContext, doUseDefaultCss: false });

    if (!isReadyToRender) {
        return null;
    }

    const logoUrl = scheme === "dark" ? (settings.logoDarkUrl ?? settings.logoUrl) : settings.logoUrl;

    // App-initiated actions should not see warnings about the need to complete the action.
    const isMessageShown =
        displayMessage && message !== undefined && (message.type !== "warning" || !isAppInitiatedAction);

    return (
        <PageShell
            settings={settings}
            scheme={scheme}
            brand={
                logoUrl !== undefined ? (
                    <img src={logoUrl} alt={realmName} />
                ) : (
                    msg("loginTitleHtml", realm.displayNameHtml || realm.name)
                )
            }
            toolbar={
                <>
                    {enabledLanguages.length > 1 && (
                        <div id="kc-locale">
                            <LocaleMenu
                                label={msgStr("languages")}
                                current={currentLanguage}
                                languages={enabledLanguages}
                            />
                        </div>
                    )}
                    {toggleScheme !== undefined && (
                        <IconButton
                            id="kc-color-scheme"
                            icon={scheme === "dark" ? "sun" : "moon"}
                            aria-label={msgStr(
                                scheme === "dark" ? "colorSchemeSwitchToLight" : "colorSchemeSwitchToDark"
                            )}
                            onClick={toggleScheme}
                        />
                    )}
                </>
            }
        >
            <Card
                footer={
                    displayInfo ? (
                        <div id="kc-info">
                            <div id="kc-info-wrapper">{infoNode}</div>
                        </div>
                    ) : undefined
                }
            >
                <Stack gap="lg">
                    <Stack as="section" gap="sm">
                        {/* Always the heading of the page, also above the name of the user
                            who is signing in: a page without a first-level heading is hard
                            to find one's way in with a screen reader. */}
                        <Heading id="kc-page-title" level={1}>
                            {headerNode ?? msgStr("loginTitle", realmName)}
                        </Heading>
                        {auth !== undefined && auth.showUsername && !auth.showResetCredentials && (
                            <Stack id="kc-username" direction="row" gap="sm" align="center" wrap>
                                <Text id="kc-attempted-username" strong>
                                    {auth.attemptedUsername}
                                </Text>
                                <Link id="reset-login" href={url.loginRestartFlowUrl}>
                                    <Icon name="restart" /> {msg("restartLoginTooltip")}
                                </Link>
                            </Stack>
                        )}
                        {displayRequiredFields && (
                            <Text tone="muted" size="sm">
                                <span aria-hidden="true">*</span> {msg("requiredFields")}
                            </Text>
                        )}
                    </Stack>
                    <Stack id="kc-content" gap="lg">
                        {isMessageShown && (
                            <Alert tone={message.type}>
                                <span
                                    className="kc-feedback-text"
                                    dangerouslySetInnerHTML={{ __html: kcSanitize(message.summary) }}
                                />
                            </Alert>
                        )}
                        {children}
                        {auth !== undefined && auth.showTryAnotherWayLink && (
                            <form id="kc-select-try-another-way-form" action={url.loginAction} method="post">
                                <input type="hidden" name="tryAnotherWay" value="on" />
                                <Button id="try-another-way" type="submit" variant="text" block>
                                    {msg("doTryAnotherWay")}
                                </Button>
                            </form>
                        )}
                        {socialProvidersNode}
                    </Stack>
                </Stack>
            </Card>
        </PageShell>
    );
}
