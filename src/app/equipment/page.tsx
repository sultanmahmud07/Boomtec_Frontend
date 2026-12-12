import type { Metadata } from "next";
import { EquipmentPageView } from "@/components/pages/equipment-page-view";

export const metadata: Metadata = {
  title: "Equipment",
  description:
    "Explore Boomtec modular industrial machinery: ORC turbine-generator skids, MVR rotary screw steam compressors, hybrid heat exchangers, and steam expanders.",
};

export default function EquipmentPage() {
  return <EquipmentPageView />;
}
