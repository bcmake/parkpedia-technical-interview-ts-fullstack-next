import { useEffect } from "react";
import { useRouter } from "next/router";

export default function FeedIndex() {
  const router = useRouter();

  useEffect(() => {
    void router.replace("/feed/news");
  }, [router]);

  return null;
}
