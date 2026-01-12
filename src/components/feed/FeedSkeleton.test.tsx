import { describe, it, expect } from "vitest";
import { render, screen } from "~/test/test-utils";
import { FeedSkeleton } from "./FeedSkeleton";

describe("FeedSkeleton", () => {
  it("renders default number of skeleton items (10)", () => {
    render(<FeedSkeleton />);

    expect(screen.getByTestId("feed-skeleton")).toBeInTheDocument();
    expect(screen.getByTestId("skeleton-item-0")).toBeInTheDocument();
    expect(screen.getByTestId("skeleton-item-9")).toBeInTheDocument();
  });

  it("renders custom number of skeleton items", () => {
    render(<FeedSkeleton count={5} />);

    expect(screen.getByTestId("skeleton-item-0")).toBeInTheDocument();
    expect(screen.getByTestId("skeleton-item-4")).toBeInTheDocument();
    expect(screen.queryByTestId("skeleton-item-5")).not.toBeInTheDocument();
  });

  it("renders skeleton items with animation class", () => {
    render(<FeedSkeleton count={1} />);

    const skeletonItem = screen.getByTestId("skeleton-item-0");
    expect(skeletonItem).toHaveClass("animate-pulse");
  });
});
