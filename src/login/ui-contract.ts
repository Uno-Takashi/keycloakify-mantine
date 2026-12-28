/**
 * The contract between the pages and the component library.
 *
 * Pages, the template and the user profile form only import from `#ui`, a folder in `kits/`, and it must export
 * one component for every key of `UiKit`. Nothing outside `kits/` imports the component library,
 * so the same pages work with any library that implements this contract.
 */
import type {
    ChangeEventHandler,
    FocusEventHandler,
    HTMLInputTypeAttribute,
    JSX,
    MouseEventHandler,
    ReactNode
} from "react";

export type ColorScheme = "light" | "dark";

export type Tone = "success" | "info" | "warning" | "error";

export type Gap = "none" | "xs" | "sm" | "md" | "lg";

/** Settings an administrator can change without rebuilding the theme. See `settings.ts`. */
export type ThemeSettings = {
    /** A CSS colour, or `undefined` for the library's own primary colour. */
    primaryColor: string | undefined;
    /**
     * Corner radius of buttons and fields in pixels, or `undefined` for the library's own.
     * A library with a scale of radii derives the others from it.
     */
    radius: number | undefined;
    logoUrl: string | undefined;
    /** Logo for the dark scheme. Falls back to `logoUrl`. */
    logoDarkUrl: string | undefined;
    layout: "center" | "split";
    /** Picture beside the form in the `split` layout. */
    sideImageUrl: string | undefined;
    colorScheme: "auto" | ColorScheme;
};

export type IconName =
    | "check"
    | "chevronRight"
    | "close"
    | "copy"
    | "device"
    | "download"
    | "external"
    | "eye"
    | "eyeOff"
    | "globe"
    | "key"
    | "lock"
    | "mail"
    | "moon"
    | "organization"
    | "phone"
    | "print"
    | "restart"
    | "shield"
    | "sun"
    | "user";

export type DataAttributes = Record<`data-${string}`, string | undefined>;

export type ThemeRootProps = {
    settings: ThemeSettings;
    scheme: ColorScheme;
    direction: "ltr" | "rtl";
    children: ReactNode;
};

/**
 * The outermost element carries `data-kc-page` and paints the background of the page.
 * In the `split` layout the picture is an element with `data-kc-side-image`, hidden from
 * assistive technology and shown on wide screens only.
 */
export type PageShellProps = {
    settings: ThemeSettings;
    scheme: ColorScheme;
    /** Logo or realm name, above the card. */
    brand: ReactNode;
    /** Language menu and scheme switch. */
    toolbar: ReactNode;
    children: ReactNode;
};

export type CardProps = {
    children: ReactNode;
    /** Shown under the card's content, visually set apart (the "no account? register" line). */
    footer?: ReactNode;
};

export type HeadingProps = {
    id?: string;
    level: 1 | 2 | 3;
    children: ReactNode;
};

export type TextProps = {
    id?: string;
    as?: "p" | "span" | "div";
    tone?: "default" | "muted" | Tone;
    size?: "sm" | "md";
    strong?: boolean;
    /** Announce changes to screen readers. */
    live?: boolean;
    className?: string;
    children: ReactNode;
};

/** Rendered with `role="alert"`. */
export type AlertProps = {
    id?: string;
    tone: Tone;
    /** A short heading above the message. */
    title?: ReactNode;
    children: ReactNode;
};

export type ButtonProps = {
    id?: string;
    /** `primary` is the main action of a form; there is one per form at most. */
    variant?: "primary" | "default" | "danger" | "text";
    type?: "submit" | "button" | "reset";
    /** Submitted with the form when this button is the one pressed. */
    name?: string;
    value?: string;
    form?: string;
    /** Submit without the browser's own validation of the fields (a cancel button). */
    formNoValidate?: boolean;
    disabled?: boolean;
    /** Take the full width of the container. */
    block?: boolean;
    icon?: IconName;
    tabIndex?: number;
    autoFocus?: boolean;
    className?: string;
    "aria-label"?: string;
    "aria-controls"?: string;
    data?: DataAttributes;
    onClick?: MouseEventHandler<HTMLElement>;
    children?: ReactNode;
};

/** A link that looks like a button. */
export type LinkButtonProps = {
    id?: string;
    href: string;
    variant?: "primary" | "default" | "text";
    block?: boolean;
    /** Any node: brand marks of identity providers are not part of `IconName`. */
    iconNode?: ReactNode;
    tabIndex?: number;
    children: ReactNode;
};

export type LinkProps = {
    id?: string;
    href: string;
    tabIndex?: number;
    /** Open in a new tab. */
    external?: boolean;
    "aria-label"?: string;
    onClick?: MouseEventHandler<HTMLAnchorElement>;
    children: ReactNode;
};

/**
 * A label, its control, and the texts that belong to it.
 *
 * Without `htmlFor` but with a `label`, the field is a group of controls (radio buttons,
 * checkboxes, several values of one attribute): it has the role `group` and the label names it.
 */
export type FieldProps = {
    /** `id` of the control, for the label. Leave out for a group of controls. */
    htmlFor?: string;
    label?: ReactNode;
    required?: boolean;
    /** Error text. The field is drawn as invalid when set. */
    error?: ReactNode;
    /** `id` of the error element. Keycloak's scripts and tests look for `input-error-...`. */
    errorId?: string;
    helpBefore?: ReactNode;
    helpBeforeId?: string;
    helpAfter?: ReactNode;
    helpAfterId?: string;
    /** Keep the controls in the form without showing them. */
    hidden?: boolean;
    children: ReactNode;
};

type NativeInputProps = {
    id?: string;
    name?: string;
    value?: string;
    defaultValue?: string;
    autoComplete?: string;
    autoFocus?: boolean;
    disabled?: boolean;
    readOnly?: boolean;
    required?: boolean;
    placeholder?: string;
    tabIndex?: number;
    maxLength?: number;
    /** Draw the control as invalid and set `aria-invalid`. */
    invalid?: boolean;
    "aria-describedby"?: string;
    "aria-label"?: string;
    data?: DataAttributes;
};

export type TextInputProps = NativeInputProps & {
    type?: HTMLInputTypeAttribute;
    inputMode?: "text" | "numeric" | "decimal" | "tel" | "email" | "url" | "search";
    pattern?: string;
    size?: number;
    minLength?: number;
    max?: string | number;
    min?: string | number;
    step?: string | number;
    dir?: "ltr" | "rtl" | "auto";
    onChange?: ChangeEventHandler<HTMLInputElement>;
    onBlur?: FocusEventHandler<HTMLInputElement>;
};

export type PasswordInputProps = NativeInputProps & {
    /** Accessible names of the button that shows or hides the password. */
    showLabel: string;
    hideLabel: string;
    /** `tabIndex` of the show/hide button. */
    toggleTabIndex?: number;
    onChange?: ChangeEventHandler<HTMLInputElement>;
    onBlur?: FocusEventHandler<HTMLInputElement>;
};

export type TextareaProps = NativeInputProps & {
    cols?: number;
    rows?: number;
    onChange?: ChangeEventHandler<HTMLTextAreaElement>;
    onBlur?: FocusEventHandler<HTMLTextAreaElement>;
};

export type SelectOption = { value: string; label: string };

/**
 * A select whose value is posted with the surrounding form under `name`
 * (one entry per chosen option when `multiple`).
 */
export type SelectProps = {
    id?: string;
    name: string;
    options: SelectOption[];
    multiple?: boolean;
    /** A string, or an array when `multiple`. */
    value: string | string[];
    /** Offer an empty first choice (single selects only). */
    allowEmpty?: boolean;
    disabled?: boolean;
    invalid?: boolean;
    /** Number of visible rows, for libraries that draw a list box. */
    size?: number;
    "aria-describedby"?: string;
    data?: DataAttributes;
    onChange: (value: string | string[]) => void;
    onBlur?: () => void;
};

export type ChoiceInputProps = {
    id?: string;
    name?: string;
    value?: string;
    checked?: boolean;
    defaultChecked?: boolean;
    disabled?: boolean;
    invalid?: boolean;
    tabIndex?: number;
    /** Called with the new state: libraries do not agree on the event they pass. */
    onChange?: (checked: boolean) => void;
    onBlur?: () => void;
    /**
     * The label, clickable together with the box.
     *
     * Radios that share a `name` are one group, as in HTML: choosing one releases the others,
     * also when they are not controlled with `checked`.
     */
    children: ReactNode;
};

export type DividerProps = {
    /** Text in the middle of the line. */
    children?: ReactNode;
};

export type StackProps = {
    id?: string;
    as?: "div" | "ul" | "ol" | "li" | "section" | "nav";
    direction?: "column" | "row";
    gap?: Gap;
    align?: "start" | "center" | "end" | "stretch" | "baseline";
    justify?: "start" | "center" | "end" | "between";
    wrap?: boolean;
    className?: string;
    children: ReactNode;
};

export type IconProps = {
    name: IconName;
    /** Size in pixels. Defaults to the size of the surrounding text. */
    size?: number;
};

export type IconButtonProps = {
    id?: string;
    icon: IconName;
    /** Accessible name, required because there is no text. */
    "aria-label": string;
    "aria-pressed"?: boolean;
    tabIndex?: number;
    onClick?: MouseEventHandler<HTMLElement>;
};

/**
 * The control that opens the menu has the id `kc-current-locale-link`. Inside a `role="menu"`,
 * every language is a `role="menuitem"` that is, or contains, a link with the id
 * `language-1`, `language-2`, ... and the `lang` of the language.
 */
export type LocaleMenuProps = {
    /** Accessible name of the menu ("Languages"). */
    label: string;
    current: { languageTag: string; label: string };
    languages: { languageTag: string; label: string; href: string }[];
};

/** A large button with a title and a description, one of a list of choices. */
export type ChoiceButtonProps = {
    id?: string;
    type?: "submit" | "button";
    name?: string;
    value?: string;
    icon?: IconName;
    disabled?: boolean;
    title: ReactNode;
    description?: ReactNode;
    onClick?: MouseEventHandler<HTMLElement>;
};

export type CodeBlockProps = {
    id?: string;
    children: ReactNode;
};

export type DescriptionListProps = {
    id?: string;
    items: { key: string; term: ReactNode; description: ReactNode; descriptionId?: string }[];
};

export type ItemListProps = {
    id?: string;
    ordered?: boolean;
    /** No bullets or numbers: the items carry their own. */
    plain?: boolean;
    className?: string;
    items: { key: string; id?: string; content: ReactNode }[];
};

export type SpinnerProps = {
    /** Accessible name. */
    label: string;
};

type Component<Props> = (props: Props) => JSX.Element | null;

export type UiKit = {
    ThemeRoot: Component<ThemeRootProps>;
    PageShell: Component<PageShellProps>;
    Card: Component<CardProps>;
    Heading: Component<HeadingProps>;
    Text: Component<TextProps>;
    Alert: Component<AlertProps>;
    Button: Component<ButtonProps>;
    LinkButton: Component<LinkButtonProps>;
    Link: Component<LinkProps>;
    Field: Component<FieldProps>;
    TextInput: Component<TextInputProps>;
    PasswordInput: Component<PasswordInputProps>;
    Textarea: Component<TextareaProps>;
    Select: Component<SelectProps>;
    Checkbox: Component<ChoiceInputProps>;
    Radio: Component<ChoiceInputProps>;
    Divider: Component<DividerProps>;
    Stack: Component<StackProps>;
    Icon: Component<IconProps>;
    IconButton: Component<IconButtonProps>;
    LocaleMenu: Component<LocaleMenuProps>;
    ChoiceButton: Component<ChoiceButtonProps>;
    CodeBlock: Component<CodeBlockProps>;
    DescriptionList: Component<DescriptionListProps>;
    ItemList: Component<ItemListProps>;
    Spinner: Component<SpinnerProps>;
};
