/**
 * The fields of the user profile, as configured in the realm: registration, profile updates
 * and the review after a first login with an identity provider all use it.
 */
import type { Attribute } from "keycloakify/login/KcContext";
import {
    type FormAction,
    type FormFieldError,
    getButtonToDisplayForMultivaluedAttributeField,
    useUserProfileForm
} from "keycloakify/login/lib/useUserProfileForm";
import { Fragment, useEffect } from "react";
import type { I18n } from "./i18n";
import type { DataAttributes } from "./ui-contract";
import type { UserProfileFormFieldsProps } from "./UserProfileFormFieldsProps";
import {
    Button,
    Checkbox,
    Field,
    PasswordInput,
    Radio,
    Select,
    Stack,
    Text,
    Textarea,
    TextInput
} from "./ui";

export default function UserProfileFormFields(props: UserProfileFormFieldsProps) {
    const {
        kcContext,
        i18n,
        onIsFormSubmittableValueChange,
        doMakeUserConfirmPassword,
        BeforeField,
        AfterField
    } = props;

    const { advancedMsg } = i18n;

    const {
        formState: { formFieldStates, isFormSubmittable },
        dispatchFormAction
    } = useUserProfileForm({ kcContext, i18n, doMakeUserConfirmPassword });

    useEffect(() => {
        onIsFormSubmittableValueChange(isFormSubmittable);
    }, [isFormSubmittable, onIsFormSubmittableValueChange]);

    return (
        <>
            {formFieldStates.map(({ attribute, displayableErrors, valueOrValues }, index) => {
                const groupName = attribute.group?.name ?? "";
                const previousGroupName = formFieldStates[index - 1]?.attribute.group?.name ?? "";
                const isFirstOfGroup = groupName !== previousGroupName;

                const slotProps = { attribute, dispatchFormAction, displayableErrors, valueOrValues, i18n };

                const { inputType, inputHelperTextBefore, inputHelperTextAfter } = attribute.annotations;

                const isHidden =
                    inputType === "hidden" ||
                    (attribute.name === "password-confirm" && !doMakeUserConfirmPassword);

                const isGroupOfInputs =
                    inputType === "select-radiobuttons" ||
                    inputType === "multiselect-checkboxes" ||
                    Array.isArray(valueOrValues);

                return (
                    <Fragment key={attribute.name}>
                        {isFirstOfGroup && attribute.group !== undefined && groupName !== "" && (
                            <GroupHeader group={attribute.group} i18n={i18n} />
                        )}
                        {BeforeField !== undefined && <BeforeField {...slotProps} />}
                        <Field
                            htmlFor={isGroupOfInputs ? undefined : attribute.name}
                            label={advancedMsg(attribute.displayName ?? "")}
                            required={attribute.required}
                            hidden={isHidden}
                            error={fieldErrors(displayableErrors, undefined)}
                            errorId={`input-error-${attribute.name}`}
                            helpBefore={
                                inputHelperTextBefore === undefined
                                    ? undefined
                                    : advancedMsg(inputHelperTextBefore)
                            }
                            helpBeforeId={`form-help-text-before-${attribute.name}`}
                            helpAfter={
                                inputHelperTextAfter === undefined
                                    ? undefined
                                    : advancedMsg(inputHelperTextAfter)
                            }
                            helpAfterId={`form-help-text-after-${attribute.name}`}
                        >
                            <InputFieldByType {...slotProps} />
                        </Field>
                        {AfterField !== undefined && <AfterField {...slotProps} />}
                    </Fragment>
                );
            })}
        </>
    );
}

function GroupHeader(props: { group: NonNullable<Attribute["group"]>; i18n: I18n }) {
    const { group, i18n } = props;

    const { advancedMsg } = i18n;

    const header = group.displayHeader ?? "";
    const description = group.displayDescription ?? "";

    return (
        <div {...dataAttributes(group.html5DataAnnotations)}>
            <Stack gap="xs">
                <Text id={`header-${group.name}`} strong>
                    {header !== "" ? advancedMsg(header) : group.name}
                </Text>
                {description !== "" && (
                    <Text id={`description-${group.name}`} tone="muted">
                        {advancedMsg(description)}
                    </Text>
                )}
            </Stack>
        </div>
    );
}

function dataAttributes(annotations: Record<string, string> | undefined): DataAttributes {
    return Object.fromEntries(
        Object.entries(annotations ?? {}).map(([key, value]) => [`data-${key}`, value])
    );
}

/** The errors of the whole field (`fieldIndex` undefined) or of one of its values. */
function fieldErrors(displayableErrors: FormFieldError[], fieldIndex: number | undefined) {
    const errors = displayableErrors.filter(error => error.fieldIndex === fieldIndex);

    if (errors.length === 0) {
        return undefined;
    }

    return errors.map(({ errorMessage }, i) => (
        // oxlint-disable-next-line react/no-array-index-key -- the errors have no identity of their own
        <Fragment key={i}>
            {i !== 0 && <br />}
            {errorMessage}
        </Fragment>
    ));
}

function toInt(value: string | number | undefined): number | undefined {
    if (value === undefined) {
        return undefined;
    }

    const parsed = parseInt(`${value}`);

    return Number.isNaN(parsed) ? undefined : parsed;
}

type InputFieldProps = {
    attribute: Attribute;
    valueOrValues: string | string[];
    displayableErrors: FormFieldError[];
    dispatchFormAction: React.Dispatch<FormAction>;
    i18n: I18n;
};

function InputFieldByType(props: InputFieldProps) {
    const { attribute, valueOrValues, i18n, displayableErrors, dispatchFormAction } = props;

    switch (attribute.annotations.inputType) {
        case "hidden":
            return <input type="hidden" name={attribute.name} value={valueOrValues} />;
        case "textarea":
            return <TextareaField {...props} />;
        case "select":
        case "multiselect":
            return <SelectField {...props} />;
        case "select-radiobuttons":
        case "multiselect-checkboxes":
            return <ChoiceFields {...props} />;
        default: {
            if (Array.isArray(valueOrValues)) {
                return (
                    <Stack gap="sm">
                        {valueOrValues.map((_, i) => (
                            // oxlint-disable-next-line react/no-array-index-key -- a value is identified by its position
                            <InputField key={i} {...props} fieldIndex={i} />
                        ))}
                    </Stack>
                );
            }

            if (attribute.name === "password" || attribute.name === "password-confirm") {
                return (
                    <PasswordInput
                        id={attribute.name}
                        name={attribute.name}
                        value={valueOrValues}
                        invalid={displayableErrors.length !== 0}
                        disabled={attribute.readOnly}
                        autoComplete={attribute.autocomplete}
                        showLabel={i18n.msgStr("showPassword")}
                        hideLabel={i18n.msgStr("hidePassword")}
                        onChange={event =>
                            dispatchFormAction({
                                action: "update",
                                name: attribute.name,
                                valueOrValues: event.target.value
                            })
                        }
                        onBlur={() =>
                            dispatchFormAction({
                                action: "focus lost",
                                name: attribute.name,
                                fieldIndex: undefined
                            })
                        }
                    />
                );
            }

            return <InputField {...props} fieldIndex={undefined} />;
        }
    }
}

function InputField(props: InputFieldProps & { fieldIndex: number | undefined }) {
    const { attribute, fieldIndex, dispatchFormAction, valueOrValues, i18n, displayableErrors } = props;

    const { advancedMsgStr, msg } = i18n;

    const { annotations } = attribute;

    const values = Array.isArray(valueOrValues) ? valueOrValues : undefined;

    const input = (
        <TextInput
            type={
                annotations.inputType?.startsWith("html5-") === true
                    ? annotations.inputType.slice(6)
                    : (annotations.inputType ?? "text")
            }
            // Only the first of several values carries the id, so that ids stay unique.
            id={
                fieldIndex === undefined || fieldIndex === 0
                    ? attribute.name
                    : `${attribute.name}-${fieldIndex}`
            }
            name={attribute.name}
            value={
                values !== undefined && fieldIndex !== undefined
                    ? (values[fieldIndex] ?? "")
                    : `${valueOrValues}`
            }
            invalid={displayableErrors.some(error => error.fieldIndex === fieldIndex)}
            disabled={attribute.readOnly}
            autoComplete={attribute.autocomplete}
            placeholder={
                annotations.inputTypePlaceholder === undefined
                    ? undefined
                    : advancedMsgStr(annotations.inputTypePlaceholder)
            }
            pattern={annotations.inputTypePattern}
            size={toInt(annotations.inputTypeSize)}
            maxLength={toInt(annotations.inputTypeMaxlength)}
            minLength={toInt(annotations.inputTypeMinlength)}
            max={annotations.inputTypeMax}
            min={annotations.inputTypeMin}
            step={annotations.inputTypeStep}
            data={dataAttributes(attribute.html5DataAnnotations)}
            aria-label={
                values !== undefined ? advancedMsgStr(attribute.displayName ?? attribute.name) : undefined
            }
            onChange={event =>
                dispatchFormAction({
                    action: "update",
                    name: attribute.name,
                    valueOrValues:
                        values !== undefined
                            ? values.map((value, i) => (i === fieldIndex ? event.target.value : value))
                            : event.target.value
                })
            }
            onBlur={() => dispatchFormAction({ action: "focus lost", name: attribute.name, fieldIndex })}
        />
    );

    if (values === undefined || fieldIndex === undefined) {
        return input;
    }

    const { hasAdd, hasRemove } = getButtonToDisplayForMultivaluedAttributeField({
        attribute,
        values,
        fieldIndex
    });

    const idPostfix = `-${attribute.name}-${fieldIndex + 1}`;

    const errors = fieldErrors(displayableErrors, fieldIndex);

    return (
        <Stack gap="xs">
            {input}
            {errors !== undefined && (
                <Text id={`input-error-${attribute.name}-${fieldIndex}`} tone="error" live>
                    {errors}
                </Text>
            )}
            {(hasRemove || hasAdd) && (
                <Stack direction="row" gap="sm" wrap>
                    {hasRemove && (
                        <Button
                            id={`kc-remove${idPostfix}`}
                            variant="text"
                            onClick={() =>
                                dispatchFormAction({
                                    action: "update",
                                    name: attribute.name,
                                    valueOrValues: values.filter((_, i) => i !== fieldIndex)
                                })
                            }
                        >
                            {msg("remove")}
                        </Button>
                    )}
                    {hasAdd && (
                        <Button
                            id={`kc-add${idPostfix}`}
                            variant="text"
                            onClick={() =>
                                dispatchFormAction({
                                    action: "update",
                                    name: attribute.name,
                                    valueOrValues: [...values, ""]
                                })
                            }
                        >
                            {msg("addValue")}
                        </Button>
                    )}
                </Stack>
            )}
        </Stack>
    );
}

/** The options of a select, of radio buttons or of checkboxes, as the realm declares them. */
function getOptions(attribute: Attribute): string[] {
    const { inputOptionsFromValidation } = attribute.annotations;

    if (inputOptionsFromValidation !== undefined) {
        const validator = (attribute.validators as Record<string, { options?: string[] } | undefined>)[
            inputOptionsFromValidation
        ];

        if (validator?.options !== undefined) {
            return validator.options;
        }
    }

    return attribute.validators.options?.options ?? [];
}

function optionLabel(i18n: I18n, attribute: Attribute, option: string): string {
    const { inputOptionLabels, inputOptionLabelsI18nPrefix } = attribute.annotations;

    if (inputOptionLabels !== undefined) {
        return i18n.advancedMsgStr(inputOptionLabels[option] ?? option);
    }

    if (inputOptionLabelsI18nPrefix !== undefined) {
        return i18n.advancedMsgStr(`${inputOptionLabelsI18nPrefix}.${option}`);
    }

    return option;
}

function ChoiceFields(props: InputFieldProps) {
    const { attribute, dispatchFormAction, i18n, valueOrValues, displayableErrors } = props;

    const Choice = attribute.annotations.inputType === "select-radiobuttons" ? Radio : Checkbox;

    return (
        <Stack gap="xs">
            {getOptions(attribute).map(option => (
                <Choice
                    key={option}
                    id={`${attribute.name}-${option}`}
                    name={attribute.name}
                    value={option}
                    invalid={displayableErrors.length !== 0}
                    disabled={attribute.readOnly}
                    checked={
                        Array.isArray(valueOrValues)
                            ? valueOrValues.includes(option)
                            : valueOrValues === option
                    }
                    onChange={isChecked =>
                        dispatchFormAction({
                            action: "update",
                            name: attribute.name,
                            valueOrValues: Array.isArray(valueOrValues)
                                ? isChecked
                                    ? [...valueOrValues, option]
                                    : valueOrValues.filter(value => value !== option)
                                : isChecked
                                  ? option
                                  : ""
                        })
                    }
                    onBlur={() =>
                        dispatchFormAction({
                            action: "focus lost",
                            name: attribute.name,
                            fieldIndex: undefined
                        })
                    }
                >
                    {optionLabel(i18n, attribute, option)}
                </Choice>
            ))}
        </Stack>
    );
}

function TextareaField(props: InputFieldProps) {
    const { attribute, dispatchFormAction, displayableErrors, valueOrValues } = props;

    return (
        <Textarea
            id={attribute.name}
            name={attribute.name}
            invalid={displayableErrors.length !== 0}
            disabled={attribute.readOnly}
            cols={toInt(attribute.annotations.inputTypeCols)}
            rows={toInt(attribute.annotations.inputTypeRows)}
            maxLength={toInt(attribute.annotations.inputTypeMaxlength)}
            value={`${valueOrValues}`}
            onChange={event =>
                dispatchFormAction({
                    action: "update",
                    name: attribute.name,
                    valueOrValues: event.target.value
                })
            }
            onBlur={() =>
                dispatchFormAction({ action: "focus lost", name: attribute.name, fieldIndex: undefined })
            }
        />
    );
}

function SelectField(props: InputFieldProps) {
    const { attribute, dispatchFormAction, displayableErrors, i18n, valueOrValues } = props;

    const isMultiple = attribute.annotations.inputType === "multiselect";

    return (
        <Select
            id={attribute.name}
            name={attribute.name}
            multiple={isMultiple}
            allowEmpty={!isMultiple}
            invalid={displayableErrors.length !== 0}
            disabled={attribute.readOnly}
            size={toInt(attribute.annotations.inputTypeSize)}
            value={valueOrValues}
            options={getOptions(attribute).map(option => ({
                value: option,
                label: optionLabel(i18n, attribute, option)
            }))}
            onChange={next =>
                dispatchFormAction({ action: "update", name: attribute.name, valueOrValues: next })
            }
            onBlur={() =>
                dispatchFormAction({ action: "focus lost", name: attribute.name, fieldIndex: undefined })
            }
        />
    );
}
