import { describe, it, expect, vi } from "vitest";
import { render, screen } from "~/test/test-utils";
import userEvent from "@testing-library/user-event";
import { FeedError } from "./FeedError";

describe("FeedError", () => {
  it("renders error message with default text", () => {
    render(<FeedError />);

    expect(screen.getByTestId("feed-error")).toBeInTheDocument();
    expect(screen.getByText("Failed to load stories")).toBeInTheDocument();
    expect(
      screen.getByText(
        "Something went wrong while fetching the stories. Please try again."
      )
    ).toBeInTheDocument();
  });

  it("renders custom error message", () => {
    render(<FeedError message="Network connection failed" />);

    expect(screen.getByText("Network connection failed")).toBeInTheDocument();
  });

  it("renders retry button when onRetry is provided", () => {
    const onRetry = vi.fn();
    render(<FeedError onRetry={onRetry} />);

    expect(screen.getByTestId("feed-error-retry")).toBeInTheDocument();
    expect(screen.getByText("Try again")).toBeInTheDocument();
  });

  it("does not render retry button when onRetry is not provided", () => {
    render(<FeedError />);

    expect(screen.queryByTestId("feed-error-retry")).not.toBeInTheDocument();
  });

  it("calls onRetry when retry button is clicked", async () => {
    const user = userEvent.setup();
    const onRetry = vi.fn();
    render(<FeedError onRetry={onRetry} />);

    await user.click(screen.getByTestId("feed-error-retry"));

    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});
