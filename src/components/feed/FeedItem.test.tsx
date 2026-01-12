import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen } from "~/test/test-utils";
import { FeedItem } from "./FeedItem";
import { type HackerNewsItem, type FeedSettings } from "~/types/feed";

const mockItem: HackerNewsItem = {
  id: 12345,
  type: "story",
  by: "testuser",
  time: Math.floor(Date.now() / 1000) - 3600,
  title: "Test Story Title",
  url: "https://example.com/story",
  score: 100,
  descendants: 50,
};

const mockJobItem: HackerNewsItem = {
  id: 67890,
  type: "job",
  by: "company",
  time: Math.floor(Date.now() / 1000) - 7200,
  title: "Job: Software Engineer",
  url: "https://jobs.example.com/job",
  score: 10,
};

const mockAskItem: HackerNewsItem = {
  id: 11111,
  type: "story",
  by: "asker",
  time: Math.floor(Date.now() / 1000) - 86400,
  title: "Ask HN: What is the best framework?",
  text: "I want to know what framework to use",
  score: 75,
  descendants: 200,
};

describe("FeedItem", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2024-01-15T12:00:00Z"));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("renders story item with all details", () => {
    render(<FeedItem item={mockItem} index={0} />);

    expect(screen.getByText("Test Story Title")).toBeInTheDocument();
    expect(screen.getByText("(example.com)")).toBeInTheDocument();
    expect(screen.getByText("100 points")).toBeInTheDocument();
    expect(screen.getByText("testuser")).toBeInTheDocument();
    expect(screen.getByText("50 comments")).toBeInTheDocument();
  });

  it("renders correct rank number", () => {
    render(<FeedItem item={mockItem} index={4} />);

    expect(screen.getByText("5.")).toBeInTheDocument();
  });

  it("renders job item without comments link", () => {
    render(<FeedItem item={mockJobItem} index={0} />);

    expect(screen.getByText("Job: Software Engineer")).toBeInTheDocument();
    expect(screen.queryByText(/comments/)).not.toBeInTheDocument();
  });

  it("renders ask item with text content", () => {
    render(<FeedItem item={mockAskItem} index={0} />);

    expect(
      screen.getByText("Ask HN: What is the best framework?")
    ).toBeInTheDocument();
    expect(screen.getByText("200 comments")).toBeInTheDocument();
  });

  it("applies small font size setting", () => {
    const settings: FeedSettings = {
      fontSize: "small",
      spacing: "comfortable",
      openInNewTab: false,
    };

    render(<FeedItem item={mockItem} index={0} settings={settings} />);

    const titleLink = screen.getByTestId(`feed-item-title-${mockItem.id}`);
    expect(titleLink).toHaveClass("text-sm");
  });

  it("applies large font size setting", () => {
    const settings: FeedSettings = {
      fontSize: "large",
      spacing: "comfortable",
      openInNewTab: false,
    };

    render(<FeedItem item={mockItem} index={0} settings={settings} />);

    const titleLink = screen.getByTestId(`feed-item-title-${mockItem.id}`);
    expect(titleLink).toHaveClass("text-lg");
  });

  it("applies compact spacing setting", () => {
    const settings: FeedSettings = {
      fontSize: "medium",
      spacing: "compact",
      openInNewTab: false,
    };

    const { container } = render(
      <FeedItem item={mockItem} index={0} settings={settings} />
    );

    const article = container.querySelector("article");
    expect(article).toHaveClass("py-2");
  });

  it("applies spacious spacing setting", () => {
    const settings: FeedSettings = {
      fontSize: "medium",
      spacing: "spacious",
      openInNewTab: false,
    };

    const { container } = render(
      <FeedItem item={mockItem} index={0} settings={settings} />
    );

    const article = container.querySelector("article");
    expect(article).toHaveClass("py-6");
  });

  it("opens links in new tab when setting is enabled", () => {
    const settings: FeedSettings = {
      fontSize: "medium",
      spacing: "comfortable",
      openInNewTab: true,
    };

    render(<FeedItem item={mockItem} index={0} settings={settings} />);

    const titleLink = screen.getByTestId(`feed-item-title-${mockItem.id}`);
    expect(titleLink).toHaveAttribute("target", "_blank");
    expect(titleLink).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("opens links in same tab by default", () => {
    render(<FeedItem item={mockItem} index={0} />);

    const titleLink = screen.getByTestId(`feed-item-title-${mockItem.id}`);
    expect(titleLink).toHaveAttribute("target", "_self");
  });

  it("handles item without URL (Ask HN style)", () => {
    render(<FeedItem item={mockAskItem} index={0} />);

    const titleLink = screen.getByTestId(`feed-item-title-${mockAskItem.id}`);
    expect(titleLink).toHaveAttribute(
      "href",
      `https://news.ycombinator.com/item?id=${mockAskItem.id}`
    );
  });

  it("handles singular point correctly", () => {
    const singlePointItem = { ...mockItem, score: 1 };
    render(<FeedItem item={singlePointItem} index={0} />);

    expect(screen.getByText("1 point")).toBeInTheDocument();
  });

  it("handles singular comment correctly", () => {
    const singleCommentItem = { ...mockItem, descendants: 1 };
    render(<FeedItem item={singleCommentItem} index={0} />);

    expect(screen.getByText("1 comment")).toBeInTheDocument();
  });

  it("has correct test ids for all interactive elements", () => {
    render(<FeedItem item={mockItem} index={0} />);

    expect(
      screen.getByTestId(`feed-item-${mockItem.id}`)
    ).toBeInTheDocument();
    expect(
      screen.getByTestId(`feed-item-title-${mockItem.id}`)
    ).toBeInTheDocument();
    expect(
      screen.getByTestId(`feed-item-score-${mockItem.id}`)
    ).toBeInTheDocument();
    expect(
      screen.getByTestId(`feed-item-author-${mockItem.id}`)
    ).toBeInTheDocument();
    expect(
      screen.getByTestId(`feed-item-comments-${mockItem.id}`)
    ).toBeInTheDocument();
  });
});
