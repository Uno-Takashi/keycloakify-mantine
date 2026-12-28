/**
 * What a page means to Keycloak and to the scripts and tests around it, independent of how it
 * looks: forms, the values they post, submit buttons, links, ids and texts.
 */

export type FormSignature = {
    id: string;
    action: string;
    method: string;
    /** `name=value`, one entry per value the form would post, sorted. */
    posted: string[];
    /** `name|id|value|enabled or disabled`, sorted. */
    submits: string[];
};

export type PageSignature = {
    forms: FormSignature[];
    /** `href` of every link, sorted, without duplicates. */
    links: string[];
    /** Every `id` of the page, sorted. */
    ids: string[];
    /** Every piece of text, in the order of the page. */
    texts: string[];
};

function isSubmit(element: Element): boolean {
    if (element instanceof HTMLInputElement) {
        return element.type === "submit" || element.type === "image";
    }

    return element instanceof HTMLButtonElement && element.type === "submit";
}

function postedEntries(form: HTMLFormElement): string[] {
    const entries: string[] = [];

    for (const element of form.querySelectorAll("input, select, textarea")) {
        const name = element.getAttribute("name");

        if (name === null || name === "" || isSubmit(element)) {
            continue;
        }

        if (element instanceof HTMLSelectElement) {
            const selected = [...element.selectedOptions].map(option => option.value);

            // A single select always posts one value, a multiple one posts each chosen value.
            for (const value of element.multiple ? selected : [selected[0] ?? ""]) {
                entries.push(`${name}=${value}`);
            }
        } else if (
            element instanceof HTMLInputElement &&
            (element.type === "checkbox" || element.type === "radio")
        ) {
            const value = element.getAttribute("value") ?? "on";

            entries.push(`${name}=${value} (${element.type}, ${element.checked ? "checked" : "unchecked"})`);
        } else if (element instanceof HTMLInputElement && element.type === "password") {
            entries.push(`${name}=(password)`);
        } else if (element instanceof HTMLInputElement || element instanceof HTMLTextAreaElement) {
            entries.push(`${name}=${element.value}`);
        }
    }

    return entries.toSorted();
}

function submitEntries(form: HTMLFormElement, withValues: boolean): string[] {
    return [...form.querySelectorAll("input, button")]
        .filter(isSubmit)
        .map(element => {
            const name = element.getAttribute("name") ?? "";
            // The value of an `<input type="submit">` is its label, not data.
            const value =
                withValues && element instanceof HTMLButtonElement
                    ? (element.getAttribute("value") ?? "")
                    : "";
            const state = (element as HTMLButtonElement | HTMLInputElement).disabled ? "disabled" : "enabled";

            return [name, element.id, value, state].join("|");
        })
        .toSorted();
}

function textsOf(root: Element): string[] {
    const texts: string[] = [];
    const walker = root.ownerDocument.createTreeWalker(root, NodeFilter.SHOW_TEXT);

    for (let node = walker.nextNode(); node !== null; node = walker.nextNode()) {
        const parent = node.parentElement;

        if (parent === null || parent.closest("script, style, select, #kc-locale") !== null) {
            continue;
        }

        const text = (node.textContent ?? "").replaceAll(/\s+/g, " ").trim();

        if (text !== "") {
            texts.push(text);
        }
    }

    // The label of an `<input type="submit">` is its value.
    for (const input of root.querySelectorAll<HTMLInputElement>(
        'input[type="submit"], input[type="button"]'
    )) {
        if (input.value.trim() !== "") {
            texts.push(input.value.trim());
        }
    }

    return texts;
}

export function describePage(root: Element, options: { withSubmitValues: boolean }): PageSignature {
    return {
        forms: [...root.querySelectorAll("form")].map(form => ({
            id: form.id,
            action: form.getAttribute("action") ?? "",
            method: (form.getAttribute("method") ?? "get").toLowerCase(),
            posted: postedEntries(form),
            submits: submitEntries(form, options.withSubmitValues)
        })),
        links: [
            ...new Set(
                [...root.querySelectorAll("a[href]")]
                    // The language menu is compared by its own test: it is closed until it is used.
                    .filter(link => link.closest("#kc-locale") === null)
                    .map(link => link.getAttribute("href") ?? "")
                    .filter(href => href !== "" && href !== "#")
            )
        ].toSorted(),
        ids: [...new Set([...root.querySelectorAll("[id]")].map(element => element.id))].toSorted(),
        texts: textsOf(root)
    };
}
