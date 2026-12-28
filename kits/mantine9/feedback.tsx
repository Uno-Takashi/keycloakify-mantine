import { Alert as MantineAlert, Center, Loader } from "@mantine/core";
import {
    IconAlertTriangle,
    IconCircleCheck,
    IconExclamationCircle,
    IconInfoCircle
} from "@tabler/icons-react";
import type { AlertProps, SpinnerProps, Tone } from "../../src/login/ui-contract";

const tones = {
    success: { color: "green", Icon: IconCircleCheck },
    info: { color: "blue", Icon: IconInfoCircle },
    warning: { color: "yellow", Icon: IconAlertTriangle },
    error: { color: "red", Icon: IconExclamationCircle }
} as const satisfies Record<Tone, unknown>;

/** Mantine's alert has `role="alert"` and names itself after its title. */
export function Alert(props: AlertProps) {
    const { id, tone, title, children } = props;

    const { color, Icon } = tones[tone];

    return (
        <MantineAlert
            id={id}
            color={color}
            title={title}
            icon={<Icon aria-hidden />}
            // The title is drawn in the alert's colour, which is too pale on its tinted
            // background (yellow: 2.7:1). The message already has the colour of the text.
            styles={{ title: { color: "var(--mantine-color-bright)" } }}
        >
            {children}
        </MantineAlert>
    );
}

export function Spinner(props: SpinnerProps) {
    const { label } = props;

    return (
        <Center>
            <output aria-label={label}>
                <Loader />
            </output>
        </Center>
    );
}
