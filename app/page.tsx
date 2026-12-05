import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  BookOpen,
  BookOpenCheck,
  Brain,
  BriefcaseMedical,
  Clock,
  GraduationCap,
  Lightbulb,
  Route,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";
import { learningPathways } from "@/data/pathways";
import { getFeaturedProducts } from "@/data/products";
import { CtaSection } from "@/components/sections/cta-section";
import { FeaturedResources } from "@/components/sections/featured-resources";
import { ClinicianFramework } from "@/components/sections/clinician-framework";
import { SubscribeForm } from "@/app/updates/subscribe-form";
import { createMetadata } from "@/lib/metadata";

const HOME_TITLE =
  "PA Mentor Studio | Digital Educational Resources for PA Students";
const HOME_DESCRIPTION =
  "Expert-developed educational resources for physician assistant students. Prepare for PA school, strengthen clinical reasoning, navigate clinical rotations, and transition into practice with confidence.";

const baseMetadata = createMetadata({
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  path: "/",
});

export const metadata: Metadata = {
  ...baseMetadata,
  title: { absolute: HOME_TITLE },
  openGraph: {
    ...baseMetadata.openGraph,
    title: HOME_TITLE,
    images: [{ url: "/api/og", width: 1200, height: 630, alt: HOME_TITLE }],
  },
  twitter: { ...baseMetadata.twitter, title: HOME_TITLE },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://pamentorstudio.com/#organization",
      name: "PA Mentor Studio",
      url: "https://pamentorstudio.com",
      description:
        "Digital educational resources for physician assistant students, from acceptance through clinical practice.",
    },
    {
      "@type": "WebSite",
      "@id": "https://pamentorstudio.com/#website",
      url: "https://pamentorstudio.com",
      name: "PA Mentor Studio",
      publisher: { "@id": "https://pamentorstudio.com/#organization" },
    },
  ],
};

const primaryButtonClass =
  "inline-flex items-center justify-center px-6 py-3.5 bg-primary text-primary-foreground text-sm font-medium rounded hover:bg-navy transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring";
const secondaryButtonClass =
  "inline-flex items-center justify-center px-6 py-3.5 border border-navy bg-transparent text-navy text-sm font-medium rounded hover:bg-mist transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring";
const eyebrowClass =
  "text-xs font-semibold uppercase tracking-widest text-muted-foreground";

const pathwayIcons: Record<string, LucideIcon> = {
  ready: BookOpen,
  thrive: Brain,
  practice: Stethoscope,
  launch: BriefcaseMedical,
};

const valueProps = [
  {
    icon: GraduationCap,
    title: "Educator-developed",
    body: "Created by an experienced PA educator who knows where students commonly struggle and how they learn best.",
  },
  {
    icon: Lightbulb,
    title: "Understanding over memorization",
    body: "Built to help you understand the why behind the medicine, not just recall facts for the next exam.",
  },
  {
    icon: Stethoscope,
    title: "Clinically focused",
    body: "Connected to the realities of patient care, from foundational sciences to the clinical setting.",
  },
  {
    icon: Clock,
    title: "Learn on your terms",
    body: "Self-paced digital resources you can use whenever and wherever you study.",
  },
  {
    icon: Route,
    title: "Stage-specific support",
    body: "Organized around the distinct challenges of each stage, from acceptance to your first job as a PA.",
  },
  {
    icon: BookOpenCheck,
    title: "Evidence-informed education",
    body: "Designed with established learning principles and current clinical references in mind.",
  },
];

const credentials = [
  { stat: "PA Educator Since 2019", label: "Physician assistant education" },
  { stat: "DMSc, PA-C", label: "Doctor of Medical Science and certified physician assistant" },
  { stat: "RDCS (AE)(PE)", label: "Registered diagnostic cardiac sonographer, adult and pediatric echocardiography" },
  { stat: "Clinical Education and Applied Learning", label: "Clinical instruction, simulation, and student development" },
];

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1. Hero */}
      <section className="py-24 md:py-36 border-b border-border">
        <div className="max-w-6xl mx-auto px-6">
          <p className={`${eyebrowClass} mb-6`}>Education Beyond the Classroom</p>
          <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-semibold text-foreground leading-tight max-w-4xl mb-8">
            <span className="block">Learn with purpose.</span>
            <span className="block text-navy">Practice with confidence.</span>
          </h1>
          <div className="space-y-5 max-w-2xl mb-12">
            <p className="text-xl text-muted-foreground leading-relaxed">
              PA Mentor Studio provides thoughtfully designed digital
              educational resources to support PA students from acceptance
              through clinical practice.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Developed by an experienced PA educator, our resources help you
              build a strong foundation, deepen your understanding of
              medicine, and translate knowledge into clinical confidence.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <Link href="#resources" className={primaryButtonClass}>
              Explore Resources
            </Link>
            <Link href="#pathways" className={secondaryButtonClass}>
              Find Your Pathway
            </Link>
          </div>
          <p className="text-sm text-muted-foreground">
            Expert-developed resources. Intentional learning. Every stage of
            your PA education.
          </p>
        </div>
      </section>

      {/* 2. Educational pathways */}
      <section
        id="pathways"
        className="py-20 md:py-28 bg-mist scroll-mt-16"
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-14">
            <p className={`${eyebrowClass} mb-4`}>Learning Pathways</p>
            <h2 className="font-heading text-3xl md:text-4xl font-semibold text-foreground leading-tight max-w-2xl mb-4">
              Every stage brings new challenges. Be prepared for yours.
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
              Explore educational resources designed around the evolving needs
              of PA students.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {learningPathways.map((pathway) => {
              const PathwayIcon = pathwayIcons[pathway.slug] ?? BookOpen;
              return (
              <article
                key={pathway.slug}
                id={pathway.slug}
                aria-labelledby={`${pathway.slug}-title`}
                className="flex flex-col border border-powder rounded bg-white p-8 scroll-mt-24"
              >
                <span
                  aria-hidden
                  className="mb-6 inline-flex h-11 w-11 items-center justify-center rounded-full bg-mist text-navy"
                >
                  <PathwayIcon size={20} strokeWidth={1.5} />
                </span>
                <p className={`${eyebrowClass} mb-3`}>{pathway.name}</p>
                <h3
                  id={`${pathway.slug}-title`}
                  className="font-heading text-xl font-semibold text-navy mb-3"
                >
                  {pathway.audience}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {pathway.description}
                </p>
                <div className="mt-auto border-l-2 border-studio-blue pl-4">
                  <p className="text-xs font-semibold text-foreground mb-1">
                    Topics
                  </p>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {pathway.topics}
                  </p>
                </div>
              </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Featured educational resources */}
      <FeaturedResources products={getFeaturedProducts()} />

      {/* 4. Educational philosophy */}
      <section className="py-20 md:py-28 border-b border-border">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-3xl mb-14">
            <p className={`${eyebrowClass} mb-4`}>Our Philosophy</p>
            <h2 className="font-heading text-3xl md:text-4xl font-semibold text-foreground leading-tight mb-6">
              Becoming a clinician requires more than medical knowledge.
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              PA education is not simply about memorizing information, passing
              examinations, or completing clinical rotations. It is about
              developing the ability to think critically, communicate
              effectively, apply knowledge, and continually grow as a
              healthcare professional.
            </p>
          </div>

          <ClinicianFramework />

          <p className="font-heading text-xl md:text-2xl text-navy leading-relaxed text-center max-w-3xl mx-auto mt-14">
            Our goal is not simply to help you get through PA school. It is to
            help you become a more capable, intentional, and confident
            clinician.
          </p>
        </div>
      </section>

      {/* 5. Why PA Mentor Studio */}
      <section className="py-20 md:py-28 border-b border-border">
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-14">
            <p className={`${eyebrowClass} mb-4`}>Why PA Mentor Studio</p>
            <h2 className="font-heading text-3xl md:text-4xl font-semibold text-foreground leading-tight">
              Education with intention.
            </h2>
          </div>
          <ul
            role="list"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12"
          >
            {valueProps.map(({ icon: Icon, title, body }) => (
              <li key={title}>
                <Icon
                  size={24}
                  strokeWidth={1.5}
                  className="text-studio-blue mb-4"
                  aria-hidden
                />
                <h3 className="font-heading text-lg font-semibold text-foreground mb-2">
                  {title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6. Professional credibility */}
      <section className="py-16 md:py-20 bg-mist">
        <div className="max-w-5xl mx-auto px-6 pb-16 md:pb-20 border-b border-powder">
          <h2 className="sr-only">Professional credentials</h2>
          <ul
            role="list"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {credentials.map((item) => (
              <li key={item.stat} className="border-l-2 border-studio-blue pl-4">
                <p className="font-heading text-lg font-semibold text-navy mb-1">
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

      {/* 7. Founder introduction */}
      <section className="pb-20 md:pb-28 bg-mist">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-12 items-start">
            <div className="max-w-[240px]">
              <Image
                src="/images/michelle.jpg"
                alt="Dr. Michelle Strange, founder of PA Mentor Studio"
                width={480}
                height={640}
                className="w-full h-auto rounded"
              />
            </div>

            <div>
              <p className={`${eyebrowClass} mb-5`}>Meet the Founder</p>
              <h2 className="font-heading text-3xl md:text-4xl font-semibold text-foreground leading-tight mb-6">
                Designed by an educator. Built for future clinicians.
              </h2>
              <p className="font-heading text-lg font-semibold text-navy">
                Dr. Michelle Strange, DMSc, PA-C, RDCS (AE)(PE)
              </p>
              <p className="text-sm text-muted-foreground mb-6">
                Founder of PA Mentor Studio
              </p>
              <div className="space-y-4 text-muted-foreground leading-relaxed mb-8 max-w-2xl">
                <p>
                  As a physician assistant with clinical experience in
                  cardiology and experience in PA education since 2019, I have
                  had the opportunity to support students throughout their
                  development as future healthcare professionals.
                </p>
                <p>
                  Through teaching, clinical instruction, simulation, and
                  student development, I have seen the challenges students
                  encounter as they move from foundational sciences to clinical
                  reasoning and patient care.
                </p>
                <p>
                  PA Mentor Studio was created to provide intentional
                  educational resources that support that journey.
                </p>
                <p>
                  My philosophy is simple: education should do more than
                  prepare students for their next examination. It should
                  prepare them for the patients they will one day care for.
                </p>
              </div>
              <Link
                href="/about"
                className="text-sm text-navy underline underline-offset-2 hover:text-primary transition-colors"
              >
                Learn More About the Founder
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Philosophy quote */}
      <section className="py-20 md:py-28 bg-primary">
        <div className="max-w-3xl mx-auto px-6">
          <blockquote className="border-l-2 border-powder pl-8">
            <p className="font-heading text-2xl md:text-3xl text-primary-foreground leading-relaxed italic mb-6">
              &ldquo;The goal of PA education is not simply to know more
              medicine. It is to understand how to use that knowledge to care
              for patients.&rdquo;
            </p>
            <footer className="text-sm text-powder">
              PA Mentor Studio
            </footer>
          </blockquote>
        </div>
      </section>

      {/* 9. Newsletter */}
      <section
        id="newsletter"
        className="py-20 md:py-28 bg-mist scroll-mt-16"
      >
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <div>
            <p className={`${eyebrowClass} mb-4`}>The Studio Newsletter</p>
            <h2 className="font-heading text-3xl md:text-4xl font-semibold text-foreground leading-tight mb-6">
              A little guidance for every stage.
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Receive practical learning strategies, clinical insights,
              educational resources, and updates on new products designed to
              support your PA journey.
            </p>
          </div>
          <div className="w-full max-w-md md:justify-self-end">
            <SubscribeForm
              idPrefix="home-newsletter"
              submitLabel="Join the Studio"
              successMessage="Thank you for joining. Keep an eye on your inbox, including your spam folder, for updates from PA Mentor Studio."
              showStage
            />
          </div>
        </div>
      </section>

      {/* 10. Final call to action */}
      <CtaSection
        heading="Your next step starts here."
        body="Wherever you are in your PA journey, find resources designed to help you move forward with greater understanding, purpose, and confidence."
        ctaLabel="Explore Educational Resources"
        ctaHref="#resources"
        variant="brand"
      />
    </>
  );
}
