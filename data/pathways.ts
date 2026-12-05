import type { LearningPathway } from "@/types/content";

/**
 * Educational pathways by stage of PA education. `href` points at the
 * pathway's card on the homepage until dedicated pathway pages exist.
 */
export const learningPathways: LearningPathway[] = [
  {
    slug: "ready",
    name: "Ready",
    audience: "Accepted PA Students",
    description:
      "Build a strong academic foundation and prepare for the transition to PA school.",
    topics:
      "Anatomy, physiology, medical terminology, and study strategies.",
    href: "/#ready",
  },
  {
    slug: "thrive",
    name: "Thrive",
    audience: "Didactic-Year Students",
    description:
      "Develop effective learning strategies, deepen your medical knowledge, and strengthen clinical reasoning.",
    topics:
      "Clinical medicine, OSCEs, diagnostic interpretation, and clinical skills.",
    href: "/#thrive",
  },
  {
    slug: "practice",
    name: "Practice",
    audience: "Clinical-Year Students",
    description:
      "Bridge the gap between classroom learning and real-world patient care.",
    topics:
      "Rotation preparation, documentation, patient management, and clinical performance.",
    href: "/#practice",
  },
  {
    slug: "launch",
    name: "Launch",
    audience: "Graduating Students & New PAs",
    description:
      "Navigate the transition from student to practicing clinician with intention and confidence.",
    topics: "Career preparation, employment, and professional development.",
    href: "/#launch",
  },
];
