import type { Metadata } from "next";
import { pageSeo } from "@/lib/seo";
import SubPageShell from "@/components/SubPageShell";

export const metadata: Metadata = {
  ...pageSeo("/privacy-policy/"),
  title: "Privacy Policy & Data Protection | Sanjana International",
  description:
    "Privacy Policy, Cookie Policy, and candidate data protection standards of M/S Sanjana International (RL-711).",
};

export default function PrivacyPolicyPage() {
  return (
    <SubPageShell active="/privacy-policy">
      <div className="max-w-[920px] mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16 font-['Inter',sans-serif] space-y-6 text-[#374151]">
        <div>
          <p className="text-[#cc0a2f] text-[13px] font-semibold uppercase tracking-wide">
            M/S Sanjana International · RL-711
          </p>
          <h1 className="text-[32px] sm:text-[40px] font-bold text-[#151719] tracking-tight mt-1">
            Privacy Policy &amp; Cookie Notice
          </h1>
          <p className="text-[14px] text-[#737783] mt-1">Last updated: December 2026</p>
        </div>

        <section className="space-y-2">
          <h2 className="text-[20px] font-bold text-[#151719]">1. Candidate Data &amp; Sensitive Information</h2>
          <p className="leading-relaxed">
            M/S Sanjana International (Recruiting Licence RL-711, OTIT Sending Org BGD000036) collects candidate
            application details solely for lawful overseas recruitment and employment coordination. Sensitive documents
            and personal identifiers—including Passport numbers, NID, Visa status, and uploaded CVs—are stored securely
            and are <strong>never</strong> transmitted to Meta Pixel, Google Analytics, or any third-party advertising
            platform.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-[20px] font-bold text-[#151719]">2. Analytics, Cookies &amp; Ad Measurement</h2>
          <p className="leading-relaxed">
            We use Meta Pixel, Meta Conversions API (with Automatic Advanced Matching disabled), Google Tag Manager, and
            Google Analytics 4 strictly to measure aggregate website visits, job listing views, and completed application
            submissions. You may accept or decline analytics cookies at any time using the cookie consent banner.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-[20px] font-bold text-[#151719]">3. Contact &amp; Data Requests</h2>
          <p className="leading-relaxed">
            For questions, data access, or deletion requests, please contact us at{" "}
            <a href="mailto:info@sanjanahr.com" className="text-[#cc0a2f] font-semibold hover:underline">
              info@sanjanahr.com
            </a>{" "}
            or visit our Dhaka Head Office (Shatabdi Center, 292 Inner Circular Road, 6-G, Fakirapool, Dhaka-1000).
          </p>
        </section>
      </div>
    </SubPageShell>
  );
}
