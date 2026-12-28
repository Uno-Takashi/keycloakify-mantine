import { Anchor, Code, Text as MantineText, Title } from "@mantine/core";
import type { CodeBlockProps, HeadingProps, LinkProps, TextProps } from "../../src/login/ui-contract";

/** The page is a small card: a first-level heading as large as Mantine's `h1` would not fit. */
const headingSizes = { 1: "h3", 2: "h4", 3: "h5" } as const;

export function Heading(props: HeadingProps) {
    const { id, level, children } = props;

    return (
        <Title id={id} order={level} size={headingSizes[level]} style={{ overflowWrap: "anywhere" }}>
            {children}
        </Title>
    );
}

/** `dimmed`, `error` and `success` are Mantine's variables, with the shades of `theme.ts`. */
const colors = {
    default: undefined,
    info: undefined,
    muted: "dimmed",
    success: "var(--mantine-color-success)",
    warning: "var(--kc-color-warning)",
    error: "var(--mantine-color-error)"
} as const;

export function Text(props: TextProps) {
    const { id, as = "span", tone = "default", size = "md", strong, live, className, children } = props;

    return (
        <MantineText
            id={id}
            component={as}
            className={className}
            c={colors[tone]}
            size={size}
            fw={strong === true ? "bold" : undefined}
            aria-live={live === true ? "polite" : undefined}
        >
            {children}
        </MantineText>
    );
}

export function Link(props: LinkProps) {
    const { id, href, tabIndex, external = false, onClick, children } = props;

    return (
        <Anchor
            id={id}
            href={href}
            // Mantine underlines a link only under the pointer. In a sentence the colour alone
            // must then tell link from text, and in the dark scheme the two are almost equally
            // light (1.5:1, where WCAG asks for 3:1).
            underline="always"
            tabIndex={tabIndex}
            aria-label={props["aria-label"]}
            onClick={onClick}
            {...(external && { target: "_blank", rel: "noopener noreferrer" })}
        >
            {children}
        </Anchor>
    );
}

export function CodeBlock(props: CodeBlockProps) {
    const { id, children } = props;

    return (
        <Code block id={id} className="kc-code" fz="md" p="sm">
            {children}
        </Code>
    );
}
