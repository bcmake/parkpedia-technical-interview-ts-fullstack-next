import Link from "next/link";
import { cn } from "~/lib/utils";
import { type FeedType, FEED_TYPE_LABELS } from "~/types/feed";

interface FeedTabsProps {
  currentFeedType: FeedType;
}

const feedTypes: FeedType[] = ["news", "newest", "show", "ask", "jobs"];

export function FeedTabs({ currentFeedType }: FeedTabsProps) {
  return (
    <div className="border-b border-gray-200" data-testid="feed-tabs">
      <nav className="-mb-px flex space-x-8 px-4 sm:px-6" aria-label="Feed types">
        {feedTypes.map((feedType) => (
          <Link
            key={feedType}
            href={`/feed/${feedType}`}
            className={cn(
              "whitespace-nowrap border-b-2 py-4 px-1 text-sm font-medium transition-colors",
              feedType === currentFeedType
                ? "border-[#00FF7F] text-[#0A0944]"
                : "border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700"
            )}
            aria-current={feedType === currentFeedType ? "page" : undefined}
            data-testid={`feed-tab-${feedType}`}
          >
            {FEED_TYPE_LABELS[feedType]}
          </Link>
        ))}
      </nav>
    </div>
  );
}
