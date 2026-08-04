import type { Metadata } from "next";
import { AboutPageView } from "@/components/about-page-view";

export const metadata: Metadata = {
  title: "Обо мне",
  description:
    "Профиль Product Designer: опыт, образование, стек, навыки и CV — Сергей Бураковский.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return <AboutPageView />;
}
