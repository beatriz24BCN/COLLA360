import type { Metadata } from "next";
import { ReportsView } from "@/features/reports/reports-view";
import { demoTreasury } from "@/features/demo/demo-datasets";

export const metadata: Metadata = { title: "Informes" };

export default function ReportsPage() {
  return <ReportsView treasury={demoTreasury} />;
}
