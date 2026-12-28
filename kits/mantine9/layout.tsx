import { Box, Divider as MantineDivider, Flex, Paper } from "@mantine/core";
import type { CardProps, DividerProps, Gap, StackProps } from "../../src/login/ui-contract";

export function Card(props: CardProps) {
    const { children, footer } = props;

    return (
        // Less padding on a phone, where every pixel of the form's width counts.
        <Paper withBorder shadow="sm" p={{ base: "lg", xs: "xl" }}>
            {children}
            {footer !== undefined && footer !== null && (
                <>
                    <MantineDivider my="lg" />
                    <Box ta="center">{footer}</Box>
                </>
            )}
        </Paper>
    );
}

export function Divider(props: DividerProps) {
    const { children } = props;

    return <MantineDivider label={children} labelPosition="center" />;
}

/** Mantine's spacing scale; a number is a size in pixels where the scale has no step. */
const gaps: Record<Gap, string | number> = { none: 0, xs: 4, sm: "xs", md: "md", lg: "xl" };

const alignments = {
    start: "flex-start",
    center: "center",
    end: "flex-end",
    stretch: "stretch",
    baseline: "baseline"
} as const;

const justifications = {
    start: "flex-start",
    center: "center",
    end: "flex-end",
    between: "space-between"
} as const;

export function Stack(props: StackProps) {
    const {
        id,
        as = "div",
        direction = "column",
        gap = "md",
        align,
        justify,
        wrap = false,
        className,
        children
    } = props;

    const isList = as === "ul" || as === "ol";

    return (
        <Flex
            id={id}
            component={as}
            direction={direction}
            gap={gaps[gap]}
            align={align === undefined ? undefined : alignments[align]}
            justify={justify === undefined ? undefined : justifications[justify]}
            wrap={wrap ? "wrap" : "nowrap"}
            className={className}
            {...(isList && { m: 0, p: 0, style: { listStyle: "none" } })}
        >
            {children}
        </Flex>
    );
}
