import type { Metadata } from "next";
import { AgendaView } from "@/features/agenda/agenda-view";
import { demoAgenda } from "@/features/demo/demo-datasets";

export const metadata: Metadata = { title: "Agenda" };

interface AgendaPageProps {
  searchParams: Promise<{ evento?: string }>;
}

export default async function AgendaPage({ searchParams }: AgendaPageProps) {
  const { evento } = await searchParams;
  return <AgendaView key={evento ?? "agenda"} events={demoAgenda} initialEventId={evento} />;
}
