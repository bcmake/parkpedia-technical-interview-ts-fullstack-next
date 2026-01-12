import { ExclamationTriangleIcon, ArrowPathIcon } from "@heroicons/react/24/outline";

interface FeedErrorProps {
  message?: string;
  onRetry?: () => void;
}

export function FeedError({ message, onRetry }: FeedErrorProps) {
  return (
    <div
      className="flex flex-col items-center justify-center py-12 px-4"
      data-testid="feed-error"
    >
      <div className="rounded-full bg-red-100 p-3 mb-4">
        <ExclamationTriangleIcon className="h-8 w-8 text-red-600" />
      </div>
      <h3 className="text-lg font-medium text-gray-900 mb-2">
        Failed to load stories
      </h3>
      <p className="text-sm text-gray-500 text-center max-w-md mb-4">
        {message ?? "Something went wrong while fetching the stories. Please try again."}
      </p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="inline-flex items-center gap-2 rounded-md bg-[#0A0944] px-4 py-2 text-sm font-medium text-white hover:bg-[#0A0944]/90 focus:outline-none focus:ring-2 focus:ring-[#00FF7F] focus:ring-offset-2"
          data-testid="feed-error-retry"
        >
          <ArrowPathIcon className="h-4 w-4" />
          Try again
        </button>
      )}
    </div>
  );
}
