/** Languages Keycloak ships that are written from right to left. */
const rtlLanguages = new Set(["ar", "fa", "he", "ur"]);

/**
 * Keycloak says whether the language is written from right to left since version 26.
 * For older versions the language itself decides.
 */
export function readDirection(
    locale: { currentLanguageTag: string; rtl?: boolean } | undefined
): "ltr" | "rtl" {
    if (locale === undefined) {
        return "ltr";
    }

    const language = locale.currentLanguageTag.toLowerCase().split("-")[0] ?? "";

    return (locale.rtl ?? rtlLanguages.has(language)) ? "rtl" : "ltr";
}
