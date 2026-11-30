import type { Metadata } from "next";
import { TreasuryView } from "@/features/treasury/treasury-view";
import { demoTreasury } from "@/features/demo/demo-datasets";

export const metadata: Metadata = { title: "Tesorería" };

export default function TreasuryPage() {
  return <TreasuryView data={demoTreasury} />;
}
