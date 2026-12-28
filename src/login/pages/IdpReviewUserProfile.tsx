/**
 * Reviewing the profile received from an identity provider (idp-review-user-profile.ftl),
 * shown at the first sign-in through that provider before the account is created.
 */
import { useState } from "react";
import type { UserProfileFormFieldsComponent } from "../UserProfileFormFieldsProps";
import { Button, Stack } from "../ui";
import type { PageProps } from "./PageProps";

type IdpReviewUserProfileProps = PageProps<"idp-review-user-profile.ftl"> & {
    UserProfileFormFields: UserProfileFormFieldsComponent;
    doMakeUserConfirmPassword: boolean;
};

export default function IdpReviewUserProfile(props: IdpReviewUserProfileProps) {
    const { kcContext, i18n, Template, UserProfileFormFields, doMakeUserConfirmPassword } = props;

    const { msg } = i18n;

    const { url, messagesPerField } = kcContext;

    const [isFormSubmittable, setIsFormSubmittable] = useState(false);

    return (
        <Template
            kcContext={kcContext}
            i18n={i18n}
            displayMessage={messagesPerField.exists("global")}
            displayRequiredFields
            headerNode={msg("loginIdpReviewProfileTitle")}
        >
            <form id="kc-idp-review-profile-form" action={url.loginAction} method="post">
                <Stack>
                    <UserProfileFormFields
                        kcContext={kcContext}
                        i18n={i18n}
                        onIsFormSubmittableValueChange={setIsFormSubmittable}
                        doMakeUserConfirmPassword={doMakeUserConfirmPassword}
                    />
                    <div id="kc-form-buttons">
                        <Button type="submit" variant="primary" block disabled={!isFormSubmittable}>
                            {msg("doSubmit")}
                        </Button>
                    </div>
                </Stack>
            </form>
        </Template>
    );
}
