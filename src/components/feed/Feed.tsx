import { type FeedType, type FeedSettings } from "~/types/feed";
import { api } from "~/utils/api";
import { FeedItem } from "./FeedItem";
import { FeedSkeleton } from "./FeedSkeleton";
import { FeedError } from "./FeedError";
import { Pagination } from "./Pagination";
import { FeedTabs } from "./FeedTabs";

interface FeedProps {
  feedType: FeedType;
  page: number;
  settings?: FeedSettings;
}

export function Feed({ feedType, page, settings }: FeedProps) {
  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
  } = api.feed.getStories.useQuery(
    { feedType, page },
    {
      staleTime: 1000 * 60 * 5,
      refetchOnWindowFocus: false,
    }
  );

  return (
    <div className="bg-white" data-testid="feed">
      <FeedTabs currentFeedType={feedType} />

      {isLoading && <FeedSkeleton count={30} />}

      {isError && (
        <FeedError
          message={error?.message}
          onRetry={() => void refetch()}
        />
      )}

      {data && !isLoading && !isError && (
        <>
          <div className="divide-y divide-gray-100" data-testid="feed-items">
            {data.items.map((item, index) => (
              <FeedItem
                key={item.id}
                item={item}
                index={(page - 1) * data.pagination.itemsPerPage + index}
                settings={settings}
              />
            ))}
          </div>

          {data.items.length === 0 && (
            <div
              className="flex flex-col items-center justify-center py-12 px-4"
              data-testid="feed-empty"
            >
              <p className="text-sm text-gray-500">No stories found.</p>
            </div>
          )}

          <Pagination pagination={data.pagination} feedType={feedType} />
        </>
      )}
    </div>
  );
}
