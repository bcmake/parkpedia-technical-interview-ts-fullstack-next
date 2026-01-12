import { memo } from "react";
import { type HackerNewsItem, type FeedSettings } from "~/types/feed";
import { formatTimeAgo, extractDomain, formatNumber } from "~/lib/feed-utils";
import { cn } from "~/lib/utils";

interface FeedItemProps {
  item: HackerNewsItem;
  index: number;
  settings?: FeedSettings;
}

const fontSizeClasses: Record<FeedSettings["fontSize"], string> = {
  small: "text-sm",
  medium: "text-base",
  large: "text-lg",
};

const spacingClasses: Record<FeedSettings["spacing"], string> = {
  compact: "py-2",
  comfortable: "py-4",
  spacious: "py-6",
};

function FeedItemComponent({ item, index, settings }: FeedItemProps) {
  const fontSize = settings?.fontSize ?? "medium";
  const spacing = settings?.spacing ?? "comfortable";
  const openInNewTab = settings?.openInNewTab ?? false;

  const domain = extractDomain(item.url);
  const timeAgo = formatTimeAgo(item.time);
  const points = formatNumber(item.score);
  const comments = item.descendants ?? 0;

  const linkTarget = openInNewTab ? "_blank" : "_self";
  const linkRel = openInNewTab ? "noopener noreferrer" : undefined;

  const itemUrl = item.url ?? `https://news.ycombinator.com/item?id=${item.id}`;
  const commentsUrl = `https://news.ycombinator.com/item?id=${item.id}`;

  return (
    <article
      className={cn(
        "border-b border-gray-100 transition-colors hover:bg-gray-50",
        spacingClasses[spacing]
      )}
      data-testid={`feed-item-${item.id}`}
    >
      <div className="flex items-start gap-3 px-4 sm:px-6">
        <span
          className="min-w-[2rem] text-right text-gray-400"
          aria-label={`Rank ${index + 1}`}
        >
          {index + 1}.
        </span>

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-baseline gap-x-2">
            <a
              href={itemUrl}
              target={linkTarget}
              rel={linkRel}
              className={cn(
                "font-medium text-gray-900 hover:text-[#0A0944] hover:underline",
                fontSizeClasses[fontSize]
              )}
              data-testid={`feed-item-title-${item.id}`}
            >
              {item.title}
            </a>
            {domain && (
              <span className="text-xs text-gray-500">({domain})</span>
            )}
          </div>

          <div className="mt-1 flex flex-wrap items-center gap-x-2 text-xs text-gray-500">
            <span data-testid={`feed-item-score-${item.id}`}>
              {points} point{item.score === 1 ? "" : "s"}
            </span>
            {item.by && (
              <>
                <span>by</span>
                <a
                  href={`https://news.ycombinator.com/user?id=${item.by}`}
                  target={linkTarget}
                  rel={linkRel}
                  className="hover:underline"
                  data-testid={`feed-item-author-${item.id}`}
                >
                  {item.by}
                </a>
              </>
            )}
            {timeAgo && (
              <>
                <span>|</span>
                <time dateTime={item.time ? new Date(item.time * 1000).toISOString() : undefined}>
                  {timeAgo}
                </time>
              </>
            )}
            {item.type !== "job" && (
              <>
                <span>|</span>
                <a
                  href={commentsUrl}
                  target={linkTarget}
                  rel={linkRel}
                  className="hover:underline"
                  data-testid={`feed-item-comments-${item.id}`}
                >
                  {comments} comment{comments === 1 ? "" : "s"}
                </a>
              </>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export const FeedItem = memo(FeedItemComponent);
