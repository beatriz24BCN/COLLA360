import type { Metadata } from "next";
import { TreasuryView } from "@/features/treasury/treasury-view";
import { demoTreasury } from "@/features/demo/demo-datasets";

export const metadata: Metadata = { title: "Tesorería" };

interface TreasuryPageProps {
  searchParams: Promise<{ seccion?: string }>;
}

export default async function TreasuryPage({ searchParams }: TreasuryPageProps) {
  const { seccion } = await searchParams;
  return <TreasuryView data={demoTreasury} initialSection={seccion} />;
}
