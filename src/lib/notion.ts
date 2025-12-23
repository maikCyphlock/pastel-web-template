import { Client } from "@notionhq/client";

const notion = new Client({
    auth: process.env.NOTION_TOKEN,
});

export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    category: string;
    imageUrl: string;
}

export interface OrderItem {
    productId: string;
    quantity: number;
}

export interface CreateOrderParams {
    customerName: string;
    contact: string;
    items: OrderItem[]; // In Notion we might store this as a text summary or relations
    total: number;
    status?: "Pending" | "Confirmed" | "Completed";
}

export const getProducts = async (): Promise<Product[]> => {
    const databaseId = process.env.NOTION_PRODUCT_DB_ID;

    if (!databaseId) {
        console.error("NOTION_PRODUCT_DB_ID is not defined");
        return [];
    }

    try {
        const response = await notion.databases.query({
            database_id: databaseId,
            filter: {
                property: "Status",
                select: {
                    equals: "Active", // Basic filtering
                },
            },
        });

        return response.results.map((page: any) => {
            // Helper to safely extract properties
            const props = page.properties;

            const name = props.Name?.title?.[0]?.plain_text || "Untitled";
            const description = props.Description?.rich_text?.[0]?.plain_text || "";
            const price = props.Price?.number || 0;
            const category = props.Category?.select?.name || "Uncategorized";

            // Handle Image: files & media (first file)
            const imageFile = props.Image?.files?.[0];
            const imageUrl = imageFile?.file?.url || imageFile?.external?.url || "";

            return {
                id: page.id,
                name,
                description,
                price,
                category,
                imageUrl,
            };
        });
    } catch (error) {
        console.error("Error fetching products from Notion:", error);
        return [];
    }
};

export const createOrder = async (order: CreateOrderParams) => {
    const databaseId = process.env.NOTION_ORDER_DB_ID;

    if (!databaseId) {
        throw new Error("NOTION_ORDER_DB_ID is not defined");
    }

    // Format items for display
    const itemsSummary = order.items
        .map((item) => `Product ID: ${item.productId} x ${item.quantity}`) // In a real app, you'd map IDs to names
        .join("\n");

    try {
        const response = await notion.pages.create({
            parent: { database_id: databaseId },
            properties: {
                "Customer Name": {
                    title: [
                        {
                            text: {
                                content: order.customerName,
                            },
                        },
                    ],
                },
                "Total": {
                    number: order.total,
                },
                "Status": {
                    select: {
                        name: order.status || "Pending",
                    },
                },
                "Contact": {
                    rich_text: [
                        {
                            text: {
                                content: order.contact,
                            },
                        },
                    ],
                },
                "Items": {
                    rich_text: [
                        {
                            text: {
                                content: itemsSummary,
                            },
                        },
                    ],
                },
            },
        });
        return response;
    } catch (error) {
        console.error("Error creating order in Notion:", error);
        throw error;
    }
};
