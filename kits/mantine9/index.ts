/**
 * The Mantine implementation of the UI contract (`src/login/ui-contract.ts`).
 * This folder is the only place that imports `@mantine/core` and `@tabler/icons-react`.
 */
import type { UiKit } from "../../src/login/ui-contract";
import { Button, ChoiceButton, IconButton, LinkButton } from "./buttons";
import { Alert, Spinner } from "./feedback";
import { Checkbox, Field, PasswordInput, Radio, Select, Textarea, TextInput } from "./fields";
import { Icon } from "./Icon";
import { Card, Divider, Stack } from "./layout";
import { DescriptionList, ItemList } from "./lists";
import { LocaleMenu } from "./LocaleMenu";
import { PageShell } from "./PageShell";
import { ThemeRoot } from "./ThemeRoot";
import { CodeBlock, Heading, Link, Text } from "./typography";

export {
    Alert,
    Button,
    Card,
    Checkbox,
    ChoiceButton,
    CodeBlock,
    DescriptionList,
    Divider,
    Field,
    Heading,
    Icon,
    IconButton,
    ItemList,
    Link,
    LinkButton,
    LocaleMenu,
    PageShell,
    PasswordInput,
    Radio,
    Select,
    Spinner,
    Stack,
    Text,
    Textarea,
    TextInput,
    ThemeRoot
};

/** Fails to compile when a component is missing or its props differ from the contract. */
export const uiKit: UiKit = {
    Alert,
    Button,
    Card,
    Checkbox,
    ChoiceButton,
    CodeBlock,
    DescriptionList,
    Divider,
    Field,
    Heading,
    Icon,
    IconButton,
    ItemList,
    Link,
    LinkButton,
    LocaleMenu,
    PageShell,
    PasswordInput,
    Radio,
    Select,
    Spinner,
    Stack,
    Text,
    Textarea,
    TextInput,
    ThemeRoot
};
