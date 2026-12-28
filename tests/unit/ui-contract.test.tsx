/**
 * What every implementation of the UI contract must do, whatever the component library:
 * the tests only look at roles, names, ids and what a form posts.
 */
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactNode } from "react";
import { describe, expect, test, vi } from "vitest";
import {
    Alert,
    Button,
    Checkbox,
    ChoiceButton,
    Field,
    ItemList,
    LinkButton,
    LocaleMenu,
    PasswordInput,
    Radio,
    Select,
    TextInput,
    ThemeRoot
} from "../../src/login/ui";
import { readThemeSettings } from "../../src/login/settings";

function renderInTheme(children: ReactNode) {
    return render(
        <ThemeRoot settings={readThemeSettings({})} scheme="light" direction="ltr">
            {children}
        </ThemeRoot>
    );
}

/** What the browser would send for the form, as `name=value` pairs. */
function posted(form: HTMLFormElement, submitter?: HTMLElement): string[] {
    return [...new FormData(form, submitter)].map(([name, value]) => `${name}=${String(value)}`);
}

describe("Button", () => {
    test("posts its name and value when it submits the form, and only then", async () => {
        const onSubmit = vi.fn<(event: SubmitEvent) => void>(event => event.preventDefault());

        renderInTheme(
            <form aria-label="form" ref={form => form?.addEventListener("submit", onSubmit)}>
                <Button type="submit" variant="primary" name="login" id="kc-login">
                    Sign in
                </Button>
                <Button type="submit" name="cancel-aia" value="true" formNoValidate>
                    Cancel
                </Button>
                <Button id="plain">Not a submit button</Button>
            </form>
        );

        const form = screen.getByRole<HTMLFormElement>("form");
        const cancel = screen.getByRole("button", { name: "Cancel" });

        expect(posted(form, cancel)).toEqual(["cancel-aia=true"]);
        expect(posted(form, screen.getByRole("button", { name: "Sign in" }))).toEqual(["login="]);
        expect(cancel).toHaveProperty("formNoValidate", true);

        await userEvent.click(screen.getByRole("button", { name: "Not a submit button" }));
        expect(onSubmit).not.toHaveBeenCalled();

        await userEvent.click(cancel);
        expect(onSubmit).toHaveBeenCalledOnce();
    });

    test("carries data attributes, classes and the disabled state to the button element", () => {
        renderInTheme(
            <Button type="submit" className="g-recaptcha" data={{ "data-sitekey": "key" }} disabled>
                Register
            </Button>
        );

        const button = screen.getByRole("button", { name: "Register" });

        expect(button.tagName).toBe("BUTTON");
        expect(button).toHaveProperty("disabled", true);
        expect(button.classList.contains("g-recaptcha")).toBe(true);
        expect(button.dataset["sitekey"]).toBe("key");
    });

    test("a link button is a link", () => {
        renderInTheme(
            <LinkButton id="social-github" href="/broker/github">
                GitHub
            </LinkButton>
        );

        const link = screen.getByRole("link", { name: "GitHub" });

        expect(link.id).toBe("social-github");
        expect(link.getAttribute("href")).toBe("/broker/github");
    });

    test("a choice button submits its value and can be disabled", () => {
        renderInTheme(
            <form aria-label="form">
                <ChoiceButton
                    name="authenticationExecution"
                    value="otp"
                    title="Authenticator"
                    description="A code"
                />
                <ChoiceButton name="authenticationExecution" value="key" title="Passkey" disabled />
            </form>
        );

        const form = screen.getByRole<HTMLFormElement>("form");

        expect(posted(form, screen.getByRole("button", { name: /Authenticator/ }))).toEqual([
            "authenticationExecution=otp"
        ]);
        expect(screen.getByRole("button", { name: /Passkey/ })).toHaveProperty("disabled", true);
    });
});

describe("Field and inputs", () => {
    test("the label names the control, and the error is announced under the given id", () => {
        renderInTheme(
            <Field
                htmlFor="username"
                label="Username"
                required
                error="Invalid username"
                errorId="input-error"
            >
                <TextInput
                    id="username"
                    name="username"
                    defaultValue="alice"
                    invalid
                    autoComplete="username"
                />
            </Field>
        );

        const input = screen.getByLabelText<HTMLInputElement>(/Username/);

        expect(input.id).toBe("username");
        expect(input.name).toBe("username");
        expect(input.value).toBe("alice");
        expect(input.getAttribute("aria-invalid")).toBe("true");
        expect(input.getAttribute("autocomplete")).toBe("username");

        const error = document.querySelector("#input-error");

        expect(error?.textContent).toBe("Invalid username");
        expect(error?.getAttribute("aria-live")).toBe("polite");
    });

    test("a field without a control of its own is a group named by its label", () => {
        renderInTheme(
            <Field label="Favourite pet" required>
                <Radio id="pet-cat" name="pet" value="cat">
                    Cat
                </Radio>
                <Radio id="pet-dog" name="pet" value="dog">
                    Dog
                </Radio>
            </Field>
        );

        const group = screen.getByRole("group", { name: /Favourite pet/ });

        expect(within(group).getAllByRole("radio")).toHaveLength(2);
    });

    test("a hidden field keeps its control in the form", () => {
        renderInTheme(
            <form aria-label="form">
                <Field htmlFor="secret" label="Secret" hidden>
                    <TextInput id="secret" name="secret" defaultValue="kept" />
                </Field>
            </form>
        );

        expect(document.querySelector("#secret")?.closest("[hidden]")).not.toBeNull();
        expect(posted(screen.getByRole<HTMLFormElement>("form"))).toEqual(["secret=kept"]);
    });

    test("the password can be shown and hidden with a real button that keeps the focus", async () => {
        renderInTheme(
            <Field htmlFor="password" label="Password">
                <PasswordInput
                    id="password"
                    name="password"
                    showLabel="Show password"
                    hideLabel="Hide password"
                />
            </Field>
        );

        const input = screen.getByLabelText<HTMLInputElement>("Password");

        expect(input.type).toBe("password");

        const show = screen.getByRole("button", { name: "Show password" });

        expect(show.getAttribute("aria-controls")).toBe("password");

        show.focus();
        await userEvent.keyboard("{Enter}");

        expect(input.type).toBe("text");
        expect(document.activeElement).toBe(screen.getByRole("button", { name: "Hide password" }));

        await userEvent.keyboard("{Enter}");

        expect(input.type).toBe("password");
        expect(input.name).toBe("password");
    });

    test("a checkbox posts its value when checked and tells the page about changes", async () => {
        const onChange = vi.fn<(checked: boolean) => void>();

        renderInTheme(
            <form aria-label="form">
                <Checkbox id="logout-sessions" name="logout-sessions" value="on" onChange={onChange}>
                    Sign out from other devices
                </Checkbox>
                <Checkbox id="rememberMe" name="rememberMe" defaultChecked>
                    Remember me
                </Checkbox>
            </form>
        );

        const form = screen.getByRole<HTMLFormElement>("form");

        expect(posted(form)).toEqual(["rememberMe=on"]);

        await userEvent.click(screen.getByLabelText("Sign out from other devices"));

        expect(onChange).toHaveBeenCalledWith(true);
        expect(posted(form)).toEqual(["logout-sessions=on", "rememberMe=on"]);
    });

    test("radios that share a name are one group, also when nothing controls them", async () => {
        renderInTheme(
            <form aria-label="form">
                <Radio id="first" name="selectedCredentialId" value="1" defaultChecked>
                    Device 1
                </Radio>
                <Radio id="second" name="selectedCredentialId" value="2">
                    Device 2
                </Radio>
            </form>
        );

        const form = screen.getByRole<HTMLFormElement>("form");

        expect(posted(form)).toEqual(["selectedCredentialId=1"]);

        await userEvent.click(screen.getByLabelText("Device 2"));

        expect(posted(form)).toEqual(["selectedCredentialId=2"]);
        expect(screen.getByLabelText<HTMLInputElement>("Device 1").checked).toBe(false);
        expect(screen.getByLabelText<HTMLInputElement>("Device 2").checked).toBe(true);
    });

    test("a select posts its value under its name: one, several, none", () => {
        const options = [
            { value: "cat", label: "Cat" },
            { value: "dog", label: "Dog" }
        ];

        renderInTheme(
            <form aria-label="form">
                <Select
                    id="one"
                    name="one"
                    options={options}
                    value="dog"
                    allowEmpty
                    onChange={() => undefined}
                />
                <Select
                    id="empty"
                    name="empty"
                    options={options}
                    value=""
                    allowEmpty
                    onChange={() => undefined}
                />
                <Select
                    id="several"
                    name="several"
                    options={options}
                    value={["cat", "dog"]}
                    multiple
                    onChange={() => undefined}
                />
                <Select
                    id="none"
                    name="none"
                    options={options}
                    value={[]}
                    multiple
                    onChange={() => undefined}
                />
                <Select
                    id="off"
                    name="off"
                    options={options}
                    value="cat"
                    disabled
                    onChange={() => undefined}
                />
            </form>
        );

        expect(posted(screen.getByRole<HTMLFormElement>("form"))).toEqual([
            "one=dog",
            "empty=",
            "several=cat",
            "several=dog"
        ]);
    });
});

describe("feedback and lists", () => {
    test("an alert is announced, with its title and its message", () => {
        renderInTheme(
            <Alert tone="warning" title="Careful">
                These codes are shown once.
            </Alert>
        );

        const alert = screen.getByRole("alert");

        expect(alert.textContent).toContain("Careful");
        expect(alert.textContent).toContain("These codes are shown once.");
    });

    test("a list keeps its id, the ids of its items and their order", () => {
        renderInTheme(
            <ItemList
                ordered
                plain
                id="kc-recovery-codes-list"
                items={[
                    { key: "a", id: "first", content: "1: aaaa" },
                    { key: "b", content: "2: bbbb" }
                ]}
            />
        );

        const list = document.querySelector("#kc-recovery-codes-list");

        expect(list?.tagName).toBe("OL");
        expect(
            [...(list?.children ?? [])].map(item => `${item.tagName} ${item.id} ${item.textContent}`)
        ).toEqual(["LI first 1: aaaa", "LI  2: bbbb"]);
    });
});

describe("LocaleMenu", () => {
    test("names the current language and offers the others as links", async () => {
        renderInTheme(
            <LocaleMenu
                label="Languages"
                current={{ languageTag: "en", label: "English" }}
                languages={[
                    { languageTag: "en", label: "English", href: "/login?kc_locale=en" },
                    { languageTag: "ja", label: "日本語", href: "/login?kc_locale=ja" }
                ]}
            />
        );

        const trigger = document.querySelector<HTMLElement>("#kc-current-locale-link");

        expect(trigger).not.toBeNull();
        expect(trigger?.textContent).toContain("English");

        await userEvent.click(trigger as HTMLElement);

        const japanese = within(await screen.findByRole("menu")).getByRole("menuitem", { name: "日本語" });
        const link = japanese.tagName === "A" ? japanese : japanese.querySelector("a");

        expect(link?.getAttribute("href")).toBe("/login?kc_locale=ja");
        expect(link?.getAttribute("lang")).toBe("ja");
        expect(document.querySelector("#language-2")).not.toBeNull();
    });
});
