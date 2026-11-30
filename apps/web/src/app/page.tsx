import { DashboardView } from "@/features/dashboard/dashboard-view";
import { getDemoDashboardData } from "@/features/dashboard/demo-data";

export default async function HomePage() {
  const data = await getDemoDashboardData();
  return <DashboardView data={data} />;
}
