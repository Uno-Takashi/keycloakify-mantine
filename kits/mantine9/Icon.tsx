import {
    IconArrowBackUp,
    IconBuilding,
    IconCheck,
    IconChevronRight,
    IconCopy,
    IconDeviceLaptop,
    IconDeviceMobile,
    IconDownload,
    IconExternalLink,
    IconEye,
    IconEyeOff,
    IconKey,
    IconLock,
    IconMail,
    IconMoon,
    IconPrinter,
    IconShieldCheck,
    IconSun,
    IconUser,
    IconWorld,
    IconX
} from "@tabler/icons-react";
import type { TablerIcon } from "@tabler/icons-react";
import type { IconName, IconProps } from "../../src/login/ui-contract";

const icons: Record<IconName, TablerIcon> = {
    check: IconCheck,
    chevronRight: IconChevronRight,
    close: IconX,
    copy: IconCopy,
    device: IconDeviceLaptop,
    download: IconDownload,
    external: IconExternalLink,
    eye: IconEye,
    eyeOff: IconEyeOff,
    globe: IconWorld,
    key: IconKey,
    lock: IconLock,
    mail: IconMail,
    moon: IconMoon,
    organization: IconBuilding,
    phone: IconDeviceMobile,
    print: IconPrinter,
    restart: IconArrowBackUp,
    shield: IconShieldCheck,
    sun: IconSun,
    user: IconUser
};

/** Icons that point forward: Mantine's `mantine-rotate-rtl` class turns them in right-to-left pages. */
const directional = new Set<IconName>(["chevronRight"]);

/**
 * Icons are decoration: the text or the accessible name beside them carries the meaning.
 *
 * Tabler's icons are drawn on a 24 px grid with a thin stroke; at the size of the text they
 * look smaller than the letters, so the default is a little larger than `1em`.
 */
export function Icon(props: IconProps) {
    const { name, size } = props;

    const Tabler = icons[name];

    return (
        <Tabler
            aria-hidden
            size={size ?? "1.25em"}
            stroke={1.75}
            className={directional.has(name) ? "kc-icon mantine-rotate-rtl" : "kc-icon"}
        />
    );
}
