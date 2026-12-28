/**
 * Changing the account's email address (update-email.ftl), when Keycloak requires it at sign-in
 * or an application asks for it.
 */
import { useState } from "react";
import type { UserProfileFormFieldsComponent } from "../UserProfileFormFieldsProps";
import { Button, Checkbox, Stack } from "../ui";
import type { PageProps } from "./PageProps";

type UpdateEmailProps = PageProps<"update-email.ftl"> & {
    UserProfileFormFields: UserProfileFormFieldsComponent;
    doMakeUserConfirmPassword: boolean;
};

export default function UpdateEmail(props: UpdateEmailProps) {
    const { kcContext, i18n, Template, UserProfileFormFields, doMakeUserConfirmPassword } = props;

    const { msg } = i18n;

    const [isFormSubmittable, setIsFormSubmittable] = useState(false);

    const { url, messagesPerField, isAppInitiatedAction } = kcContext;

    return (
        <Template
            kcContext={kcContext}
            i18n={i18n}
            displayMessage={messagesPerField.exists("global")}
            displayRequiredFields
            headerNode={msg("updateEmailTitle")}
        >
            <form id="kc-update-email-form" action={url.loginAction} method="post">
                <Stack>
                    <UserProfileFormFields
                        kcContext={kcContext}
                        i18n={i18n}
                        onIsFormSubmittableValueChange={setIsFormSubmittable}
                        doMakeUserConfirmPassword={doMakeUserConfirmPassword}
                    />
                    <div id="kc-form-options">
                        <Checkbox id="logout-sessions" name="logout-sessions" value="on">
                            {msg("logoutOtherSessions")}
                        </Checkbox>
                    </div>
                    <Stack id="kc-form-buttons" gap="sm">
                        <Button type="submit" variant="primary" block disabled={!isFormSubmittable}>
                            {msg("doSubmit")}
                        </Button>
                        {isAppInitiatedAction && (
                            <Button type="submit" name="cancel-aia" value="true" variant="default" block>
                                {msg("doCancel")}
                            </Button>
                        )}
                    </Stack>
                </Stack>
            </form>
        </Template>
    );
}
