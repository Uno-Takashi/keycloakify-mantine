/**
 * Marks of the identity providers Keycloak knows, drawn in the colour of the text.
 *
 * Keycloak sends Font Awesome class names for them, which only work with the stylesheets of
 * its default theme. The marks here come from Simple Icons (CC0). A provider without a mark
 * in that collection, or one this theme does not know, gets no icon: its name is enough.
 */
import {
    siApple,
    siBitbucket,
    siDiscord,
    siFacebook,
    siGithub,
    siGitlab,
    siGoogle,
    siInstagram,
    siKeycloak,
    siOpenid,
    siPaypal,
    siRedhatopenshift,
    siStackoverflow,
    siX
} from "simple-icons";

const paths: Record<string, string> = {
    apple: siApple.path,
    bitbucket: siBitbucket.path,
    discord: siDiscord.path,
    facebook: siFacebook.path,
    github: siGithub.path,
    gitlab: siGitlab.path,
    google: siGoogle.path,
    instagram: siInstagram.path,
    "keycloak-oidc": siKeycloak.path,
    oidc: siOpenid.path,
    "openshift-v3": siRedhatopenshift.path,
    "openshift-v4": siRedhatopenshift.path,
    paypal: siPaypal.path,
    stackoverflow: siStackoverflow.path,
    twitter: siX.path
};

export function hasBrandIcon(provider: { alias: string; providerId: string }): boolean {
    return (paths[provider.providerId] ?? paths[provider.alias]) !== undefined;
}

export function BrandIcon(props: { provider: { alias: string; providerId: string } }) {
    const { provider } = props;

    const path = paths[provider.providerId] ?? paths[provider.alias];

    if (path === undefined) {
        return null;
    }

    return (
        <svg
            aria-hidden="true"
            focusable="false"
            viewBox="0 0 24 24"
            width="1em"
            height="1em"
            fill="currentColor"
            style={{ flex: "none", verticalAlign: "-0.125em" }}
        >
            <path d={path} />
        </svg>
    );
}
