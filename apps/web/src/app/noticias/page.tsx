import type { Metadata } from "next";
import { NewsView } from "@/features/news/news-view";
import { demoNews } from "@/features/demo/demo-datasets";

export const metadata: Metadata = { title: "Noticias" };

interface NewsPageProps {
  searchParams: Promise<{ aviso?: string }>;
}

export default async function NewsPage({ searchParams }: NewsPageProps) {
  const { aviso } = await searchParams;
  return <NewsView posts={demoNews} initialNoticeId={aviso} />;
}
