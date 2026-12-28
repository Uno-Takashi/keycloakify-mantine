/**
 * Signing out of the applications that need a request from the browser
 * (frontchannel-logout.ftl): each one is called in a hidden frame, then the user goes on.
 */
import { useEffect, useState } from "react";
import { ItemList, LinkButton, Stack, Text } from "../ui";
import type { PageProps } from "./PageProps";

export default function FrontchannelLogout(props: PageProps<"frontchannel-logout.ftl">) {
    const { kcContext, i18n, Template } = props;

    const { logout } = kcContext;

    const { msg, msgStr } = i18n;

    const [iframeLoadCount, setIframeLoadCount] = useState(0);

    const { logoutRedirectUri } = logout;
    const clientCount = logout.clients.length;

    // Go on as soon as every application has answered.
    useEffect(() => {
        if (!logoutRedirectUri) {
            return;
        }

        if (iframeLoadCount !== clientCount) {
            return;
        }

        window.location.replace(logoutRedirectUri);
    }, [iframeLoadCount, clientCount, logoutRedirectUri]);

    return (
        <Template
            kcContext={kcContext}
            i18n={i18n}
            documentTitle={msgStr("frontchannel-logout.title")}
            headerNode={msg("frontchannel-logout.title")}
        >
            <Stack>
                <Text as="p">{msg("frontchannel-logout.message")}</Text>
                <ItemList
                    items={logout.clients.map(client => ({
                        key: client.name,
                        content: (
                            <>
                                {client.name}
                                {/* oxlint-disable-next-line react/iframe-missing-sandbox -- the application's logout page must run its script and reach its own cookies and storage to end its session */}
                                <iframe
                                    src={client.frontChannelLogoutUrl}
                                    title={client.name}
                                    hidden
                                    onLoad={() => {
                                        setIframeLoadCount(count => count + 1);
                                    }}
                                />
                            </>
                        )
                    }))}
                />
                {logoutRedirectUri !== undefined && (
                    <LinkButton id="continue" href={logoutRedirectUri} variant="primary" block>
                        {msg("doContinue")}
                    </LinkButton>
                )}
            </Stack>
        </Template>
    );
}
