/** Registration of a new account (register.ftl). */
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import { useLayoutEffect, useState } from "react";
import type { UserProfileFormFieldsComponent } from "../UserProfileFormFieldsProps";
import { Button, Checkbox, Field, Link, Stack, Text } from "../ui";
import type { PageProps } from "./PageProps";

type RegisterProps = PageProps<"register.ftl"> & {
    UserProfileFormFields: UserProfileFormFieldsComponent;
    doMakeUserConfirmPassword: boolean;
};

export default function Register(props: RegisterProps) {
    const { kcContext, i18n, Template, UserProfileFormFields, doMakeUserConfirmPassword } = props;

    const {
        messageHeader,
        url,
        messagesPerField,
        recaptchaRequired,
        recaptchaVisible,
        recaptchaSiteKey,
        recaptchaAction,
        termsAcceptanceRequired
    } = kcContext;

    const { msg, advancedMsg } = i18n;

    const [isFormSubmittable, setIsFormSubmittable] = useState(false);
    const [areTermsAccepted, setAreTermsAccepted] = useState(false);

    useLayoutEffect(() => {
        const globals = window as unknown as Record<string, unknown>;

        // Called by reCAPTCHA once the invisible challenge is passed.
        globals["onSubmitRecaptcha"] = () => {
            document.querySelector<HTMLFormElement>("#kc-register-form")?.requestSubmit();
        };

        return () => {
            delete globals["onSubmitRecaptcha"];
        };
    }, []);

    return (
        <Template
            kcContext={kcContext}
            i18n={i18n}
            headerNode={messageHeader !== undefined ? advancedMsg(messageHeader) : msg("registerTitle")}
            displayMessage={messagesPerField.exists("global")}
            displayRequiredFields
        >
            <form id="kc-register-form" action={url.registrationAction} method="post">
                <Stack>
                    <UserProfileFormFields
                        kcContext={kcContext}
                        i18n={i18n}
                        onIsFormSubmittableValueChange={setIsFormSubmittable}
                        doMakeUserConfirmPassword={doMakeUserConfirmPassword}
                    />
                    {termsAcceptanceRequired && (
                        <>
                            <Stack gap="xs">
                                <Text strong>{msg("termsTitle")}</Text>
                                <Text as="div" id="kc-registration-terms-text">
                                    {msg("termsText")}
                                </Text>
                            </Stack>
                            <Field
                                error={
                                    messagesPerField.existsError("termsAccepted") ? (
                                        <span
                                            dangerouslySetInnerHTML={{
                                                __html: kcSanitize(messagesPerField.get("termsAccepted"))
                                            }}
                                        />
                                    ) : undefined
                                }
                                errorId="input-error-terms-accepted"
                            >
                                <Checkbox
                                    id="termsAccepted"
                                    name="termsAccepted"
                                    checked={areTermsAccepted}
                                    onChange={setAreTermsAccepted}
                                    invalid={messagesPerField.existsError("termsAccepted")}
                                >
                                    {msg("acceptTerms")}
                                </Checkbox>
                            </Field>
                        </>
                    )}
                    {recaptchaRequired && (recaptchaVisible || recaptchaAction === undefined) && (
                        <div
                            className="g-recaptcha"
                            data-size="compact"
                            data-sitekey={recaptchaSiteKey}
                            data-action={recaptchaAction}
                        />
                    )}
                    <div id="kc-form-buttons">
                        {recaptchaRequired && !recaptchaVisible && recaptchaAction !== undefined ? (
                            <Button
                                type="submit"
                                variant="primary"
                                block
                                className="g-recaptcha"
                                data={{
                                    "data-sitekey": recaptchaSiteKey,
                                    "data-callback": "onSubmitRecaptcha",
                                    "data-action": recaptchaAction
                                }}
                            >
                                {msg("doRegister")}
                            </Button>
                        ) : (
                            <Button
                                type="submit"
                                variant="primary"
                                block
                                disabled={
                                    !isFormSubmittable || (termsAcceptanceRequired && !areTermsAccepted)
                                }
                            >
                                {msg("doRegister")}
                            </Button>
                        )}
                    </div>
                    <Stack id="kc-form-options" align="center">
                        <Link href={url.loginUrl}>{msg("backToLogin")}</Link>
                    </Stack>
                </Stack>
            </form>
        </Template>
    );
}
