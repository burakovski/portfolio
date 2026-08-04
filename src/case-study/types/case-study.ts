export type CaseStudyPhaseColor = "purple" | "green" | "blue" | "mint";

export type CaseStudySectionIcon =
  | "purple"
  | "green"
  | "orange"
  | "blue"
  | "mint"
  | "teal";

export type CaseStudyTagColor =
  | "purple"
  | "sky"
  | "orange"
  | "blue"
  | "green"
  | "red"
  | "violet";

export type CaseStudyChecklistItem = {
  label: string;
  checked?: boolean;
};

/** Универсальный текстовый блок секции */
export type CaseStudyBlock = {
  title: string;
  body?: string;
  bullets?: string[];
  checklist?: CaseStudyChecklistItem[];
};

export type CaseStudyMeta = {
  title: string;
  client: string;
  period: string;
  role: string;
  workType: string;
};

export type CaseStudyProcessPhase = {
  id: string;
  label: string;
  labelRu: string;
  color: CaseStudyPhaseColor;
  /** Конкретные активности из проекта, не абстрактный список */
  activities: string[];
};

export type CaseStudyProcess = {
  /** Кратко: зачем этот блок (читают бегло) */
  intro?: string;
  phases: CaseStudyProcessPhase[];
};

export type CaseStudyContext = {
  aboutProduct: CaseStudyBlock;
  problem: CaseStudyBlock;
  task: CaseStudyBlock;
  platformAndConstraints: CaseStudyBlock;
};

export type CaseStudyResearchMethod = CaseStudyBlock & {
  artifacts?: CaseStudyChecklistItem[];
};

export type CaseStudyDiscover = {
  entryPoint: CaseStudyBlock;
  methods: CaseStudyResearchMethod[];
  artifacts: CaseStudyBlock;
  keyInsights: CaseStudyBlock;
};

export type CaseStudyHypothesis = {
  if: string;
  then: string;
  because: string;
};

export type CaseStudyHypotheses = {
  okr: {
    objective: string;
    keyResults: string[];
  };
  hypotheses: CaseStudyHypothesis[];
  kpi: CaseStudyBlock;
};

export type CaseStudyIdeation = {
  featureMap: CaseStudyBlock;
  userFlowsAndIa: CaseStudyBlock;
  referencesAndIdeation: CaseStudyBlock;
};

export type CaseStudyPrioritization = {
  method: CaseStudyBlock;
  iterationScope: CaseStudyBlock;
};

export type CaseStudyDesignDecision = {
  problem: string;
  solution: string;
  result: string;
  /** Альтернативы и почему выбрали этот вариант */
  alternatives?: string;
};

export type CaseStudyIteration = {
  title: string;
  goal: string;
  designDecisions: CaseStudyDesignDecision[];
  testing: CaseStudyBlock & {
    artifacts?: CaseStudyChecklistItem[];
  };
  conclusions: CaseStudyBlock;
  metrics: CaseStudyBlock;
};

export type CaseStudyResults = {
  productResults: CaseStudyBlock;
  businessResults: CaseStudyBlock;
  learnings: CaseStudyBlock;
};

export type CaseStudyNavLink = {
  slug: string;
  title: string;
};

export type CaseStudyTag = {
  label: string;
  color: CaseStudyTagColor;
};

export type CaseStudyContent = {
  slug: string;
  meta: CaseStudyMeta;
  process: CaseStudyProcess;
  context: CaseStudyContext;
  discover: CaseStudyDiscover;
  hypotheses: CaseStudyHypotheses;
  ideation: CaseStudyIdeation;
  prioritization: CaseStudyPrioritization;
  iterations: CaseStudyIteration[];
  results: CaseStudyResults;
  tags: CaseStudyTag[];
  navigation?: {
    prev?: CaseStudyNavLink;
    next?: CaseStudyNavLink;
  };
};
