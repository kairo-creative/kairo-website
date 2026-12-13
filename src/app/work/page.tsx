import type { Metadata } from "next";
import WorkContent from "../../components/WorkContent";
import "./work.css";

export const metadata: Metadata = {
  title: "Work — Kairo Creative",
  description:
    "Een selectie van projecten waarin strategie, design en creatieve richting samenkomen. Van visie naar vorm.",
};

export default function WorkPage() {
  return <WorkContent />;
}
