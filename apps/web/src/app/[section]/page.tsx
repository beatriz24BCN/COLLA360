import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ModuleView } from "@/features/modules/module-view";
import { moduleDefinitions } from "@/lib/navigation";

interface ModulePageProps {
  params: Promise<{ section: string }>;
}

export function generateStaticParams() {
  return [{ section: "configuracion" }];
}

export async function generateMetadata({ params }: ModulePageProps): Promise<Metadata> {
  const { section } = await params;
  const definition = moduleDefinitions[section];
  return {
    title: definition?.title ?? "Sección",
  };
}

export default async function ModulePage({ params }: ModulePageProps) {
  const { section } = await params;
  const definition = moduleDefinitions[section];

  if (!definition) notFound();

  return <ModuleView module={definition} />;
}
