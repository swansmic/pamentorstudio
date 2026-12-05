import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/sections/page-header";
import { ContentSection } from "@/components/sections/content-section";
import { CtaSection } from "@/components/sections/cta-section";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "About",
  description:
    "PA Mentor Studio was founded by Dr. Michelle Strange, DMSc, PA-C, RDCS (AE)(PE), a physician assistant and PA educator creating intentional educational resources for PA students at every stage.",
  path: "/about",
});

const credentials = [
  { stat: "DMSc", label: "Doctor of Medical Science" },
  { stat: "PA-C", label: "Certified physician assistant, practicing since 2015" },
  {
    stat: "RDCS (AE)(PE)",
    label:
      "Registered diagnostic cardiac sonographer, adult and pediatric echocardiography",
  },
  { stat: "PA Educator", label: "Since 2019" },
];

const linkClass =
  "text-primary underline underline-offset-2 hover:text-primary/80 transition-colors";

export default function AboutPage() {
  return (
    <>
      <PageHeader
        label="About PA Mentor Studio"
        title="Designed by an educator. Built for future clinicians."
        description="PA Mentor Studio creates thoughtfully designed educational resources that support PA students from acceptance through clinical practice."
      />

      {/* Founder */}
      <section className="py-16 md:py-20 border-b border-border">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-12 items-start">
            <div className="max-w-[240px]">
              <Image
                src="/images/michelle.jpg"
                alt="Dr. Michelle Strange, founder of PA Mentor Studio"
                width={480}
                height={640}
                className="w-full h-auto rounded"
                priority
              />
            </div>

            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-5">
                Meet the Founder
              </p>
              <h2 className="font-heading text-3xl md:text-4xl font-semibold text-foreground leading-tight mb-2">
                Dr. Michelle Strange
              </h2>
              <p className="text-muted-foreground mb-8">
                DMSc, PA-C, RDCS (AE)(PE) &middot; Founder of PA Mentor Studio
              </p>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Dr. Michelle Strange is a physician assistant, PA educator,
                  and the founder of PA Mentor Studio. She has practiced as a
                  physician assistant since 2015, with clinical experience in
                  cardiology, and has worked in PA education since 2019.
                </p>
                <p>
                  Through teaching, clinical instruction, simulation, and
                  student development, she has supported students at every
                  stage of their training and has seen the challenges they
                  encounter as they move from foundational sciences to
                  clinical reasoning and patient care.
                </p>
                <p>
                  PA Mentor Studio was created to provide intentional
                  educational resources that support that journey, grounded in
                  a simple philosophy: education should do more than prepare
                  students for their next examination. It should prepare them
                  for the patients they will one day care for.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-16 md:py-20 border-b border-border bg-muted/40">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-8 font-sans">
            Credentials
          </h2>
          <ul role="list" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {credentials.map((item) => (
              <li key={item.stat} className="border-l-2 border-accent pl-4">
                <p className="font-heading text-lg font-semibold text-foreground mb-1">
                  {item.stat}
                </p>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {item.label}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContentSection narrow>
        <div className="space-y-12 text-foreground">
          <div className="space-y-4">
            <h2 className="font-heading text-2xl font-semibold">
              Speaking and podcasts
            </h2>
            <ul role="list" className="space-y-6">
              <li className="border-l-2 border-accent pl-5">
                <p className="font-heading text-lg font-semibold">
                  All Things PA Education podcast, 2026
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Guest on the PA Education Association&apos;s podcast episode{" "}
                  <a
                    href="https://paeapodcast.podbean.com/e/ais-role-in-pa-education/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    &ldquo;AI&apos;s Role in PA Education&rdquo;
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  , discussing how AI is changing PA education and clinical
                  practice, and how educators can protect students&apos;
                  critical thinking and clinical reasoning.
                </p>
              </li>
              <li className="border-l-2 border-accent pl-5">
                <p className="font-heading text-lg font-semibold">
                  GR Tech Week, 2025
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Featured speaker at{" "}
                  <a
                    href="https://www.gvsu.edu/gvnext/2025/gvsu-faculty-researchers-highlight-ais-role-in-future-of-medicine.htm"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    GVSU&apos;s GR Tech Week
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  , discussing the role of artificial intelligence in the
                  future of medicine.
                </p>
              </li>
              <li className="border-l-2 border-accent pl-5">
                <p className="font-heading text-lg font-semibold">
                  PAEA Education Forum
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Presented{" "}
                  <cite className="not-italic font-medium text-foreground">
                    &ldquo;AI in PA Education: Advancement or Erosion of the
                    Art of Medicine&rdquo;
                  </cite>{" "}
                  at the Physician Assistant Education Association (PAEA)
                  Education Forum.
                </p>
              </li>
              <li className="border-l-2 border-accent pl-5">
                <p className="font-heading text-lg font-semibold">
                  PAEA Regional Meeting
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Presented at the Physician Assistant Education Association
                  (PAEA) Regional Meeting on admissions factors, sharing
                  evidence-informed approaches to holistic applicant review.
                </p>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="font-heading text-2xl font-semibold">
              Our approach to learning
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              PA education is not simply about memorizing information, passing
              examinations, or completing clinical rotations. It is about
              developing the ability to think critically, communicate
              effectively, apply knowledge, and continually grow as a
              healthcare professional.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              PA Mentor Studio resources are designed around that idea. They
              favor understanding over memorization, connect foundational
              knowledge to clinical reasoning and patient care, and are
              organized around the distinct challenges of each stage of PA
              education: preparing for PA school, the didactic year, clinical
              rotations, and the transition into practice.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="font-heading text-2xl font-semibold">
              Supplemental by design
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Our resources are meant to complement your PA program, not
              replace it. Your program&apos;s curriculum, faculty, preceptors,
              and policies always come first. PA Mentor Studio is independent
              and is not affiliated with, endorsed by, or sponsored by any
              university or PA program.
            </p>
          </div>
        </div>
      </ContentSection>

      <CtaSection
        heading="A little guidance for every stage."
        body="Receive practical learning strategies, clinical insights, educational resources, and updates on new products designed to support your PA journey."
        secondaryLabel="Explore the learning pathways"
        secondaryHref="/#pathways"
        variant="muted"
      />
    </>
  );
}
