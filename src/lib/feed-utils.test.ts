import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import {
  formatTimeAgo,
  extractDomain,
  formatNumber,
  pluralize,
  getItemUrl,
  getUserUrl,
} from "./feed-utils";

describe("formatTimeAgo", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2024-01-15T12:00:00Z"));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("returns empty string for undefined timestamp", () => {
    expect(formatTimeAgo(undefined)).toBe("");
  });

  it("returns 'just now' for timestamps less than 60 seconds ago", () => {
    const now = Math.floor(Date.now() / 1000);
    expect(formatTimeAgo(now - 30)).toBe("just now");
  });

  it("returns minutes ago for timestamps less than 60 minutes ago", () => {
    const now = Math.floor(Date.now() / 1000);
    expect(formatTimeAgo(now - 60)).toBe("1 minute ago");
    expect(formatTimeAgo(now - 120)).toBe("2 minutes ago");
    expect(formatTimeAgo(now - 3540)).toBe("59 minutes ago");
  });

  it("returns hours ago for timestamps less than 24 hours ago", () => {
    const now = Math.floor(Date.now() / 1000);
    expect(formatTimeAgo(now - 3600)).toBe("1 hour ago");
    expect(formatTimeAgo(now - 7200)).toBe("2 hours ago");
    expect(formatTimeAgo(now - 82800)).toBe("23 hours ago");
  });

  it("returns days ago for timestamps less than 30 days ago", () => {
    const now = Math.floor(Date.now() / 1000);
    expect(formatTimeAgo(now - 86400)).toBe("1 day ago");
    expect(formatTimeAgo(now - 172800)).toBe("2 days ago");
    expect(formatTimeAgo(now - 2505600)).toBe("29 days ago");
  });

  it("returns months ago for timestamps less than 12 months ago", () => {
    const now = Math.floor(Date.now() / 1000);
    expect(formatTimeAgo(now - 2592000)).toBe("1 month ago");
    expect(formatTimeAgo(now - 5184000)).toBe("2 months ago");
  });

  it("returns years ago for timestamps more than 12 months ago", () => {
    const now = Math.floor(Date.now() / 1000);
    expect(formatTimeAgo(now - 31536000)).toBe("1 year ago");
    expect(formatTimeAgo(now - 63072000)).toBe("2 years ago");
  });
});

describe("extractDomain", () => {
  it("returns empty string for undefined url", () => {
    expect(extractDomain(undefined)).toBe("");
  });

  it("returns empty string for invalid url", () => {
    expect(extractDomain("not-a-url")).toBe("");
    expect(extractDomain("")).toBe("");
  });

  it("extracts domain from valid url", () => {
    expect(extractDomain("https://example.com/path")).toBe("example.com");
    expect(extractDomain("http://example.org")).toBe("example.org");
  });

  it("removes www prefix from domain", () => {
    expect(extractDomain("https://www.example.com/path")).toBe("example.com");
  });

  it("handles subdomains correctly", () => {
    expect(extractDomain("https://blog.example.com")).toBe("blog.example.com");
    expect(extractDomain("https://www.blog.example.com")).toBe(
      "blog.example.com"
    );
  });
});

describe("formatNumber", () => {
  it("returns '0' for undefined or null", () => {
    expect(formatNumber(undefined)).toBe("0");
  });

  it("returns number as string for numbers less than 1000", () => {
    expect(formatNumber(0)).toBe("0");
    expect(formatNumber(1)).toBe("1");
    expect(formatNumber(999)).toBe("999");
  });

  it("formats thousands with K suffix", () => {
    expect(formatNumber(1000)).toBe("1.0K");
    expect(formatNumber(1500)).toBe("1.5K");
    expect(formatNumber(999999)).toBe("1000.0K");
  });

  it("formats millions with M suffix", () => {
    expect(formatNumber(1000000)).toBe("1.0M");
    expect(formatNumber(1500000)).toBe("1.5M");
    expect(formatNumber(10000000)).toBe("10.0M");
  });
});

describe("pluralize", () => {
  it("returns singular form for count of 1", () => {
    expect(pluralize(1, "point")).toBe("point");
    expect(pluralize(1, "comment")).toBe("comment");
  });

  it("returns plural form for count other than 1", () => {
    expect(pluralize(0, "point")).toBe("points");
    expect(pluralize(2, "comment")).toBe("comments");
    expect(pluralize(100, "story")).toBe("storys");
  });

  it("uses custom plural form when provided", () => {
    expect(pluralize(0, "story", "stories")).toBe("stories");
    expect(pluralize(2, "story", "stories")).toBe("stories");
  });
});

describe("getItemUrl", () => {
  it("returns correct Hacker News item URL", () => {
    expect(getItemUrl(12345)).toBe(
      "https://news.ycombinator.com/item?id=12345"
    );
    expect(getItemUrl(1)).toBe("https://news.ycombinator.com/item?id=1");
  });
});

describe("getUserUrl", () => {
  it("returns correct Hacker News user URL", () => {
    expect(getUserUrl("testuser")).toBe(
      "https://news.ycombinator.com/user?id=testuser"
    );
    expect(getUserUrl("pg")).toBe("https://news.ycombinator.com/user?id=pg");
  });
});
