const NOTION_TOKEN = process.env.NOTION_TOKEN;
const BASE_URL = "https://api.notion.com/v1";

console.log("Testing Notion API connectivity...");

if (!NOTION_TOKEN) {
    console.error("Error: NOTION_TOKEN is missing from environment");
    process.exit(1);
}

async function testFetch() {
    try {
        console.log(`Fetching from ${BASE_URL}/users/me ...`);
        const start = Date.now();
        const response = await fetch(`${BASE_URL}/users/me`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${NOTION_TOKEN}`,
                "Notion-Version": "2022-06-28",
            },
        });
        const duration = Date.now() - start;
        console.log(`Response status: ${response.status} in ${duration}ms`);

        if (!response.ok) {
            console.log("Response text:", await response.text());
        } else {
            const data = await response.json();
            console.log("Success! Authenticated as:", (data as any).bot?.owner?.type === "user" ? "User Bot" : "Integration Bot");
        }
    } catch (error) {
        console.error("Fetch failed:", error);
    }
}

testFetch();
