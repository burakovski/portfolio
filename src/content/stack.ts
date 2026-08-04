import type { Localized } from "@/lib/i18n";

type StackGroup = {
  title: string;
  items: readonly string[];
};

export const stackGroups: Localized<readonly StackGroup[]> = {
  ru: [
    {
      title: "Design",
      items: [
        "Figma, FigJam, Figma Variables, Token Studio, Figma Make, Figma Weave",
        "Ant Design, shadcn/ui, MUI, Material Design, Lucide, Magic UI",
        "Adobe Photoshop, Illustrator, After Effects, Lottie",
        "Principle, Cinema 4D",
      ],
    },
    {
      title: "AI / Code-assisted",
      items: [
        "Cursor Code, Claude Code, Claude Design",
        "AI Interaction Design, Conversational UI, Prompt Design, RAG UX",
        "Semantic Search UX",
      ],
    },
    {
      title: "Research & metrics",
      items: [
        "Hotjar, Maze, UX Metrics",
        "UX Research, CJM, JTBD, User Stories, Usability Testing",
        "Desk Research, интервью",
      ],
    },
    {
      title: "Collaboration",
      items: [
        "Jira, Confluence, Notion, Miro, Airtable",
        "Bubble.io, low-code валидация гипотез",
        "Agile (Scrum, Kanban), Design Thinking",
      ],
    },
  ],
  en: [
    {
      title: "Design",
      items: [
        "Figma, FigJam, Figma Variables, Token Studio, Figma Make, Figma Weave",
        "Ant Design, shadcn/ui, MUI, Material Design, Lucide, Magic UI",
        "Adobe Photoshop, Illustrator, After Effects, Lottie",
        "Principle, Cinema 4D",
      ],
    },
    {
      title: "AI / Code-assisted",
      items: [
        "Cursor Code, Claude Code, Claude Design",
        "AI Interaction Design, Conversational UI, Prompt Design, RAG UX",
        "Semantic Search UX",
      ],
    },
    {
      title: "Research & metrics",
      items: [
        "Hotjar, Maze, UX Metrics",
        "UX Research, CJM, JTBD, User Stories, Usability Testing",
        "Desk Research, interviews",
      ],
    },
    {
      title: "Collaboration",
      items: [
        "Jira, Confluence, Notion, Miro, Airtable",
        "Bubble.io, low-code hypothesis validation",
        "Agile (Scrum, Kanban), Design Thinking",
      ],
    },
  ],
};
