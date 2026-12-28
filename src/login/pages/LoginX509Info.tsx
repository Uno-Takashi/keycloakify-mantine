/**
 * The client certificate Keycloak received (login-x509-info.ftl): shown when signing in with an
 * X.509 certificate, to continue as the user of the certificate or to ignore it.
 */
import { Button, DescriptionList, Stack } from "../ui";
import type { PageProps } from "./PageProps";

export default function LoginX509Info(props: PageProps<"login-x509-info.ftl">) {
    const { kcContext, i18n, Template } = props;

    const { url, x509 } = kcContext;

    const { msg } = i18n;

    return (
        <Template kcContext={kcContext} i18n={i18n} headerNode={msg("doLogIn")}>
            <form id="kc-x509-login-info" action={url.loginAction} method="post">
                <Stack>
                    <DescriptionList
                        items={[
                            {
                                key: "certificate",
                                term: msg("clientCertificate"),
                                description: x509.formData.subjectDN
                                    ? x509.formData.subjectDN
                                    : msg("noCertificate"),
                                descriptionId: "certificate_subjectDN"
                            },
                            ...(x509.formData.isUserEnabled
                                ? [
                                      {
                                          key: "username",
                                          term: msg("doX509Login"),
                                          description: x509.formData.username,
                                          descriptionId: "username"
                                      }
                                  ]
                                : [])
                        ]}
                    />
                    <Stack id="kc-form-buttons" gap="sm">
                        <Button name="login" id="kc-login" type="submit" variant="primary" block>
                            {msg("doContinue")}
                        </Button>
                        {x509.formData.isUserEnabled && (
                            <Button name="cancel" id="kc-cancel" type="submit" variant="default" block>
                                {msg("doIgnore")}
                            </Button>
                        )}
                    </Stack>
                </Stack>
            </form>
        </Template>
    );
}
