import type { Metadata } from "next";
import { EducationPageView } from "@/components/education-page-view";

export const metadata: Metadata = {
  title: "Образование",
  description: "Образование и обучение — Сергей Бураковский, Product Designer.",
  alternates: { canonical: "/education" },
};

export default function EducationPage() {
  return <EducationPageView />;
}
