import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/page-header";
import { ContentSection } from "@/components/sections/content-section";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Disclaimer",
  description:
    "PA Mentor Studio educational disclaimer: supplemental education only, not medical advice, no guarantee of academic or professional outcomes, and no university affiliation.",
  path: "/disclaimer",
});

const sections: { heading: string; body: string[] }[] = [
  {
    heading: "Supplemental education only",
    body: [
      "PA Mentor Studio provides supplemental educational resources for physician assistant students and new PAs. Our resources are intended to complement, not replace, the curriculum, instruction, assessments, and policies of your PA program. Where anything we publish differs from what your program, faculty, or preceptors teach or require, follow your program.",
    ],
  },
  {
    heading: "Not medical advice",
    body: [
      "All content is provided for educational purposes only. It is not medical advice and is not intended to guide the diagnosis, treatment, or management of any individual patient. In clinical settings, always follow your supervising clinicians and preceptors, your institution's protocols, and current clinical guidelines.",
      "If you are seeking care for your own health, consult a qualified healthcare provider.",
    ],
  },
  {
    heading: "Accuracy and currency of information",
    body: [
      "Medicine changes continually. We work to keep our resources accurate and current, but they may contain errors or omissions, and guidelines, drug information, and standards of care may change after publication. Verify clinical information against current primary references before relying on it.",
    ],
  },
  {
    heading: "No guarantee of outcomes",
    body: [
      "Using PA Mentor Studio resources does not guarantee any academic, examination, clinical, certification, licensing, or employment outcome. Results depend on your own effort, preparation, program, and individual circumstances.",
    ],
  },
  {
    heading: "Academic integrity",
    body: [
      "Use our resources in keeping with your program's academic integrity and assessment policies. They are intended to support your learning, not to be submitted as your own work or used during any assessment where outside materials are not permitted.",
    ],
  },
  {
    heading: "No university affiliation",
    body: [
      "PA Mentor Studio is independent. It is not affiliated with, endorsed by, sponsored by, or acting on behalf of any university, college, or PA program. Any references to specific schools, programs, organizations, or events on this website are for informational purposes only and do not imply a partnership or endorsement.",
      "Views expressed by PA Mentor Studio and its founder are their own and do not represent the views of any employer or institution.",
    ],
  },
  {
    heading: "Blog and archived content",
    body: [
      "Blog articles, including earlier articles about PA school admissions, are provided for general informational purposes only. They do not constitute individualized advising, and their applicability to your circumstances depends on factors we cannot assess through published content.",
    ],
  },
  {
    heading: "Other professional advice",
    body: [
      "PA Mentor Studio does not provide legal, financial, or psychological advice. Career and professional development content is general information and should not replace advice from qualified professionals.",
    ],
  },
];

export default function DisclaimerPage() {
  return (
    <>
      <PageHeader
        label="Legal"
        title="Disclaimer"
        description="Please read this disclaimer carefully before using any content or resources provided by PA Mentor Studio."
      />
      <ContentSection narrow>
        <div className="space-y-6 text-muted-foreground">
          {sections.map((section) => (
            <div key={section.heading} className="space-y-3">
              <h2 className="font-heading text-lg font-semibold text-foreground">
                {section.heading}
              </h2>
              {section.body.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          ))}
        </div>
      </ContentSection>
    </>
  );
}
