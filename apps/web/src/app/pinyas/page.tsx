import type { Metadata } from "next";
import { PinyaView } from "@/features/structures/pinya-view";
import { demoPinyaPositions } from "@/features/demo/demo-datasets";

export const metadata: Metadata = { title: "Piñas" };

export default function PinyaPage() {
  return <PinyaView positions={demoPinyaPositions} />;
}
