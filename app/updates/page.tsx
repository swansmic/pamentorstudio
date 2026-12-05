import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/page-header";
import { ContentSection } from "@/components/sections/content-section";
import { SubscribeForm } from "./subscribe-form";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Stay Updated",
  description:
    "Join the PA Mentor Studio newsletter from Dr. Michelle Strange, DMSc, PA-C, for practical learning strategies, clinical insights, and updates on new educational resources for PA students.",
  path: "/updates",
});

const expectations = [
  {
    title: "Learning strategies",
    body: "Practical approaches to studying, retaining, and applying what you learn in PA school.",
  },
  {
    title: "Clinical insights",
    body: "Perspective on connecting classroom knowledge to clinical reasoning and patient care.",
  },
  {
    title: "New resources",
    body: "Updates when new educational resources are released for your stage of PA education.",
  },
];

export default function UpdatesPage() {
  return (
    <>
      <PageHeader
        label="Stay Updated"
        title="A little guidance for every stage."
        description="Join the PA Mentor Studio newsletter from Dr. Michelle Strange, DMSc, PA-C, PA educator and founder. Whether you are newly accepted, in your didactic or clinical year, or preparing to practice, you will receive guidance designed for where you are."
      />

      <ContentSection>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="font-heading text-2xl font-semibold text-foreground mb-8">
              What you&apos;ll receive
            </h2>
            <ul role="list" className="space-y-6">
              {expectations.map((item) => (
                <li key={item.title} className="border-l-2 border-accent pl-5">
                  <p className="font-heading text-lg font-semibold text-foreground mb-1">
                    {item.title}
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.body}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div className="w-full max-w-md md:justify-self-end">
            <SubscribeForm
              showStage
              successMessage="Thank you for signing up. Keep an eye on your inbox, including your spam folder, for updates from PA Mentor Studio."
            />
          </div>
        </div>
      </ContentSection>
    </>
  );
}
