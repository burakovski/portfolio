import type { Metadata } from "next";
import { StackPageView } from "@/components/stack-page-view";

export const metadata: Metadata = {
  title: "Стек",
  description: "Инструменты и стек — Figma, AI, MCP и продукт-дизайн.",
  alternates: { canonical: "/stack" },
};

export default function StackPage() {
  return <StackPageView />;
}
