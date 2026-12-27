import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
    DEFAULT_FEED_IMAGE,
    DEFAULT_REPORT_IMAGE,
    escapeHtml,
    formatDate,
    matchesKeyword,
    pickImage,
} from "../lib/format.mjs";

describe("formatDate", () => {
    it("formats a fixed ISO date in en-us short format", () => {
        assert.equal(formatDate("2026-06-15T12:00:00Z"), "Jun 15, 2026");
    });

    it("returns an empty string for invalid dates", () => {
        assert.equal(formatDate("not-a-date"), "");
    });
});

describe("matchesKeyword", () => {
    const item = { categories: ["Bug-Bounty", "Web Security", "XSS"] };

    it("matches case-insensitively against categories", () => {
        assert.equal(matchesKeyword(item, "web"), true);
        assert.equal(matchesKeyword(item, "XSS"), true);
        assert.equal(matchesKeyword(item, "bounty"), true);
    });

    it("returns false when no category matches", () => {
        assert.equal(matchesKeyword(item, "mobile"), false);
    });

    it("returns true for an empty or whitespace-only keyword", () => {
        assert.equal(matchesKeyword(item, ""), true);
        assert.equal(matchesKeyword(item, "   "), true);
        assert.equal(matchesKeyword({}, ""), true);
    });

    it("returns false when categories are missing or empty", () => {
        assert.equal(matchesKeyword({}, "xss"), false);
        assert.equal(matchesKeyword({ categories: [] }, "xss"), false);
    });
});

describe("escapeHtml", () => {
    it("escapes <, >, &, double quotes, and single quotes", () => {
        assert.equal(
            escapeHtml(`<a href="x" title='y'>a & b</a>`),
            "&lt;a href=&quot;x&quot; title=&#39;y&#39;&gt;a &amp; b&lt;/a&gt;",
        );
    });

    it("handles null, undefined, and numbers", () => {
        assert.equal(escapeHtml(null), "");
        assert.equal(escapeHtml(undefined), "");
        assert.equal(escapeHtml(42), "42");
    });
});

describe("pickImage", () => {
    it("prefers enclosure.link when present", () => {
        assert.equal(
            pickImage({
                enclosure: { link: "https://example.com/enclosure.png" },
                description: '<img src="https://example.com/desc.png">',
            }),
            "https://example.com/enclosure.png",
        );
    });

    it("extracts the first img src from description when enclosure is missing", () => {
        assert.equal(
            pickImage({
                description: '<p>hi</p><img alt="pic" src="https://example.com/desc.png">',
            }),
            "https://example.com/desc.png",
        );
    });

    it("falls back to the default feed image or a provided fallback", () => {
        assert.equal(pickImage({}), DEFAULT_FEED_IMAGE);
        assert.equal(pickImage({}, DEFAULT_REPORT_IMAGE), DEFAULT_REPORT_IMAGE);
    });
});
