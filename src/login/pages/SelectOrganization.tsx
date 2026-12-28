/**
 * The list of the person's organizations (select-organization.ftl): shown when the account belongs
 * to several organizations and one has to be chosen for this sign-in.
 */
import { useRef, useState } from "react";
import type { MouseEvent } from "react";
import { ChoiceButton, Stack } from "../ui";
import type { PageProps } from "./PageProps";

export default function SelectOrganization(props: PageProps<"select-organization.ftl">) {
    const { kcContext, i18n, Template } = props;

    const { url, user } = kcContext;

    const { msg } = i18n;

    const [isSubmitting, setIsSubmitting] = useState(false);
    const formRef = useRef<HTMLFormElement>(null);
    const organizationInputRef = useRef<HTMLInputElement>(null);

    const onOrganizationClick = (organizationAlias: string) => (event: MouseEvent<HTMLElement>) => {
        event.preventDefault();

        if (!organizationInputRef.current || !formRef.current) {
            return;
        }

        organizationInputRef.current.value = organizationAlias;
        setIsSubmitting(true);

        if (typeof formRef.current.requestSubmit === "function") {
            formRef.current.requestSubmit();
            return;
        }

        formRef.current.submit();
    };

    const organizations = user.organizations ?? [];

    return (
        <Template kcContext={kcContext} i18n={i18n} headerNode={msg("organization.select")}>
            <form ref={formRef} action={url.loginAction} method="post">
                <Stack id="kc-user-organizations">
                    <Stack gap="sm">
                        {organizations.map(({ alias, name }) => (
                            <ChoiceButton
                                key={alias}
                                id={`organization-${alias}`}
                                type="button"
                                icon="organization"
                                disabled={isSubmitting}
                                title={name ?? alias}
                                onClick={onOrganizationClick(alias)}
                            />
                        ))}
                    </Stack>
                </Stack>
                <input ref={organizationInputRef} type="hidden" name="kc.org" />
            </form>
        </Template>
    );
}
