import type { ExtendKcContext } from "keycloakify/login";
import type { KcEnvName, ThemeName } from "../kc.gen";

export type KcContextExtension = {
    themeName: ThemeName;
    properties: Record<KcEnvName, string>;
    // More properties can be declared here to extend the KcContext.
    // See: https://docs.keycloakify.dev/faq-and-help/some-values-you-need-are-missing-from-in-kccontext
};

export type KcContextExtensionPerPage = Record<never, never>;

export type KcContext = ExtendKcContext<KcContextExtension, KcContextExtensionPerPage>;
