import {
    ActionIcon,
    Box,
    Checkbox as MantineCheckbox,
    Input,
    MultiSelect,
    Radio as MantineRadio,
    Select as MantineSelect,
    Textarea as MantineTextarea
} from "@mantine/core";
import { useEffect, useId, useRef, useState } from "react";
import type {
    ChoiceInputProps,
    FieldProps,
    PasswordInputProps,
    SelectProps,
    TextareaProps,
    TextInputProps
} from "../../src/login/ui-contract";
import { Icon } from "./Icon";

/** Mantine's own distance between an input and its description or error. */
const messageGap = "calc(var(--mantine-spacing-xs) / 2)";

/**
 * Label, help texts and error are the parts of Mantine's `Input.Wrapper`, placed by hand.
 * The wrapper itself is not used: it gives its own id and `aria-describedby` to every input
 * inside, and a field of this theme can hold several controls that keep the ids of Keycloak.
 */
export function Field(props: FieldProps) {
    const {
        htmlFor,
        label,
        required = false,
        error,
        errorId,
        helpBefore,
        helpBeforeId,
        helpAfter,
        helpAfterId,
        hidden = false,
        children
    } = props;

    const labelId = useId();

    // Without `htmlFor` the label belongs to several controls (radios, checkboxes, the values
    // of one attribute): it names them as a group.
    const isGroup = htmlFor === undefined && label !== undefined;

    return (
        <Box
            hidden={hidden}
            role={isGroup ? "group" : undefined}
            aria-labelledby={isGroup ? labelId : undefined}
        >
            {label !== undefined && (
                <Input.Label
                    id={isGroup ? labelId : undefined}
                    labelElement={isGroup ? "div" : "label"}
                    htmlFor={htmlFor}
                    required={required}
                    size="md"
                >
                    {label}
                </Input.Label>
            )}
            {helpBefore !== undefined && (
                <Input.Description id={helpBeforeId} size="md" mb={messageGap} aria-live="polite">
                    {helpBefore}
                </Input.Description>
            )}
            {children}
            {error !== undefined && error !== null && error !== false && (
                <Input.Error id={errorId} size="md" mt={messageGap} aria-live="polite">
                    {error}
                </Input.Error>
            )}
            {helpAfter !== undefined && (
                <Input.Description id={helpAfterId} size="md" mt={messageGap} aria-live="polite">
                    {helpAfter}
                </Input.Description>
            )}
        </Box>
    );
}

/**
 * Mantine's inputs write the `aria-describedby` of their own wrapper over the one they are
 * given. The Styles API (`attributes`) sets attributes of the inner element last.
 */
function describedBy(ids: string | undefined) {
    return ids === undefined ? undefined : { input: { "aria-describedby": ids } };
}

export function TextInput(props: TextInputProps) {
    const { invalid = false, data, size, "aria-describedby": ariaDescribedBy, ...rest } = props;

    return (
        <Input
            {...rest}
            {...data}
            size="md"
            // `size` is the size of the component in Mantine; the attribute is `inputSize`.
            inputSize={size === undefined ? undefined : `${size}`}
            error={invalid}
            attributes={describedBy(ariaDescribedBy)}
        />
    );
}

/**
 * Mantine's `PasswordInput` is not used: it replaces `aria-describedby`, and it sets
 * `autocomplete="off"` when the page gives none. This is the same picture, made of Mantine's
 * input and an action icon, with a toggle that is a button like any other.
 */
export function PasswordInput(props: PasswordInputProps) {
    const {
        invalid = false,
        data,
        showLabel,
        hideLabel,
        toggleTabIndex,
        "aria-describedby": ariaDescribedBy,
        ...rest
    } = props;

    const [isRevealed, setIsRevealed] = useState(false);

    return (
        <Input
            {...rest}
            {...data}
            size="md"
            type={isRevealed ? "text" : "password"}
            error={invalid}
            attributes={describedBy(ariaDescribedBy)}
            rightSectionPointerEvents="all"
            rightSection={
                <ActionIcon
                    type="button"
                    variant="subtle"
                    color="gray"
                    disabled={rest.disabled}
                    tabIndex={toggleTabIndex}
                    aria-label={isRevealed ? hideLabel : showLabel}
                    aria-controls={rest.id}
                    aria-pressed={isRevealed}
                    onClick={() => setIsRevealed(current => !current)}
                >
                    <Icon name={isRevealed ? "eyeOff" : "eye"} size={18} />
                </ActionIcon>
            }
        />
    );
}

export function Textarea(props: TextareaProps) {
    const { invalid = false, data, "aria-describedby": ariaDescribedBy, ...rest } = props;

    return (
        <MantineTextarea
            {...rest}
            {...data}
            size="md"
            error={invalid}
            attributes={describedBy(ariaDescribedBy)}
        />
    );
}

/**
 * Mantine's selects are not form controls. The single one posts its value through a hidden
 * input of its own when it has a `name`; the multiple one would post all values in one entry,
 * separated by commas, so it gets one hidden input per value here instead.
 */
export function Select(props: SelectProps) {
    const { multiple = false, value } = props;

    const values = typeof value === "string" ? (value === "" ? [] : [value]) : value;

    return multiple ? (
        <MultipleSelect {...props} values={values} />
    ) : (
        <SingleSelect {...props} values={values} />
    );
}

type SelectVariantProps = SelectProps & { values: string[] };

function SingleSelect(props: SelectVariantProps) {
    const {
        id,
        name,
        options,
        values,
        allowEmpty = false,
        disabled,
        invalid = false,
        data,
        onChange,
        onBlur
    } = props;

    return (
        <MantineSelect
            {...data}
            id={id}
            name={name}
            data={options}
            value={values[0] ?? null}
            clearable={allowEmpty}
            allowDeselect={allowEmpty}
            disabled={disabled}
            size="md"
            error={invalid}
            attributes={describedBy(props["aria-describedby"])}
            onChange={next => onChange(next ?? "")}
            onBlur={onBlur}
        />
    );
}

function MultipleSelect(props: SelectVariantProps) {
    const { id, name, options, values, disabled = false, invalid = false, data, onChange, onBlur } = props;

    const ariaDescribedBy = props["aria-describedby"];

    // The text box of `MultiSelect` is out of reach of `attributes`, so the attribute is set
    // on the element. Mantine never sets it there itself: nothing takes it away again.
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (ariaDescribedBy === undefined) {
            inputRef.current?.removeAttribute("aria-describedby");
        } else {
            inputRef.current?.setAttribute("aria-describedby", ariaDescribedBy);
        }
    }, [ariaDescribedBy]);

    return (
        <>
            <MultiSelect
                {...data}
                ref={inputRef}
                id={id}
                data={options}
                value={values}
                clearable
                disabled={disabled}
                size="md"
                error={invalid}
                onChange={onChange}
                onBlur={onBlur}
            />
            {!disabled && values.map(entry => <input key={entry} type="hidden" name={name} value={entry} />)}
        </>
    );
}

export function Checkbox(props: ChoiceInputProps) {
    const { invalid = false, onChange, onBlur, children, ...rest } = props;

    return (
        <MantineCheckbox
            {...rest}
            label={children}
            size="md"
            error={invalid}
            aria-invalid={invalid ? true : undefined}
            onChange={event => onChange?.(event.currentTarget.checked)}
            onBlur={onBlur}
        />
    );
}

/**
 * Mantine's radio is the browser's own input, drawn with CSS from its `:checked` state:
 * radios that share a `name` are one group without any help.
 */
export function Radio(props: ChoiceInputProps) {
    const { invalid = false, onChange, onBlur, children, ...rest } = props;

    return (
        <MantineRadio
            {...rest}
            label={children}
            size="md"
            error={invalid}
            aria-invalid={invalid ? true : undefined}
            onChange={event => onChange?.(event.currentTarget.checked)}
            onBlur={onBlur}
        />
    );
}
