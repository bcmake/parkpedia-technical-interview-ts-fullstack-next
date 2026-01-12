import { http, HttpResponse } from "msw";
import { type HackerNewsItem } from "~/types/feed";

const HN_API_BASE = "https://hacker-news.firebaseio.com/v0";

export const mockStories: HackerNewsItem[] = [
  {
    id: 1,
    type: "story",
    by: "testuser1",
    time: Math.floor(Date.now() / 1000) - 3600,
    title: "Test Story 1",
    url: "https://example.com/story1",
    score: 100,
    descendants: 50,
  },
  {
    id: 2,
    type: "story",
    by: "testuser2",
    time: Math.floor(Date.now() / 1000) - 7200,
    title: "Test Story 2",
    url: "https://example.org/story2",
    score: 75,
    descendants: 25,
  },
  {
    id: 3,
    type: "story",
    by: "testuser3",
    time: Math.floor(Date.now() / 1000) - 86400,
    title: "Test Story 3 - Ask HN",
    text: "This is an Ask HN post",
    score: 50,
    descendants: 100,
  },
  {
    id: 4,
    type: "job",
    by: "company1",
    time: Math.floor(Date.now() / 1000) - 172800,
    title: "Job Posting: Software Engineer",
    url: "https://jobs.example.com/job1",
    score: 10,
  },
  {
    id: 5,
    type: "story",
    by: "testuser5",
    time: Math.floor(Date.now() / 1000) - 259200,
    title: "Show HN: My Project",
    url: "https://github.com/user/project",
    score: 200,
    descendants: 75,
  },
];

export const mockStoryIds = mockStories.map((story) => story.id);

export const handlers = [
  http.get(`${HN_API_BASE}/topstories.json`, () => {
    return HttpResponse.json(mockStoryIds);
  }),

  http.get(`${HN_API_BASE}/newstories.json`, () => {
    return HttpResponse.json(mockStoryIds);
  }),

  http.get(`${HN_API_BASE}/showstories.json`, () => {
    return HttpResponse.json([5]);
  }),

  http.get(`${HN_API_BASE}/askstories.json`, () => {
    return HttpResponse.json([3]);
  }),

  http.get(`${HN_API_BASE}/jobstories.json`, () => {
    return HttpResponse.json([4]);
  }),

  http.get(`${HN_API_BASE}/item/:id.json`, ({ params }) => {
    const id = Number(params.id);
    const item = mockStories.find((story) => story.id === id);
    if (item) {
      return HttpResponse.json(item);
    }
    return HttpResponse.json(null, { status: 404 });
  }),
];

export const errorHandlers = [
  http.get(`${HN_API_BASE}/topstories.json`, () => {
    return HttpResponse.json({ error: "Server error" }, { status: 500 });
  }),
];
