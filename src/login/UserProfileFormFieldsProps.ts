import type { Attribute } from "keycloakify/login/KcContext";
import type { FormAction, FormFieldError } from "keycloakify/login/lib/useUserProfileForm";
import type { KcContextLike } from "keycloakify/login/lib/useUserProfileForm";
import type { JSX } from "react";
import type { I18n } from "./i18n";

export type FieldSlotProps = {
    attribute: Attribute;
    dispatchFormAction: React.Dispatch<FormAction>;
    displayableErrors: FormFieldError[];
    valueOrValues: string | string[];
    i18n: I18n;
};

export type UserProfileFormFieldsProps = {
    kcContext: KcContextLike;
    i18n: I18n;
    /** Told whether every field is valid, so the page can enable its submit button. */
    onIsFormSubmittableValueChange: (isFormSubmittable: boolean) => void;
    doMakeUserConfirmPassword: boolean;
    /** Extra content before or after a field, for example a hint for one attribute. */
    BeforeField?: (props: FieldSlotProps) => JSX.Element | null;
    AfterField?: (props: FieldSlotProps) => JSX.Element | null;
};

export type UserProfileFormFieldsComponent = (props: UserProfileFormFieldsProps) => JSX.Element | null;
