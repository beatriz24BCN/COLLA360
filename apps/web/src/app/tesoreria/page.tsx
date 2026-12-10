import type { Metadata } from "next";
import { TreasuryView } from "@/features/treasury/treasury-view";
import { demoTreasury } from "@/features/demo/demo-datasets";
import { DemoTreasuryService } from "@/features/treasury/treasury-service";

export const metadata: Metadata = { title: "Tesorería" };

interface TreasuryPageProps {
  searchParams: Promise<{ seccion?: string }>;
}

export default async function TreasuryPage({ searchParams }: TreasuryPageProps) {
  const { seccion } = await searchParams;
  const service = new DemoTreasuryService(demoTreasury);
  const data = await service.getSnapshot();
  return <TreasuryView data={data} initialSection={seccion} />;
}
