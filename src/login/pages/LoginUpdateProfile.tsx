/**
 * Completing or correcting the account's profile (login-update-profile.ftl), when Keycloak
 * requires it at sign-in or an application asks for it.
 */
import { useState } from "react";
import type { UserProfileFormFieldsComponent } from "../UserProfileFormFieldsProps";
import { Button, Stack } from "../ui";
import type { PageProps } from "./PageProps";

type LoginUpdateProfileProps = PageProps<"login-update-profile.ftl"> & {
    UserProfileFormFields: UserProfileFormFieldsComponent;
    doMakeUserConfirmPassword: boolean;
};

export default function LoginUpdateProfile(props: LoginUpdateProfileProps) {
    const { kcContext, i18n, Template, UserProfileFormFields, doMakeUserConfirmPassword } = props;

    const { messagesPerField, url, isAppInitiatedAction } = kcContext;

    const { msg } = i18n;

    const [isFormSubmittable, setIsFormSubmittable] = useState(false);

    return (
        <Template
            kcContext={kcContext}
            i18n={i18n}
            displayRequiredFields
            headerNode={msg("loginProfileTitle")}
            displayMessage={messagesPerField.exists("global")}
        >
            <form id="kc-update-profile-form" action={url.loginAction} method="post">
                <Stack>
                    <UserProfileFormFields
                        kcContext={kcContext}
                        i18n={i18n}
                        onIsFormSubmittableValueChange={setIsFormSubmittable}
                        doMakeUserConfirmPassword={doMakeUserConfirmPassword}
                    />
                    <Stack id="kc-form-buttons" gap="sm">
                        <Button type="submit" variant="primary" block disabled={!isFormSubmittable}>
                            {msg("doSubmit")}
                        </Button>
                        {isAppInitiatedAction && (
                            <Button
                                type="submit"
                                name="cancel-aia"
                                value="true"
                                variant="default"
                                block
                                formNoValidate
                            >
                                {msg("doCancel")}
                            </Button>
                        )}
                    </Stack>
                </Stack>
            </form>
        </Template>
    );
}
