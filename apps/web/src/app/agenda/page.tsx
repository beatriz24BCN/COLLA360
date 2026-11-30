import type { Metadata } from "next";
import { AgendaView } from "@/features/agenda/agenda-view";
import { demoAgenda } from "@/features/demo/demo-datasets";

export const metadata: Metadata = { title: "Agenda" };

export default function AgendaPage() {
  return <AgendaView events={demoAgenda} />;
}
