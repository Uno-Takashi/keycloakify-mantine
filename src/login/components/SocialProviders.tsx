import { kcSanitize } from "keycloakify/lib/kcSanitize";
import type { I18n } from "../i18n";
import { Divider, LinkButton, Stack } from "../ui";
import { BrandIcon, hasBrandIcon } from "./BrandIcon";

type Provider = {
    alias: string;
    providerId: string;
    displayName: string;
    loginUrl: string;
};

/** The "or sign in with" list under a login form. */
export function SocialProviders(props: { providers: Provider[] | undefined; i18n: I18n }) {
    const { providers, i18n } = props;

    const { msg } = i18n;

    if (providers === undefined || providers.length === 0) {
        return null;
    }

    return (
        <Stack id="kc-social-providers" gap="sm">
            <Divider>{msg("identity-provider-login-label")}</Divider>
            <Stack as="ul" gap="sm">
                {providers.map(provider => (
                    <li key={provider.alias}>
                        <LinkButton
                            id={`social-${provider.alias}`}
                            href={provider.loginUrl}
                            block
                            iconNode={hasBrandIcon(provider) ? <BrandIcon provider={provider} /> : undefined}
                        >
                            <span dangerouslySetInnerHTML={{ __html: kcSanitize(provider.displayName) }} />
                        </LinkButton>
                    </li>
                ))}
            </Stack>
        </Stack>
    );
}
