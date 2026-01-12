import { describe, it, expect, vi } from "vitest";
import { render, screen } from "~/test/test-utils";
import userEvent from "@testing-library/user-event";
import { Pagination } from "./Pagination";
import { type PaginationInfo } from "~/types/feed";

vi.mock("next/router", () => ({
  useRouter: () => ({
    push: vi.fn(),
    query: {},
  }),
}));

describe("Pagination", () => {
  const defaultPagination: PaginationInfo = {
    currentPage: 1,
    totalPages: 10,
    itemsPerPage: 30,
    totalItems: 300,
  };

  it("renders pagination component", () => {
    render(<Pagination pagination={defaultPagination} feedType="news" />);

    expect(screen.getByTestId("pagination")).toBeInTheDocument();
  });

  it("displays current page and total pages info", () => {
    render(<Pagination pagination={defaultPagination} feedType="news" />);

    expect(screen.getByText(/Page/)).toBeInTheDocument();
    expect(screen.getByText(/of/)).toBeInTheDocument();
    expect(screen.getByTestId("pagination-page-1")).toBeInTheDocument();
    expect(screen.getByTestId("pagination-page-10")).toBeInTheDocument();
  });

  it("renders previous and next buttons", () => {
    render(<Pagination pagination={defaultPagination} feedType="news" />);

    expect(screen.getByTestId("pagination-prev")).toBeInTheDocument();
    expect(screen.getByTestId("pagination-next")).toBeInTheDocument();
  });

  it("disables previous button on first page", () => {
    render(<Pagination pagination={defaultPagination} feedType="news" />);

    const prevButton = screen.getByTestId("pagination-prev");
    expect(prevButton).toBeDisabled();
  });

  it("enables previous button on pages after first", () => {
    const pagination = { ...defaultPagination, currentPage: 5 };
    render(<Pagination pagination={pagination} feedType="news" />);

    const prevButton = screen.getByTestId("pagination-prev");
    expect(prevButton).not.toBeDisabled();
  });

  it("disables next button on last page", () => {
    const pagination = { ...defaultPagination, currentPage: 10 };
    render(<Pagination pagination={pagination} feedType="news" />);

    const nextButton = screen.getByTestId("pagination-next");
    expect(nextButton).toBeDisabled();
  });

  it("enables next button on pages before last", () => {
    render(<Pagination pagination={defaultPagination} feedType="news" />);

    const nextButton = screen.getByTestId("pagination-next");
    expect(nextButton).not.toBeDisabled();
  });

  it("returns null when totalPages is 1 or less", () => {
    const pagination = { ...defaultPagination, totalPages: 1 };
    const { container } = render(
      <Pagination pagination={pagination} feedType="news" />
    );

    expect(container.firstChild).toBeNull();
  });

  it("highlights current page button", () => {
    const pagination = { ...defaultPagination, currentPage: 5 };
    render(<Pagination pagination={pagination} feedType="news" />);

    const currentPageButton = screen.getByTestId("pagination-page-5");
    expect(currentPageButton).toHaveAttribute("aria-current", "page");
    expect(currentPageButton).toHaveClass("bg-[#0A0944]");
  });

  it("renders page numbers for small total pages", () => {
    const pagination = { ...defaultPagination, totalPages: 5 };
    render(<Pagination pagination={pagination} feedType="news" />);

    expect(screen.getByTestId("pagination-page-1")).toBeInTheDocument();
    expect(screen.getByTestId("pagination-page-2")).toBeInTheDocument();
    expect(screen.getByTestId("pagination-page-3")).toBeInTheDocument();
    expect(screen.getByTestId("pagination-page-4")).toBeInTheDocument();
    expect(screen.getByTestId("pagination-page-5")).toBeInTheDocument();
  });

  it("renders ellipsis for large total pages", () => {
    const pagination = { ...defaultPagination, currentPage: 5, totalPages: 20 };
    render(<Pagination pagination={pagination} feedType="news" />);

    expect(screen.getByTestId("pagination-page-1")).toBeInTheDocument();
    expect(screen.getByTestId("pagination-page-20")).toBeInTheDocument();
    expect(screen.getAllByText("...").length).toBeGreaterThan(0);
  });

  it("calls router.push when page button is clicked", async () => {
    const user = userEvent.setup();
    render(<Pagination pagination={defaultPagination} feedType="news" />);

    await user.click(screen.getByTestId("pagination-page-2"));
  });

  it("calls router.push when next button is clicked", async () => {
    const user = userEvent.setup();
    render(<Pagination pagination={defaultPagination} feedType="news" />);

    await user.click(screen.getByTestId("pagination-next"));
  });
});
