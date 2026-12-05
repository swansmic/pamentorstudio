import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/page-header";
import { ContentSection } from "@/components/sections/content-section";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Privacy Policy",
  description: "PA Mentor Studio privacy policy: how we collect, use, and protect your information.",
  path: "/privacy",
  noIndex: true,
});

export default function PrivacyPage() {
  return (
    <>
      <PageHeader label="Legal" title="Privacy Policy" />
      <ContentSection narrow>
        <div className="prose prose-editorial prose-sm max-w-none text-muted-foreground">
          <p className="text-xs text-muted-foreground mb-8">
            Last updated: December 5, 2026
          </p>

          <p className="leading-relaxed">
            At PA Mentor Studio, your privacy is important. PA Mentor Studio
            provides digital educational resources for physician assistant
            students and new PAs. This Privacy Policy explains what
            information we collect, how we use it, and the choices you have
            when you visit pamentorstudio.com, subscribe to our emails, or
            purchase or use our educational resources.
          </p>

          <h2>Information We Collect</h2>
          <p className="leading-relaxed">
            We may collect information you voluntarily provide, including:
          </p>
          <ul>
            <li>Name</li>
            <li>Email address</li>
            <li>
              Your stage of PA education (for example, accepted, didactic,
              clinical year, or graduating), if you choose to share it when
              signing up for emails
            </li>
            <li>
              Purchase information, such as the resources you buy, order
              details, and billing name and address
            </li>
            <li>Messages and support requests you send us</li>
          </ul>
          <p className="leading-relaxed">
            We do not ask for your academic records, grades, or program
            evaluations, and we ask that you never send us patient names or
            any other patient-identifying information.
          </p>
          <p className="leading-relaxed">
            If you previously applied for admissions coaching or registered
            for a webinar or masterclass, we retain the information you
            provided at that time and handle it as described in this policy.
          </p>
          <p className="leading-relaxed">
            When you visit our website, we may also automatically collect
            certain technical information such as:
          </p>
          <ul>
            <li>IP address</li>
            <li>Browser type</li>
            <li>Device information</li>
            <li>Pages visited</li>
            <li>Time spent on the site</li>
            <li>Referral source</li>
          </ul>
          <p className="leading-relaxed">
            This information is collected through cookies and analytics
            technologies, including Vercel Analytics, Microsoft Clarity, and
            Meta Pixel.
          </p>

          <h2>How We Use Your Information</h2>
          <p className="leading-relaxed">We use your information to:</p>
          <ul>
            <li>Deliver the educational resources you purchase or request</li>
            <li>Process payments and send order confirmations and receipts</li>
            <li>Respond to questions and provide customer support</li>
            <li>
              Send newsletters, learning strategies, and updates on new
              resources if you choose to subscribe
            </li>
            <li>
              Tailor the emails and resources we send to your stage of PA
              education, if you share it
            </li>
            <li>Improve our website and educational resources</li>
            <li>Measure advertising performance</li>
            <li>Prevent fraud and maintain website security</li>
            <li>Meet our legal, tax, and accounting obligations</li>
          </ul>

          <h2>Email Communications</h2>
          <p className="leading-relaxed">
            If you subscribe to our email list or purchase a resource, you may
            receive transactional emails (such as order confirmations and
            access instructions) and educational emails from PA Mentor
            Studio. You may unsubscribe from marketing and newsletter emails
            at any time by clicking the unsubscribe link included in every
            such email. Transactional emails related to a purchase may still
            be sent.
          </p>

          <h2>Payments</h2>
          <p className="leading-relaxed">
            Payments are securely processed through Stripe. PA Mentor Studio
            does not store your full payment card information.
          </p>

          <h2>Cookies and Advertising</h2>
          <p className="leading-relaxed">
            Our website uses cookies and similar technologies to improve your
            experience and understand how visitors use our site.
          </p>
          <p className="leading-relaxed">
            We use Meta Pixel and other analytics tools to measure advertising
            performance and provide more relevant advertising.
          </p>
          <p className="leading-relaxed">
            We use Microsoft Clarity to understand how visitors interact with
            our site through tools such as session recordings and heatmaps.
            Clarity helps us identify usability issues and improve the site
            experience.
          </p>
          <p className="leading-relaxed">
            You can adjust your browser settings to refuse cookies, although
            some features of the website may not function properly.
          </p>

          <h2>California Privacy Rights (CCPA/CPRA)</h2>
          <p className="leading-relaxed">
            If you are a California resident, the California Consumer Privacy
            Act, as amended by the California Privacy Rights Act, gives you
            additional rights over your personal information, including the
            right to:
          </p>
          <ul>
            <li>Know what personal information we collect and how it is used</li>
            <li>Delete personal information we have collected from you, subject to certain exceptions</li>
            <li>Correct inaccurate personal information</li>
            <li>Opt out of the &ldquo;sale&rdquo; or &ldquo;sharing&rdquo; of your personal information</li>
            <li>Non-discrimination for exercising your privacy rights</li>
          </ul>
          <p className="leading-relaxed">
            Our use of Meta Pixel to measure and improve advertising
            performance may be considered &ldquo;sharing&rdquo; personal
            information for cross-context behavioral advertising under
            California law. We do not sell personal information for money.
          </p>
          <p className="leading-relaxed">
            To opt out of this sharing, or to exercise any other California
            privacy right, contact us at{" "}
            <a href="mailto:michelle@pamentorstudio.com">michelle@pamentorstudio.com</a>{" "}
            with the subject line &ldquo;California Privacy Request,&rdquo; or
            adjust your cookie and ad-tracking settings through your browser
            or device.
          </p>

          <h2>Third-Party Services</h2>
          <p className="leading-relaxed">
            We may use trusted third-party providers including:
          </p>
          <ul>
            <li>Stripe (payment processing)</li>
            <li>Resend (transactional email delivery)</li>
            <li>Kit (email marketing)</li>
            <li>Meta (advertising analytics)</li>
            <li>Microsoft Clarity (behavior analytics)</li>
            <li>Vercel (website hosting and analytics)</li>
          </ul>
          <p className="leading-relaxed">
            If we use additional providers to deliver or host purchased
            educational resources, we will update this list. These providers
            maintain their own privacy policies governing how they process
            information.
          </p>

          <h2>No University Affiliation</h2>
          <p className="leading-relaxed">
            PA Mentor Studio is independent and is not affiliated with any
            university or PA program. We do not share your information with
            your PA program, and we do not receive information about you from
            your program.
          </p>

          <h2>Data Retention</h2>
          <p className="leading-relaxed">
            We keep personal information for as long as needed to provide
            your resources and support, maintain records of purchases, meet
            legal, tax, and accounting obligations, and resolve disputes.
            You may ask us to delete your information as described below.
          </p>

          <h2>Data Security</h2>
          <p className="leading-relaxed">
            We use reasonable administrative and technical safeguards designed
            to protect your personal information. However, no method of
            internet transmission or electronic storage is completely secure.
          </p>

          <h2>Your Rights</h2>
          <p className="leading-relaxed">You may request to:</p>
          <ul>
            <li>Access your personal information</li>
            <li>Correct inaccurate information</li>
            <li>Delete your personal information where applicable</li>
            <li>Opt out of marketing communications at any time</li>
          </ul>
          <p className="leading-relaxed">
            To make a request, contact us at{" "}
            <a href="mailto:michelle@pamentorstudio.com">michelle@pamentorstudio.com</a>.
          </p>

          <h2>Children&apos;s Privacy</h2>
          <p className="leading-relaxed">
            PA Mentor Studio&apos;s resources are designed for adult PA
            students and professionals. They are not intended for children
            under the age of 13, and we do not knowingly collect personal
            information from children.
          </p>

          <h2>Changes to This Policy</h2>
          <p className="leading-relaxed">
            We may update this Privacy Policy from time to time. Any updates
            will be posted on this page with a revised effective date.
          </p>

          <h2>Contact</h2>
          <p className="leading-relaxed">
            If you have questions about this Privacy Policy, please contact:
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
