/**
 * Setting up an authenticator app (login-config-totp.ftl): the account must, or asks to,
 * add a one-time code as second factor.
 */
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import { Button, Checkbox, CodeBlock, Field, ItemList, Link, Stack, Text, TextInput } from "../ui";
import type { PageProps } from "./PageProps";

export default function LoginConfigTotp(props: PageProps<"login-config-totp.ftl">) {
    const { kcContext, i18n, Template } = props;

    const { url, isAppInitiatedAction, totp, mode, messagesPerField } = kcContext;

    const { msg, advancedMsg } = i18n;

    return (
        <Template
            kcContext={kcContext}
            i18n={i18n}
            headerNode={msg("loginTotpTitle")}
            displayMessage={!messagesPerField.existsError("totp", "userLabel")}
        >
            <Stack>
                <ItemList
                    ordered
                    id="kc-totp-settings"
                    items={[
                        {
                            key: "install",
                            content: (
                                <Stack gap="sm">
                                    <Text as="p">{msg("loginTotpStep1")}</Text>
                                    <ItemList
                                        id="kc-totp-supported-apps"
                                        items={totp.supportedApplications.map(app => ({
                                            key: app,
                                            content: advancedMsg(app)
                                        }))}
                                    />
                                </Stack>
                            )
                        },
                        ...(mode === "manual"
                            ? [
                                  {
                                      key: "key",
                                      content: (
                                          <Stack gap="sm">
                                              <Text as="p">{msg("loginTotpManualStep2")}</Text>
                                              <CodeBlock id="kc-totp-secret-key">
                                                  {totp.totpSecretEncoded}
                                              </CodeBlock>
                                              <Text as="p">
                                                  <Link href={totp.qrUrl} id="mode-barcode">
                                                      {msg("loginTotpScanBarcode")}
                                                  </Link>
                                              </Text>
                                          </Stack>
                                      )
                                  },
                                  {
                                      key: "policy",
                                      content: (
                                          <Stack gap="sm">
                                              <Text as="p">{msg("loginTotpManualStep3")}</Text>
                                              <ItemList
                                                  items={[
                                                      {
                                                          key: "type",
                                                          id: "kc-totp-type",
                                                          content: (
                                                              <>
                                                                  {msg("loginTotpType")}:{" "}
                                                                  {msg(`loginTotp.${totp.policy.type}`)}
                                                              </>
                                                          )
                                                      },
                                                      {
                                                          key: "algorithm",
                                                          id: "kc-totp-algorithm",
                                                          content: (
                                                              <>
                                                                  {msg("loginTotpAlgorithm")}:{" "}
                                                                  {totp.policy.getAlgorithmKey()}
                                                              </>
                                                          )
                                                      },
                                                      {
                                                          key: "digits",
                                                          id: "kc-totp-digits",
                                                          content: (
                                                              <>
                                                                  {msg("loginTotpDigits")}:{" "}
                                                                  {totp.policy.digits}
                                                              </>
                                                          )
                                                      },
                                                      totp.policy.type === "totp"
                                                          ? {
                                                                key: "period",
                                                                id: "kc-totp-period",
                                                                content: (
                                                                    <>
                                                                        {msg("loginTotpInterval")}:{" "}
                                                                        {totp.policy.period}
                                                                    </>
                                                                )
                                                            }
                                                          : {
                                                                key: "counter",
                                                                id: "kc-totp-counter",
                                                                content: (
                                                                    <>
                                                                        {msg("loginTotpCounter")}:{" "}
                                                                        {totp.policy.initialCounter}
                                                                    </>
                                                                )
                                                            }
                                                  ]}
                                              />
                                          </Stack>
                                      )
                                  }
                              ]
                            : [
                                  {
                                      key: "scan",
                                      content: (
                                          <Stack gap="sm" align="start">
                                              <Text as="p">{msg("loginTotpStep2")}</Text>
                                              <img
                                                  id="kc-totp-secret-qr-code"
                                                  src={`data:image/png;base64, ${totp.totpSecretQrCode}`}
                                                  alt="Figure: Barcode"
                                              />
                                              <Text as="p">
                                                  <Link href={totp.manualUrl} id="mode-manual">
                                                      {msg("loginTotpUnableToScan")}
                                                  </Link>
                                              </Text>
                                          </Stack>
                                      )
                                  }
                              ]),
                        {
                            key: "confirm",
                            content: (
                                <Stack gap="sm">
                                    <Text as="p">{msg("loginTotpStep3")}</Text>
                                    <Text as="p">{msg("loginTotpStep3DeviceName")}</Text>
                                </Stack>
                            )
                        }
                    ]}
                />
                <form action={url.loginAction} id="kc-totp-settings-form" method="post">
                    <Stack>
                        <Field
                            htmlFor="totp"
                            label={msg("authenticatorCode")}
                            required
                            error={
                                messagesPerField.existsError("totp") ? (
                                    <span
                                        dangerouslySetInnerHTML={{
                                            __html: kcSanitize(messagesPerField.get("totp"))
                                        }}
                                    />
                                ) : undefined
                            }
                            errorId="input-error-otp-code"
                        >
                            <TextInput
                                type="text"
                                id="totp"
                                name="totp"
                                autoComplete="off"
                                inputMode="numeric"
                                invalid={messagesPerField.existsError("totp")}
                            />
                        </Field>
                        <input type="hidden" id="totpSecret" name="totpSecret" value={totp.totpSecret} />
                        {mode && <input type="hidden" id="mode" value={mode} />}
                        <Field
                            htmlFor="userLabel"
                            label={msg("loginTotpDeviceName")}
                            required={totp.otpCredentials.length >= 1}
                            error={
                                messagesPerField.existsError("userLabel") ? (
                                    <span
                                        dangerouslySetInnerHTML={{
                                            __html: kcSanitize(messagesPerField.get("userLabel"))
                                        }}
                                    />
                                ) : undefined
                            }
                            errorId="input-error-otp-label"
                        >
                            <TextInput
                                type="text"
                                id="userLabel"
                                name="userLabel"
                                autoComplete="off"
                                invalid={messagesPerField.existsError("userLabel")}
                            />
                        </Field>
                        <div id="kc-form-options">
                            <Checkbox id="logout-sessions" name="logout-sessions" value="on">
                                {msg("logoutOtherSessions")}
                            </Checkbox>
                        </div>
                        <Stack gap="sm">
                            <Button type="submit" variant="primary" block id="saveTOTPBtn">
                                {msg("doSubmit")}
                            </Button>
                            {isAppInitiatedAction && (
                                <Button
                                    type="submit"
                                    variant="default"
                                    block
                                    id="cancelTOTPBtn"
                                    name="cancel-aia"
                                    value="true"
                                >
                                    {msg("doCancel")}
                                </Button>
                            )}
                        </Stack>
                    </Stack>
                </form>
            </Stack>
        </Template>
    );
}
