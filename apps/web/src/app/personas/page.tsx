import type { Metadata } from "next";
import { PeopleView } from "@/features/people/people-view";
import { demoPeople } from "@/features/demo/demo-datasets";

export const metadata: Metadata = { title: "Personas" };

export default function PeoplePage() {
  return <PeopleView people={demoPeople} />;
}
