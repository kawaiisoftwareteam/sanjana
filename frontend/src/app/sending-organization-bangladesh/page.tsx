import type { Metadata } from "next";
import Link from "next/link";
import SubPageShell from "@/components/SubPageShell";
import { pageSeo, SITE_URL } from "@/lib/seo";

const PATH = "/sending-organization-bangladesh/";

export const metadata: Metadata = {
  ...pageSeo(PATH),
  title: "Sending Organization in Bangladesh (সেন্ডিং অর্গানাইজেশন) | Sanjana International RL-711",
  description:
    "What is a sending organization in Bangladesh? How to verify one (BMET RL licence, OTIT approval) and how Sanjana International (RL-711, OTIT BGD000036) sends workers to Japan under SSW and TITP. বাংলায়ও পড়ুন।",
};

const faqsEn = [
  {
    q: "What is a sending organization in Bangladesh?",
    a: "A sending organization is an agency that is officially authorised to recruit, train and send workers abroad. For Japan's TITP and SSW programs, Bangladeshi agencies must hold a Bangladesh Government Recruiting Licence (RL number) and be approved by Japan's Organization for Technical Intern Training (OTIT).",
  },
  {
    q: "Is Sanjana International an approved sending organization?",
    a: "Yes. M/S Sanjana International holds Bangladesh Government Recruiting Licence RL-711 and is an OTIT-approved sending organization under ID BGD000036.",
  },
  {
    q: "How can I verify a sending organization before paying anything?",
    a: "Check that its RL licence number appears in the official BMET (Bureau of Manpower, Employment and Training) list of licensed recruiting agencies, and that its OTIT ID appears in the OTIT list of approved Bangladesh sending organizations. Never pay an agency that cannot show both.",
  },
  {
    q: "Which Japan programs does Sanjana International send workers for?",
    a: "Specified Skilled Worker (SSW), Technical Intern Training Program (TITP) and IT & Engineering placements, across sectors such as construction, nursing care, manufacturing, agriculture, food processing, automobile maintenance, building cleaning and hospitality.",
  },
  {
    q: "Where is Sanjana International located?",
    a: "Dhaka office: Shatabdi Center, 292 Inner Circular Road, 6-G (6th Floor), Fakirapool, Dhaka 1000, Bangladesh. Tokyo office: 433 Soft Town Aoyama, 3-1-24 Jingumae, Shibuya-ku, Tokyo 150-0001, Japan.",
  },
];

const faqsBn = [
  {
    q: "বাংলাদেশে সেন্ডিং অর্গানাইজেশন কী?",
    a: "সেন্ডিং অর্গানাইজেশন হলো সরকারিভাবে অনুমোদিত একটি প্রতিষ্ঠান, যারা বিদেশে কর্মী নির্বাচন, প্রশিক্ষণ ও প্রেরণ করে। জাপানের TITP ও SSW প্রোগ্রামের জন্য বাংলাদেশি এজেন্সির বাংলাদেশ সরকারের রিক্রুটিং লাইসেন্স (RL নম্বর) এবং জাপানের OTIT-এর অনুমোদন থাকতে হয়।",
  },
  {
    q: "সানজানা ইন্টারন্যাশনাল কি অনুমোদিত সেন্ডিং অর্গানাইজেশন?",
    a: "হ্যাঁ। এম/এস সানজানা ইন্টারন্যাশনালের রিক্রুটিং লাইসেন্স RL-711 এবং OTIT অনুমোদিত সেন্ডিং অর্গানাইজেশন আইডি BGD000036।",
  },
  {
    q: "টাকা দেওয়ার আগে একটি এজেন্সি আসল কি না কীভাবে যাচাই করব?",
    a: "BMET-এর লাইসেন্সপ্রাপ্ত রিক্রুটিং এজেন্সির তালিকায় এজেন্সির RL নম্বর আছে কি না এবং OTIT-এর বাংলাদেশি সেন্ডিং অর্গানাইজেশনের তালিকায় তাদের আইডি আছে কি না দেখুন। দুটোই দেখাতে না পারলে কোনো টাকা দেবেন না।",
  },
  {
    q: "সানজানা ইন্টারন্যাশনাল কোন কোন প্রোগ্রামে জাপানে কর্মী পাঠায়?",
    a: "স্পেসিফাইড স্কিলড ওয়ার্কার (SSW), টেকনিক্যাল ইন্টার্ন ট্রেইনিং প্রোগ্রাম (TITP) এবং আইটি ও ইঞ্জিনিয়ারিং প্লেসমেন্ট। সেক্টরগুলোর মধ্যে আছে কনস্ট্রাকশন, নার্সিং কেয়ার, ম্যানুফ্যাকচারিং, কৃষি, ফুড প্রসেসিং, অটোমোবাইল মেইনটেন্যান্স, বিল্ডিং ক্লিনিং ও হসপিটালিটি।",
  },
  {
    q: "সানজানা ইন্টারন্যাশনালের অফিস কোথায়?",
    a: "ঢাকা অফিস: শতাব্দী সেন্টার, ২৯২ ইনার সার্কুলার রোড, ৬-জি (৬ষ্ঠ তলা), ফকিরাপুল, ঢাকা ১০০০। টোকিও অফিস: 433 Soft Town Aoyama, 3-1-24 Jingumae, Shibuya-ku, Tokyo 150-0001।",
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Sending Organization in Bangladesh", item: `${SITE_URL}${PATH}` },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}${PATH}#webpage`,
    url: `${SITE_URL}${PATH}`,
    name: "Sending Organization in Bangladesh",
    inLanguage: ["en", "bn"],
    about: { "@id": `${SITE_URL}/#organization` },
    isPartOf: { "@id": `${SITE_URL}/#website` },
    dateModified: "2026-12-20",
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [...faqsEn, ...faqsBn].map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
];

function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="flex flex-col gap-3 mt-6">
      {items.map((f) => (
        <details key={f.q} className="group bg-white border border-black/10 rounded-2xl px-5 py-4">
          <summary className="cursor-pointer font-semibold text-[#171b1c] text-[16.5px] list-none flex justify-between gap-4">
            {f.q}
            <span className="text-[#c1262e] group-open:rotate-45 transition-transform">+</span>
          </summary>
          <p className="text-[#555] text-[15.5px] leading-relaxed mt-3">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export default function SendingOrganizationPage() {
  return (
    <SubPageShell active="/about">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="w-full bg-[#0c2230] text-white py-14 sm:py-20 px-4 sm:px-6 lg:px-12">
        <div className="max-w-[1000px] mx-auto">
          <span className="bg-[#c1262e] text-xs font-bold uppercase tracking-widest px-3.5 py-1 rounded-full">
            RL-711 · OTIT BGD000036
          </span>
          <h1 className="font-bold text-[32px] sm:text-[48px] leading-tight mt-4">
            Sending Organization in Bangladesh
          </h1>
          <p className="mt-3 text-white/80 text-lg">সেন্ডিং অর্গানাইজেশন ইন বাংলাদেশ (বিডি)</p>
        </div>
      </section>

      <article className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-12 py-12 sm:py-16 text-[#333]">
        <section lang="en">
          <h2 className="font-bold text-[#171b1c] text-[28px] sm:text-[34px]">What is a sending organization in Bangladesh?</h2>
          <p className="mt-4 text-[17px] leading-relaxed">
            A <strong>sending organization</strong> is an agency officially authorised to recruit, train and send workers abroad. For
            Japan&apos;s Technical Intern Training Program (TITP) and Specified Skilled Worker (SSW) program, a Bangladeshi agency needs both a
            Bangladesh Government <strong>Recruiting Licence (RL)</strong> and approval from Japan&apos;s{" "}
            <strong>Organization for Technical Intern Training (OTIT)</strong>.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed">
            <strong>M/S Sanjana International</strong> is a government-licensed sending organization in Dhaka, Bangladesh: Recruiting Licence{" "}
            <strong>RL-711</strong>, OTIT-approved ID <strong>BGD000036</strong>, with offices in Dhaka and Tokyo.
          </p>

          <h2 className="font-bold text-[#171b1c] text-[26px] sm:text-[30px] mt-12">How to verify a sending organization</h2>
          <ol className="list-decimal pl-6 mt-4 space-y-2 text-[17px] leading-relaxed">
            <li>
              Ask for the <strong>RL number</strong> and check it in the licensed recruiting agency list on the{" "}
              <a className="text-[#cc0a2f] underline" href="https://www.bmet.gov.bd" target="_blank" rel="noopener noreferrer">BMET website</a>.
            </li>
            <li>
              Ask for the <strong>OTIT ID</strong> and check it in the{" "}
              <a className="text-[#cc0a2f] underline" href="https://www.otit.go.jp" target="_blank" rel="noopener noreferrer">OTIT</a> list of approved
              Bangladesh sending organizations.
            </li>
            <li>Get a written contract and an official receipt. Do not pay anyone who refuses.</li>
          </ol>
          <p className="mt-4 text-[17px]">
            Our numbers: <strong>RL-711</strong> and <strong>BGD000036</strong>. See our{" "}
            <Link className="text-[#cc0a2f] underline" href="/ethical-recruitment/">ethical recruitment policy</Link>.
          </p>

          <h2 className="font-bold text-[#171b1c] text-[26px] sm:text-[30px] mt-12">What Sanjana International does</h2>
          <ul className="list-disc pl-6 mt-4 space-y-2 text-[17px] leading-relaxed">
            <li>Candidate sourcing and screening, and technical trade testing</li>
            <li>Japanese language training (JLPT / JFT)</li>
            <li>Medical coordination, COE and visa documentation</li>
            <li>Pre-departure orientation and ethical deployment</li>
          </ul>
          <p className="mt-4 text-[17px]">
            Programs: <Link className="text-[#cc0a2f] underline" href="/japan/ssw/">SSW</Link>,{" "}
            <Link className="text-[#cc0a2f] underline" href="/japan/titp/">TITP</Link>,{" "}
            <Link className="text-[#cc0a2f] underline" href="/japan/it-engineering/">IT &amp; Engineering</Link>. Employers:{" "}
            <Link className="text-[#cc0a2f] underline" href="/japan-employers/">Japan employers</Link>. Candidates:{" "}
            <Link className="text-[#cc0a2f] underline" href="/candidates/">register here</Link> or see{" "}
            <Link className="text-[#cc0a2f] underline" href="/jobs/">current jobs</Link>.
          </p>

          <h2 className="font-bold text-[#171b1c] text-[26px] sm:text-[30px] mt-12">Frequently asked questions</h2>
          <Faq items={faqsEn} />
        </section>

        <hr className="my-14 border-black/10" />

        <section lang="bn">
          <h2 className="font-bold text-[#171b1c] text-[28px] sm:text-[34px]">বাংলাদেশে সেন্ডিং অর্গানাইজেশন কী?</h2>
          <p className="mt-4 text-[17px] leading-relaxed">
            <strong>সেন্ডিং অর্গানাইজেশন</strong> হলো সরকারিভাবে অনুমোদিত প্রতিষ্ঠান, যারা বিদেশে কর্মী নির্বাচন, প্রশিক্ষণ ও প্রেরণ করে।
            জাপানের TITP ও SSW প্রোগ্রামের জন্য বাংলাদেশি এজেন্সির বাংলাদেশ সরকারের <strong>রিক্রুটিং লাইসেন্স (RL)</strong> এবং
            জাপানের <strong>OTIT</strong>-এর অনুমোদন লাগে।
          </p>
          <p className="mt-4 text-[17px] leading-relaxed">
            <strong>এম/এস সানজানা ইন্টারন্যাশনাল</strong> ঢাকা-ভিত্তিক সরকারি লাইসেন্সপ্রাপ্ত সেন্ডিং অর্গানাইজেশন। রিক্রুটিং লাইসেন্স{" "}
            <strong>RL-711</strong>, OTIT অনুমোদিত আইডি <strong>BGD000036</strong>। ঢাকা ও টোকিওতে আমাদের অফিস আছে।
          </p>

          <h2 className="font-bold text-[#171b1c] text-[26px] sm:text-[30px] mt-12">সেন্ডিং অর্গানাইজেশন কীভাবে যাচাই করবেন</h2>
          <ol className="list-decimal pl-6 mt-4 space-y-2 text-[17px] leading-relaxed">
            <li>এজেন্সির <strong>RL নম্বর</strong> চেয়ে BMET-এর লাইসেন্সপ্রাপ্ত রিক্রুটিং এজেন্সির তালিকায় মিলিয়ে নিন।</li>
            <li><strong>OTIT আইডি</strong> চেয়ে OTIT-এর অনুমোদিত বাংলাদেশি সেন্ডিং অর্গানাইজেশনের তালিকায় মিলিয়ে নিন।</li>
            <li>লিখিত চুক্তি ও অফিসিয়াল রসিদ নিন। যারা দিতে চায় না, তাদের টাকা দেবেন না।</li>
          </ol>

          <h2 className="font-bold text-[#171b1c] text-[26px] sm:text-[30px] mt-12">সানজানা ইন্টারন্যাশনাল কী কী সেবা দেয়</h2>
          <ul className="list-disc pl-6 mt-4 space-y-2 text-[17px] leading-relaxed">
            <li>প্রার্থী বাছাই, স্ক্রিনিং ও ট্রেড টেস্ট</li>
            <li>জাপানি ভাষা প্রশিক্ষণ (JLPT / JFT)</li>
            <li>মেডিকেল সমন্বয়, COE ও ভিসা ডকুমেন্টেশন</li>
            <li>প্রি-ডিপার্চার ওরিয়েন্টেশন ও নৈতিক প্রেরণ</li>
          </ul>
          <p className="mt-4 text-[17px]">
            যোগাযোগ: <a className="text-[#cc0a2f] underline" href="tel:+8801901850573">+880 1901-850573</a> ·{" "}
            <a className="text-[#cc0a2f] underline" href="mailto:info@sanjanahr.com">info@sanjanahr.com</a> ·{" "}
            <Link className="text-[#cc0a2f] underline" href="/contact/">যোগাযোগ পাতা</Link>
          </p>

          <h2 className="font-bold text-[#171b1c] text-[26px] sm:text-[30px] mt-12">সাধারণ জিজ্ঞাসা</h2>
          <Faq items={faqsBn} />
        </section>
      </article>
    </SubPageShell>
  );
}
