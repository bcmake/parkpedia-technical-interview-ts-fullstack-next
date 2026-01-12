interface FeedSkeletonProps {
  count?: number;
}

function SkeletonItem({ index }: { index: number }) {
  return (
    <div
      className="border-b border-gray-100 py-4 animate-pulse"
      data-testid={`skeleton-item-${index}`}
    >
      <div className="flex items-start gap-3 px-4 sm:px-6">
        <div className="min-w-[2rem] h-5 bg-gray-200 rounded" />
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-baseline gap-x-2">
            <div className="h-5 bg-gray-200 rounded w-3/4" />
            <div className="h-4 bg-gray-100 rounded w-20" />
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-x-2">
            <div className="h-3 bg-gray-100 rounded w-16" />
            <div className="h-3 bg-gray-100 rounded w-20" />
            <div className="h-3 bg-gray-100 rounded w-24" />
            <div className="h-3 bg-gray-100 rounded w-20" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function FeedSkeleton({ count = 10 }: FeedSkeletonProps) {
  return (
    <div className="divide-y divide-gray-100" data-testid="feed-skeleton">
      {Array.from({ length: count }, (_, i) => (
        <SkeletonItem key={i} index={i} />
      ))}
    </div>
  );
}
