import type { Metadata } from "next";
import { NewsView } from "@/features/news/news-view";
import { demoNews } from "@/features/demo/demo-datasets";

export const metadata: Metadata = { title: "Noticias" };

export default function NewsPage() {
  return <NewsView posts={demoNews} />;
}
