export type FeedType = "news" | "newest" | "show" | "ask" | "jobs";

export interface HackerNewsItem {
  id: number;
  type: "story" | "comment" | "job" | "poll" | "pollopt";
  by?: string;
  time?: number;
  text?: string;
  dead?: boolean;
  parent?: number;
  poll?: number;
  kids?: number[];
  url?: string;
  score?: number;
  title?: string;
  parts?: number[];
  descendants?: number;
}

export interface FeedSettings {
  fontSize: "small" | "medium" | "large";
  spacing: "compact" | "comfortable" | "spacious";
  openInNewTab: boolean;
}

export interface FeedState {
  items: HackerNewsItem[];
  isLoading: boolean;
  error: string | null;
  page: number;
  totalPages: number;
  feedType: FeedType;
}

export interface PaginationInfo {
  currentPage: number;
  totalPages: number;
  itemsPerPage: number;
  totalItems: number;
}

export const FEED_TYPE_ENDPOINTS: Record<FeedType, string> = {
  news: "topstories",
  newest: "newstories",
  show: "showstories",
  ask: "askstories",
  jobs: "jobstories",
};

export const FEED_TYPE_LABELS: Record<FeedType, string> = {
  news: "Top Stories",
  newest: "New Stories",
  show: "Show HN",
  ask: "Ask HN",
  jobs: "Jobs",
};

export const ITEMS_PER_PAGE = 30;
