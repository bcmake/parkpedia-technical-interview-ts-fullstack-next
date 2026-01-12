import { describe, it, expect } from "vitest";
import { render, screen } from "~/test/test-utils";
import { FeedTabs } from "./FeedTabs";

describe("FeedTabs", () => {
  it("renders all feed type tabs", () => {
    render(<FeedTabs currentFeedType="news" />);

    expect(screen.getByTestId("feed-tabs")).toBeInTheDocument();
    expect(screen.getByTestId("feed-tab-news")).toBeInTheDocument();
    expect(screen.getByTestId("feed-tab-newest")).toBeInTheDocument();
    expect(screen.getByTestId("feed-tab-show")).toBeInTheDocument();
    expect(screen.getByTestId("feed-tab-ask")).toBeInTheDocument();
    expect(screen.getByTestId("feed-tab-jobs")).toBeInTheDocument();
  });

  it("displays correct labels for each feed type", () => {
    render(<FeedTabs currentFeedType="news" />);

    expect(screen.getByText("Top Stories")).toBeInTheDocument();
    expect(screen.getByText("New Stories")).toBeInTheDocument();
    expect(screen.getByText("Show HN")).toBeInTheDocument();
    expect(screen.getByText("Ask HN")).toBeInTheDocument();
    expect(screen.getByText("Jobs")).toBeInTheDocument();
  });

  it("highlights the current feed type tab", () => {
    render(<FeedTabs currentFeedType="news" />);

    const newsTab = screen.getByTestId("feed-tab-news");
    expect(newsTab).toHaveAttribute("aria-current", "page");
    expect(newsTab).toHaveClass("border-[#00FF7F]");
  });

  it("does not highlight non-current feed type tabs", () => {
    render(<FeedTabs currentFeedType="news" />);

    const newestTab = screen.getByTestId("feed-tab-newest");
    expect(newestTab).not.toHaveAttribute("aria-current");
    expect(newestTab).toHaveClass("border-transparent");
  });

  it("links to correct feed pages", () => {
    render(<FeedTabs currentFeedType="news" />);

    expect(screen.getByTestId("feed-tab-news")).toHaveAttribute(
      "href",
      "/feed/news"
    );
    expect(screen.getByTestId("feed-tab-newest")).toHaveAttribute(
      "href",
      "/feed/newest"
    );
    expect(screen.getByTestId("feed-tab-show")).toHaveAttribute(
      "href",
      "/feed/show"
    );
    expect(screen.getByTestId("feed-tab-ask")).toHaveAttribute(
      "href",
      "/feed/ask"
    );
    expect(screen.getByTestId("feed-tab-jobs")).toHaveAttribute(
      "href",
      "/feed/jobs"
    );
  });

  it("highlights different tab when currentFeedType changes", () => {
    const { rerender } = render(<FeedTabs currentFeedType="news" />);

    expect(screen.getByTestId("feed-tab-news")).toHaveAttribute(
      "aria-current",
      "page"
    );

    rerender(<FeedTabs currentFeedType="jobs" />);

    expect(screen.getByTestId("feed-tab-news")).not.toHaveAttribute(
      "aria-current"
    );
    expect(screen.getByTestId("feed-tab-jobs")).toHaveAttribute(
      "aria-current",
      "page"
    );
  });
});
