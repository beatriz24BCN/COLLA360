import type { Metadata } from "next";
import { ActivitiesView } from "@/features/activities/activities-view";

export const metadata: Metadata = { title: "Actividades" };

export default function ActivitiesPage() {
  return <ActivitiesView />;
}
