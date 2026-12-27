const imageRegex = /<img[^>]*src=["']([^"']+)["'][^>]*>/i;

export const DEFAULT_FEED_IMAGE =
    "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80";

export const DEFAULT_REPORT_IMAGE =
    "https://placehold.co/600x400/1e1e1e/fff?text=Bug+Bounty+Report";

export function formatDate(value) {
    const parsed = new Date(value);
    if (Number.isNaN(parsed.getTime())) {
        return "";
    }
    return parsed.toLocaleDateString("en-us", {
        year: "numeric",
        month: "short",
        day: "2-digit",
    });
}

export function matchesKeyword(item, keyword = "") {
    const needle = String(keyword ?? "").trim().toLowerCase();
    if (needle === "") {
        return true;
    }
    const categories = Array.isArray(item?.categories) ? item.categories : [];
    return categories.some((category) => String(category).toLowerCase().includes(needle));
}

export function escapeHtml(value) {
    if (value === null || value === undefined) {
        return "";
    }
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

export function pickImage(item, fallback = DEFAULT_FEED_IMAGE) {
    const enclosureLink = item?.enclosure?.link;
    if (typeof enclosureLink === "string" && enclosureLink.length > 0) {
        return enclosureLink;
    }
    const description = typeof item?.description === "string" ? item.description : "";
    const match = description.match(imageRegex);
    return match ? match[1] : fallback;
}
