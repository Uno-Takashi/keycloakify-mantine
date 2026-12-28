/**
 * The stories of `src/login/pages`, as data: one mocked `kcContext` per story.
 * Storybook itself is not needed to read them.
 */
import type { ReactElement } from "react";
import type { KcContext } from "../../../src/login/KcContext";
import { getKcContextMock } from "../../../src/login/KcPageStory";

type StoryModule = {
    default: { title: string };
    [name: string]: unknown;
};

export type StoryCase = {
    /** For example `login-otp.ftl`. */
    pageId: KcContext["pageId"];
    /** For example `MultipleOtpCredentials`. */
    name: string;
    getKcContext: () => KcContext;
};

const modules = import.meta.glob<StoryModule>("../../../src/login/pages/*.stories.tsx", { eager: true });

function isStory(value: unknown): value is { render?: () => ReactElement<{ kcContext?: unknown }> } {
    return typeof value === "object" && value !== null;
}

export const storyCases: StoryCase[] = Object.values(modules).flatMap(module => {
    const pageId = module.default.title.split("/").at(-1) as KcContext["pageId"];

    return Object.entries(module).flatMap(([name, story]) => {
        if (name === "default" || !isStory(story)) {
            return [];
        }

        return [
            {
                pageId,
                name,
                getKcContext: () =>
                    getKcContextMock({
                        pageId,
                        overrides: story.render?.().props.kcContext as never
                    })
            }
        ];
    });
});
