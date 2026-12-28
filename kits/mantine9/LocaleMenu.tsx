import { Button, Menu } from "@mantine/core";
import type { LocaleMenuProps } from "../../src/login/ui-contract";
import { Icon } from "./Icon";

/** The id of the menu is the id Mantine gives the button that opens it. */
const triggerId = "kc-current-locale-link";

export function LocaleMenu(props: LocaleMenuProps) {
    const { label, current, languages } = props;

    return (
        // `hideDetached` hides the menu while its button is out of sight. Nothing scrolls the
        // toolbar away under an open menu, and where there is no layout at all (jsdom, in the
        // unit tests) every button counts as out of sight.
        <Menu id={triggerId} position="bottom-end" shadow="md" hideDetached={false}>
            <Menu.Target>
                <Button
                    type="button"
                    variant="default"
                    leftSection={<Icon name="globe" size={18} />}
                    aria-label={`${label}: ${current.label}`}
                >
                    {current.label}
                </Button>
            </Menu.Target>
            <Menu.Dropdown mah="60vh" style={{ overflowY: "auto" }}>
                {languages.map(({ languageTag, label: languageLabel, href }, index) => {
                    const isCurrent = languageTag === current.languageTag;

                    return (
                        <Menu.Item
                            key={languageTag}
                            component="a"
                            id={`language-${index + 1}`}
                            href={href}
                            lang={languageTag}
                            aria-current={isCurrent ? "true" : undefined}
                            rightSection={isCurrent ? <Icon name="check" size={16} /> : undefined}
                        >
                            {languageLabel}
                        </Menu.Item>
                    );
                })}
            </Menu.Dropdown>
        </Menu>
    );
}
