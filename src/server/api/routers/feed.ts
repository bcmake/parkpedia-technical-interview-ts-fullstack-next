import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";
import {
  type HackerNewsItem,
  type FeedType,
  FEED_TYPE_ENDPOINTS,
  ITEMS_PER_PAGE,
} from "~/types/feed";

const HN_API_BASE = "https://hacker-news.firebaseio.com/v0";

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch ${url}: ${response.statusText}`);
  }
  return response.json() as Promise<T>;
}

async function fetchStoryIds(feedType: FeedType): Promise<number[]> {
  const endpoint = FEED_TYPE_ENDPOINTS[feedType];
  return fetchJson<number[]>(`${HN_API_BASE}/${endpoint}.json`);
}

async function fetchItem(id: number): Promise<HackerNewsItem | null> {
  try {
    return await fetchJson<HackerNewsItem>(`${HN_API_BASE}/item/${id}.json`);
  } catch {
    return null;
  }
}

async function fetchItems(ids: number[]): Promise<HackerNewsItem[]> {
  const items = await Promise.all(ids.map(fetchItem));
  return items.filter((item): item is HackerNewsItem => item !== null && !item.dead);
}

export const feedRouter = createTRPCRouter({
  getStories: publicProcedure
    .input(
      z.object({
        feedType: z.enum(["news", "newest", "show", "ask", "jobs"]),
        page: z.number().min(1).default(1),
        limit: z.number().min(1).max(50).default(ITEMS_PER_PAGE),
      })
    )
    .query(async ({ input }) => {
      const { feedType, page, limit } = input;

      const allIds = await fetchStoryIds(feedType);
      const totalItems = allIds.length;
      const totalPages = Math.ceil(totalItems / limit);

      const startIndex = (page - 1) * limit;
      const endIndex = startIndex + limit;
      const pageIds = allIds.slice(startIndex, endIndex);

      const items = await fetchItems(pageIds);

      return {
        items,
        pagination: {
          currentPage: page,
          totalPages,
          itemsPerPage: limit,
          totalItems,
        },
      };
    }),

  getItem: publicProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const item = await fetchItem(input.id);
      if (!item) {
        throw new Error(`Item ${input.id} not found`);
      }
      return item;
    }),

  getItems: publicProcedure
    .input(z.object({ ids: z.array(z.number()) }))
    .query(async ({ input }) => {
      return fetchItems(input.ids);
    }),
});
