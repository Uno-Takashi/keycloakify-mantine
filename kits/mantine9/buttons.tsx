import { ActionIcon, Button as MantineButton, Text } from "@mantine/core";
import type {
    ButtonProps,
    ChoiceButtonProps,
    IconButtonProps,
    LinkButtonProps
} from "../../src/login/ui-contract";
import { Icon } from "./Icon";

/** Both get rules in `shell.css`: a long text wraps instead of being cut. */
const classNames = { root: "kc-button", label: "kc-button__label" };

const variants = {
    primary: { variant: "filled" },
    default: { variant: "default" },
    // Mantine's own red (`red.6`) carries white text at 3.3:1 only; `red.8` reaches 4.5:1.
    danger: { variant: "filled", color: "red.8" },
    text: { variant: "subtle" }
} as const;

export function Button(props: ButtonProps) {
    const {
        id,
        variant = "default",
        type = "button",
        name,
        value,
        form,
        formNoValidate,
        disabled,
        block,
        icon,
        tabIndex,
        autoFocus,
        className,
        data,
        onClick,
        children
    } = props;

    return (
        <MantineButton
            {...variants[variant]}
            {...data}
            id={id}
            type={type}
            name={name}
            value={value}
            form={form}
            formNoValidate={formNoValidate}
            disabled={disabled}
            size="md"
            fullWidth={block}
            leftSection={icon === undefined ? undefined : <Icon name={icon} />}
            tabIndex={tabIndex}
            autoFocus={autoFocus}
            className={className}
            classNames={classNames}
            aria-label={props["aria-label"]}
            aria-controls={props["aria-controls"]}
            onClick={onClick}
        >
            {children}
        </MantineButton>
    );
}

export function LinkButton(props: LinkButtonProps) {
    const { id, href, variant = "default", block, iconNode, tabIndex, children } = props;

    return (
        <MantineButton
            {...variants[variant]}
            component="a"
            id={id}
            href={href}
            size="md"
            fullWidth={block}
            leftSection={iconNode}
            tabIndex={tabIndex}
            classNames={classNames}
        >
            {children}
        </MantineButton>
    );
}

export function IconButton(props: IconButtonProps) {
    const { id, icon, tabIndex, onClick } = props;

    return (
        <ActionIcon
            id={id}
            type="button"
            variant="default"
            size="input-sm"
            tabIndex={tabIndex}
            aria-label={props["aria-label"]}
            aria-pressed={props["aria-pressed"]}
            onClick={onClick}
        >
            <Icon name={icon} size={18} />
        </ActionIcon>
    );
}

/** Mantine's default button with two lines of text, laid out in `shell.css`. */
export function ChoiceButton(props: ChoiceButtonProps) {
    const { id, type = "submit", name, value, icon, disabled, title, description, onClick } = props;

    return (
        <MantineButton
            id={id}
            type={type}
            name={name}
            value={value}
            disabled={disabled}
            variant="default"
            size="md"
            fullWidth
            justify="space-between"
            leftSection={icon === undefined ? undefined : <Icon name={icon} size={24} />}
            rightSection={<Icon name="chevronRight" />}
            classNames={{ root: "kc-button kc-choice", label: "kc-button__label kc-choice__label" }}
            onClick={onClick}
        >
            <Text span fw="bold" inherit>
                {title}
            </Text>
            {description !== undefined && (
                <Text span size="sm" c={disabled === true ? undefined : "dimmed"}>
                    {description}
                </Text>
            )}
        </MantineButton>
    );
}
