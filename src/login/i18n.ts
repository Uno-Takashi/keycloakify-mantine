import { i18nBuilder } from "keycloakify/login";
import type { ThemeName } from "../kc.gen";

/**
 * Texts of the theme itself. Everything else comes from Keycloak's own translations.
 * The translations must be written here, inline: Keycloakify reads this file when it builds.
 *
 * @see https://docs.keycloakify.dev/features/i18n
 */
const { useI18n, ofTypeI18n } = i18nBuilder
    .withThemeName<ThemeName>()
    .withCustomTranslations({
        en: {
            colorSchemeSwitchToDark: "Switch to dark mode",
            colorSchemeSwitchToLight: "Switch to light mode"
        },
        ar: {
            colorSchemeSwitchToDark: "التبديل إلى الوضع الداكن",
            colorSchemeSwitchToLight: "التبديل إلى الوضع الفاتح"
        },
        de: {
            colorSchemeSwitchToDark: "Zum dunklen Modus wechseln",
            colorSchemeSwitchToLight: "Zum hellen Modus wechseln"
        },
        es: {
            colorSchemeSwitchToDark: "Cambiar al modo oscuro",
            colorSchemeSwitchToLight: "Cambiar al modo claro"
        },
        fr: {
            colorSchemeSwitchToDark: "Passer au mode sombre",
            colorSchemeSwitchToLight: "Passer au mode clair"
        },
        it: {
            colorSchemeSwitchToDark: "Passa alla modalità scura",
            colorSchemeSwitchToLight: "Passa alla modalità chiara"
        },
        ja: {
            colorSchemeSwitchToDark: "ダークモードに切り替える",
            colorSchemeSwitchToLight: "ライトモードに切り替える"
        },
        nl: {
            colorSchemeSwitchToDark: "Overschakelen naar donkere modus",
            colorSchemeSwitchToLight: "Overschakelen naar lichte modus"
        },
        "pt-BR": {
            colorSchemeSwitchToDark: "Mudar para o modo escuro",
            colorSchemeSwitchToLight: "Mudar para o modo claro"
        },
        ru: {
            colorSchemeSwitchToDark: "Переключить на тёмную тему",
            colorSchemeSwitchToLight: "Переключить на светлую тему"
        },
        "zh-CN": {
            colorSchemeSwitchToDark: "切换到深色模式",
            colorSchemeSwitchToLight: "切换到浅色模式"
        }
    })
    .build();

type I18n = typeof ofTypeI18n;

export { useI18n, type I18n };
