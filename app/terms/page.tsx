import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/page-header";
import { ContentSection } from "@/components/sections/content-section";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Terms of Service",
  description:
    "PA Mentor Studio terms of service governing use of the website and digital educational resources.",
  path: "/terms",
  noIndex: true,
});

export default function TermsPage() {
  return (
    <>
      <PageHeader label="Legal" title="Terms of Service" />
      <ContentSection narrow>
        <div className="prose prose-editorial prose-sm max-w-none text-muted-foreground">
          <p className="text-xs text-muted-foreground mb-8">
            Effective Date: December 5, 2026
          </p>

          <p className="leading-relaxed">
            Welcome to PA Mentor Studio (&ldquo;PA Mentor Studio,&rdquo;
            &ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;). These
            Terms of Service (&ldquo;Terms&rdquo;) govern your use of our
            website, emails, and digital educational resources. By accessing
            or using this website, or by purchasing or using our resources,
            you agree to be bound by these Terms.
          </p>
          <p className="leading-relaxed">
            If you do not agree to these Terms, please do not use this website
            or purchase our resources.
          </p>

          <h2>1. About PA Mentor Studio</h2>
          <p className="leading-relaxed">
            PA Mentor Studio provides digital educational resources for
            physician assistant (PA) students and new PAs, including
            resources for accepted students, didactic-year students,
            clinical-year students, and graduating students.
          </p>
          <p className="leading-relaxed">
            Our resources are supplemental. They are intended to complement,
            not replace, the curriculum, instruction, assessments, and
            policies of your PA program.
          </p>

          <h2>2. Educational Purposes Only; Not Medical Advice</h2>
          <p className="leading-relaxed">
            All content provided through PA Mentor Studio is for educational
            purposes only. Nothing on this website, in our emails, or in our
            resources should be interpreted as:
          </p>
          <ul>
            <li>Medical advice, or guidance for the diagnosis, treatment, or management of any individual patient</li>
            <li>A substitute for instruction from your PA program, faculty, preceptors, or supervising clinicians</li>
            <li>Academic advising on behalf of any university or PA program</li>
            <li>Legal, financial, or psychological advice</li>
          </ul>
          <p className="leading-relaxed">
            In clinical settings, always follow your supervising clinicians
            and preceptors, your institution&apos;s protocols, and current
            clinical guidelines. Medicine changes continually; while we work
            to keep our resources accurate and current, they may contain
            errors or become outdated. Verify clinical information against
            current primary references before relying on it.
          </p>
          <p className="leading-relaxed">
            Any opinions expressed are those of PA Mentor Studio and its
            founder and do not represent the views of any employer,
            university, accrediting organization, or professional
            association.
          </p>

          <h2>3. No Guarantee of Outcomes</h2>
          <p className="leading-relaxed">
            <strong>
              PA Mentor Studio does not guarantee any academic, examination,
              clinical, certification, licensing, or employment outcome.
            </strong>{" "}
            This includes, but is not limited to, course grades, OSCE or
            other assessment results, PANCE results, clinical rotation
            evaluations, graduation, or job offers.
          </p>
          <p className="leading-relaxed">
            Your results depend on many factors outside our control, including
            your own effort and preparation, your program&apos;s requirements,
            and your individual circumstances.
          </p>

          <h2>4. No University Affiliation</h2>
          <p className="leading-relaxed">
            PA Mentor Studio is independent. It is not affiliated with,
            endorsed by, sponsored by, or acting on behalf of any university,
            college, or PA program.
          </p>

          <h2>5. User Responsibilities</h2>
          <p className="leading-relaxed">By using this website and our resources, you agree to:</p>
          <ul>
            <li>Provide accurate information</li>
            <li>Use the website and resources lawfully</li>
            <li>Maintain the confidentiality of your account credentials (if applicable)</li>
            <li>Refrain from attempting to interfere with website functionality</li>
            <li>
              Use our resources in keeping with your PA program&apos;s academic
              integrity and assessment policies
            </li>
            <li>
              Never submit patient names or other patient-identifying
              information to PA Mentor Studio
            </li>
          </ul>

          <h2>6. License to Use Digital Resources</h2>
          <p className="leading-relaxed">
            When you purchase or download a resource, PA Mentor Studio grants
            you a limited, personal, non-exclusive, non-transferable license
            to access and use that resource for your own individual,
            non-commercial educational use. You may print or save copies for
            your personal study.
          </p>
          <p className="leading-relaxed">Unless we agree otherwise in writing, you may not:</p>
          <ul>
            <li>Share, resell, sublicense, or give away resources or access to them</li>
            <li>
              Upload resources to shared drives, file-sharing or document-sharing
              websites, group chats, or class folders
            </li>
            <li>Use resources to teach or train others for a fee, or as part of another product or course</li>
            <li>Remove copyright or other proprietary notices</li>
            <li>Use resources to train or develop artificial intelligence or machine-learning models</li>
          </ul>
          <p className="leading-relaxed">
            Group, cohort, or institutional use requires a separate written
            agreement. We may end your license if you breach these Terms.
          </p>

          <h2>7. Intellectual Property</h2>
          <p className="leading-relaxed">
            Unless otherwise stated, all content on this website and in our
            resources is the property of PA Mentor Studio and is protected by
            applicable copyright, trademark, and intellectual property laws.
          </p>
          <p className="leading-relaxed">This includes, but is not limited to:</p>
          <ul>
            <li>Educational resources and course materials</li>
            <li>Guides, workbooks, and templates</li>
            <li>PDFs</li>
            <li>Videos</li>
            <li>Blog articles and newsletters</li>
            <li>Educational frameworks</li>
            <li>Graphics</li>
            <li>Branding</li>
            <li>Logos</li>
            <li>Website design</li>
          </ul>
          <p className="leading-relaxed">
            Except as allowed by the license above, you may not reproduce,
            distribute, modify, or commercially use our content without prior
            written permission.
          </p>

          <h2>8. Purchases and Payments</h2>
          <p className="leading-relaxed">
            Payments are processed securely through Stripe. Prices are listed
            in U.S. dollars unless otherwise stated, and applicable taxes may
            be added at checkout.
          </p>
          <p className="leading-relaxed">
            By making a purchase, you authorize the applicable charges
            according to the selected payment option. If a resource is
            offered with a payment plan or subscription, you authorize
            recurring charges according to the schedule shown at checkout
            until the payment obligation is fulfilled or the subscription is
            canceled.
          </p>

          <h2>9. Delivery and Access</h2>
          <p className="leading-relaxed">
            Digital resources are delivered electronically, such as by
            download link, email, or access to an online platform. Any access
            period or other access terms for a resource will be stated at the
            time of purchase. We recommend saving downloadable files promptly.
          </p>
          <p className="leading-relaxed">
            We may update, correct, or improve resources over time. If you
            have trouble accessing a resource you purchased, contact us and
            we will work with you to resolve it.
          </p>

          <h2>10. Refund Policy</h2>
          <p className="leading-relaxed">
            Because digital resources can be accessed immediately after
            purchase, fees paid for digital products, courses, webinars,
            memberships, and other educational materials are non-refundable
            unless otherwise stated in writing at the time of purchase.
          </p>
          <p className="leading-relaxed">
            If a resource you purchased cannot be delivered or accessed
            because of a problem on our end that we cannot reasonably fix, or
            if PA Mentor Studio cancels a purchased offering, a refund or
            alternative solution may be offered at our discretion.
          </p>

          <h2>11. Prior Mentorship and Coaching Clients</h2>
          <p className="leading-relaxed">
            If you enrolled in a PA Mentor Studio admissions mentorship or
            coaching program before the Effective Date of these Terms, your
            enrollment agreement continues to govern those services,
            including payment schedules, refunds, and session scheduling.
            These Terms apply to your use of the website and any educational
            resources you purchase separately.
          </p>

          <h2>12. Website Availability</h2>
          <p className="leading-relaxed">
            We strive to keep our website available and functioning properly
            but cannot guarantee uninterrupted access.
          </p>
          <p className="leading-relaxed">
            We reserve the right to modify, suspend, or discontinue portions
            of the website or resources at any time.
          </p>

          <h2>13. Third-Party Services</h2>
          <p className="leading-relaxed">
            Our website may use third-party services, including but not
            limited to:
          </p>
          <ul>
            <li>Stripe</li>
            <li>Resend</li>
            <li>Kit</li>
            <li>Meta</li>
            <li>Microsoft Clarity</li>
            <li>Vercel</li>
          </ul>
          <p className="leading-relaxed">
            Your use of those services is governed by their respective terms
            and privacy policies.
          </p>

          <h2>14. Limitation of Liability</h2>
          <p className="leading-relaxed">
            To the fullest extent permitted by law, PA Mentor Studio shall not
            be liable for any indirect, incidental, consequential, special, or
            punitive damages arising from:
          </p>
          <ul>
            <li>Use of the website</li>
            <li>Educational resources or emails</li>
            <li>Reliance on any educational or clinical information we provide</li>
            <li>Academic, examination, clinical, or employment outcomes</li>
            <li>Technical issues</li>
            <li>Lost opportunities</li>
          </ul>
          <p className="leading-relaxed">
            Our total liability shall not exceed the amount you paid for the
            applicable resource giving rise to the claim.
          </p>

          <h2>15. Indemnification</h2>
          <p className="leading-relaxed">
            You agree to indemnify and hold harmless PA Mentor Studio and its
            owner from claims, damages, liabilities, and expenses arising from
            your misuse of the website or resources, violation of these Terms,
            or infringement of another person&apos;s rights.
          </p>

          <h2>16. Privacy</h2>
          <p className="leading-relaxed">
            Your use of this website is also governed by our{" "}
            <a href="/privacy">Privacy Policy</a>.
          </p>

          <h2>17. Governing Law</h2>
          <p className="leading-relaxed">
            These Terms shall be governed by and interpreted under the laws of
            the State of Michigan, without regard to its conflict of law
            principles.
          </p>
          <p className="leading-relaxed">
            Any disputes arising under these Terms shall be resolved in the
            appropriate state or federal courts located within Michigan.
          </p>

          <h2>18. Changes to These Terms</h2>
          <p className="leading-relaxed">
            We reserve the right to update these Terms at any time.
          </p>
          <p className="leading-relaxed">
            Any revisions will become effective upon posting to this page with
            an updated Effective Date. Continued use of the website after
            changes are posted constitutes acceptance of the revised Terms.
          </p>

          <h2>19. Contact Information</h2>
          <p className="leading-relaxed">
            If you have questions regarding these Terms, please contact:
          </p>
          <p className="leading-relaxed">
            Dr. Michelle Strange, DMSc, PA-C, RDCS (AE)(PE)
            <br />
            PA Mentor Studio
            <br />
            Email: <a href="mailto:michelle@pamentorstudio.com">michelle@pamentorstudio.com</a>
          </p>
        </div>
      </ContentSection>
    </>
  );
}
