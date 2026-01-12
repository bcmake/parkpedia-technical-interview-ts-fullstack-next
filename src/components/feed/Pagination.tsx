import { useRouter } from "next/router";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import { cn } from "~/lib/utils";
import { type PaginationInfo, type FeedType } from "~/types/feed";

interface PaginationProps {
  pagination: PaginationInfo;
  feedType: FeedType;
}

export function Pagination({ pagination, feedType }: PaginationProps) {
  const { currentPage, totalPages } = pagination;
  const router = useRouter();

  const getPageUrl = (page: number) => {
    return `/feed/${feedType}?page=${page}`;
  };

  const handlePageChange = (page: number) => {
    void router.push(getPageUrl(page), undefined, { shallow: false });
  };

  const renderPageNumbers = () => {
    const pages: (number | "ellipsis")[] = [];
    const maxVisiblePages = 7;

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      pages.push(1);

      if (currentPage > 3) {
        pages.push("ellipsis");
      }

      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);

      for (let i = start; i <= end; i++) {
        pages.push(i);
      }

      if (currentPage < totalPages - 2) {
        pages.push("ellipsis");
      }

      pages.push(totalPages);
    }

    return pages;
  };

  if (totalPages <= 1) {
    return null;
  }

  return (
    <nav
      className="flex items-center justify-between border-t border-gray-200 px-4 py-3 sm:px-6"
      aria-label="Pagination"
      data-testid="pagination"
    >
      <div className="hidden sm:block">
        <p className="text-sm text-gray-700">
          Page <span className="font-medium">{currentPage}</span> of{" "}
          <span className="font-medium">{totalPages}</span>
        </p>
      </div>

      <div className="flex flex-1 justify-between sm:justify-end gap-2">
        <button
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className={cn(
            "relative inline-flex items-center rounded-md px-3 py-2 text-sm font-medium",
            currentPage === 1
              ? "cursor-not-allowed bg-gray-100 text-gray-400"
              : "bg-white text-gray-700 ring-1 ring-inset ring-gray-300 hover:bg-gray-50"
          )}
          data-testid="pagination-prev"
        >
          <ChevronLeftIcon className="h-4 w-4 mr-1" />
          Previous
        </button>

        <div className="hidden sm:flex gap-1">
          {renderPageNumbers().map((page, index) =>
            page === "ellipsis" ? (
              <span
                key={`ellipsis-${index}`}
                className="px-3 py-2 text-gray-500"
              >
                ...
              </span>
            ) : (
              <button
                key={page}
                onClick={() => handlePageChange(page)}
                className={cn(
                  "relative inline-flex items-center px-3 py-2 text-sm font-medium rounded-md",
                  page === currentPage
                    ? "bg-[#0A0944] text-white"
                    : "bg-white text-gray-700 ring-1 ring-inset ring-gray-300 hover:bg-gray-50"
                )}
                aria-current={page === currentPage ? "page" : undefined}
                data-testid={`pagination-page-${page}`}
              >
                {page}
              </button>
            )
          )}
        </div>

        <button
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className={cn(
            "relative inline-flex items-center rounded-md px-3 py-2 text-sm font-medium",
            currentPage === totalPages
              ? "cursor-not-allowed bg-gray-100 text-gray-400"
              : "bg-white text-gray-700 ring-1 ring-inset ring-gray-300 hover:bg-gray-50"
          )}
          data-testid="pagination-next"
        >
          Next
          <ChevronRightIcon className="h-4 w-4 ml-1" />
        </button>
      </div>
    </nav>
  );
}
