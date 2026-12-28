import { DataList, List } from "@mantine/core";
import type { DescriptionListProps, ItemListProps } from "../../src/login/ui-contract";

export function DescriptionList(props: DescriptionListProps) {
    const { id, items } = props;

    return (
        // The label above the value: the card is narrow and a value (the name on a certificate)
        // can be one long word.
        <DataList id={id} size="md" orientation="vertical" withDivider>
            {items.map(({ key, term, description, descriptionId }) => (
                <DataList.Item key={key}>
                    <DataList.ItemLabel>{term}</DataList.ItemLabel>
                    <DataList.ItemValue id={descriptionId} style={{ overflowWrap: "anywhere" }}>
                        {description}
                    </DataList.ItemValue>
                </DataList.Item>
            ))}
        </DataList>
    );
}

export function ItemList(props: ItemListProps) {
    const { id, ordered = false, plain = false, className, items } = props;

    return (
        <List
            id={id}
            className={className}
            type={ordered ? "ordered" : "unordered"}
            listStyleType={plain ? "none" : undefined}
            spacing="xs"
        >
            {items.map(({ key, id: itemId, content }) => (
                <List.Item key={key} id={itemId}>
                    {content}
                </List.Item>
            ))}
        </List>
    );
}
