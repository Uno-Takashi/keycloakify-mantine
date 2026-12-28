import type { JSX, ReactNode } from "react";
import type { I18n } from "./i18n";
import type { KcContext } from "./KcContext";

export type TemplateProps = {
    kcContext: KcContext;
    i18n: I18n;
    /** The title of the page, shown at the top of the card. */
    headerNode: ReactNode;
    children: ReactNode;
    /** Show `infoNode` under the form. */
    displayInfo?: boolean;
    /** Show the message Keycloak sent with the page. Defaults to `true`. */
    displayMessage?: boolean;
    /** Show the note that explains the asterisk of required fields. */
    displayRequiredFields?: boolean;
    socialProvidersNode?: ReactNode;
    infoNode?: ReactNode;
    documentTitle?: string;
};

export type TemplateComponent = (props: TemplateProps) => JSX.Element | null;
