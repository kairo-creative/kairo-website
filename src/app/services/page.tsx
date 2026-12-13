import type { Metadata } from "next";
import ServicesContent from "../../components/ServicesContent";
import "./services.css";

export const metadata: Metadata = {
  title: "Services — Kairo Creative",
  description:
    "Branding, design en creatieve richting. Ontdek onze diensten en hoe we jouw visie in vier heldere stappen tot leven brengen.",
};

export default function ServicesPage() {
  return <ServicesContent />;
}
