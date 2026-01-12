import { useRouter } from "next/router";
import Head from "next/head";
import { Feed } from "~/components/feed";
import { type FeedType, FEED_TYPE_LABELS } from "~/types/feed";

const validFeedTypes: FeedType[] = ["news", "newest", "show", "ask", "jobs"];

function isValidFeedType(type: string | string[] | undefined): type is FeedType {
  return typeof type === "string" && validFeedTypes.includes(type as FeedType);
}

export default function FeedPage() {
  const router = useRouter();
  const { type, page: pageParam } = router.query;

  if (!router.isReady) {
    return null;
  }

  const feedType: FeedType = isValidFeedType(type) ? type : "news";
  const page = typeof pageParam === "string" ? Math.max(1, parseInt(pageParam, 10) || 1) : 1;

  const pageTitle = `${FEED_TYPE_LABELS[feedType]} - Hacker News`;

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={`Browse ${FEED_TYPE_LABELS[feedType]} on Hacker News`} />
      </Head>

      <div className="py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">
            {FEED_TYPE_LABELS[feedType]}
          </h1>
        </div>

        <div className="mx-auto max-w-7xl">
          <div className="bg-white shadow rounded-lg overflow-hidden">
            <Feed feedType={feedType} page={page} />
          </div>
        </div>
      </div>
    </>
  );
}
