import type { Metadata } from "next";
import { pageSeo } from "@/lib/seo";
import Link from "next/link";
import SubPageShell from "@/components/SubPageShell";
import FaqSection from "@/components/FaqSection";
import EmployerInquiryForm from "./EmployerInquiryForm";

export const metadata: Metadata = {
  ...pageSeo("/japan-employers/"),
  title: "For Japanese Employers | Sanjana International - OTIT BGD000036 & RL-711",
  description:
    "Dedicated recruitment solutions for Japanese companies, supervising organizations (監理団体), and Registered Support Organizations (登録支援機関). Hire pre-trained Bangladeshi SSW, TITP, and IT/Engineering talent.",
};

const advantages = [
  {
    badge: "01 · Compliance",
    title: "MoEWOE Approved · OTIT Listed (BGD000036)",
    desc: "Government-licensed under Bangladesh Recruiting Licence RL-711 (MoEWOE) and listed by Japan's OTIT under BGD000036 on both the Technical Intern and tentative ESD lists.",
  },
  {
    badge: "02 · Language",
    title: "JLPT N4 / JFT-Basic A2 Ready",
    desc: "Candidates undergo intensive Japanese language instruction, 5S shopfloor discipline, and Hou-Ren-So (報連相) workplace communication training.",
  },
  {
    badge: "03 · Skill Verified",
    title: "Practical Trade Testing & Video Proof",
    desc: "Supervised hands-on technical evaluations in Construction, Manufacturing, Nursing Care, Agriculture, and Automotive maintenance—with video recordings provided.",
  },
  {
    badge: "04 · Local Support",
    title: "Shibuya Tokyo Coordination Office",
    desc: "Direct bilingual support in Tokyo (03-6910-5465) alongside our Dhaka headquarters for rapid document processing, COE coordination, and post-arrival follow-up.",
  },
  {
    badge: "05 · Zero Hidden Fees",
    title: "Transparent & Ethical Deployment",
    desc: "Strict adherence to bilateral sending frameworks so workers arrive motivated, debt-free, and committed to long-term retention.",
  },
  {
    badge: "06 · Fast Turnaround",
    title: "Quick Candidate Shortlists",
    desc: "Immediate access to pre-screened, medical-checked candidates ready for online or in-person Dhaka interviews.",
  },
];

const pathways = [
  {
    tag: "SSW (特定技能)",
    title: "Specified Skilled Worker (Type-1 & Type-2)",
    text: "Immediate work-ready talent across Construction, Nursing Care, Agriculture, Manufacturing, Food Service, Building Cleaning, and Automotive.",
    href: "/japan/ssw",
  },
  {
    tag: "TITP / 2027 ESD",
    title: "Technical Intern Training & ESD Framework",
    text: "Structured 3–5 year skill transfer programs aligned with Japan's 2027 Employment for Skill Development (育成就労制度) transition.",
    href: "/japan/titp",
  },
  {
    tag: "Engineer Visa (技人国)",
    title: "IT, CAD & Engineering Professionals",
    text: "University-graduate software engineers, civil/electrical engineers, and CAD specialists for long-term corporate roles in Japan.",
    href: "/japan/it-engineering",
  },
];

const steps = [
  { n: "01", title: "Submit Manpower Request", text: "Share your industry, required headcount, salary package, and target joining schedule." },
  { n: "02", title: "Candidate Shortlisting", text: "We screen our N4/N3 and trade-tested database to present qualified bilingual profiles." },
  { n: "03", title: "Interviews & Trade Tests", text: "Conduct online interviews or visit Dhaka for practical workshop evaluations." },
  { n: "04", title: "COE, Visa & Deployment", text: "We coordinate medicals, BMET clearances, pre-departure orientation, and flight arrival." },
];

const faqs = [
  { q: "How can a Japanese company hire workers from Bangladesh?", a: "Submit a manpower request with your industry, headcount, salary package and joining schedule. We shortlist candidates, arrange interviews and trade tests, then coordinate COE, visa and deployment." },
  { q: "Which visa programs do you support?", a: "Specified Skilled Worker (Type-1 and Type-2), Technical Intern Training and the ESD framework, and IT, CAD and engineering professionals." },
  { q: "Can we interview candidates from Japan?", a: "Yes. Interviews can be conducted online, or you can visit Dhaka for practical workshop evaluations." },
  { q: "How fast can we receive a candidate shortlist?", a: "We prepare a shortlist as soon as possible and will let you know as soon as it is ready." },
  { q: "Do you have an office in Japan?", a: "Yes. Our Tokyo coordination office in Shibuya supports COE coordination and post-arrival follow-up. Telephone: 03-6910-5465." },
];

export default function JapaneseEmployersPage() {
  return (
    <SubPageShell active="/japan-employers">
      {/* Full-bleed Hero (without dark background overlay) */}
      <section className="relative w-full min-h-[540px] sm:min-h-[600px] flex items-center overflow-hidden text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/employers-confident.webp"
          alt="Japanese and Bangladeshi recruitment professionals in a modern office"
          className="absolute inset-0 size-full object-cover object-center"
        />
        <div className="relative z-10 w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-12 py-16 sm:py-24">
          <div className="max-w-[740px] space-y-5 [text-shadow:0_2px_12px_rgba(0,0,0,0.7)]">
            <div className="inline-flex flex-wrap items-center gap-2">
              <span className="bg-[#cc0a2f] text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow">
                For Japanese Employers · 日本企業様向け
              </span>
              <span className="bg-black/45 backdrop-blur-xs text-white text-xs font-semibold px-3 py-1 rounded-full">
                OTIT: BGD000036 · RL-711
              </span>
            </div>
            <h1 className="text-[34px] sm:text-[50px] font-bold tracking-tight leading-[1.1]">
              Trusted Bangladeshi Talent for Your Workforce in Japan
            </h1>
            <p className="text-white text-[16px] sm:text-[18.5px] leading-relaxed">
              We partner with Japanese employers, supervising organizations (監理団体), and Registered Support
              Organizations (登録支援機関) to supply disciplined, Japanese-speaking, and trade-tested professionals
              across SSW, TITP, and Engineering visas.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#employer-inquiry"
                className="h-[50px] px-7 rounded-[12px] bg-[#cc0a2f] hover:bg-[#a60826] text-white font-bold text-[15.5px] inline-flex items-center justify-center transition-colors shadow-lg [text-shadow:none]"
              >
                Request Candidates Now
              </a>
              <a
                href="tel:+81369105465"
                className="h-[50px] px-6 rounded-[12px] border border-white/40 bg-black/35 hover:bg-black/50 backdrop-blur-xs text-white font-semibold text-[15.5px] inline-flex items-center justify-center transition-colors"
              >
                Tokyo Office: 03-6910-5465
              </a>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 max-w-[580px]">
              <div className="rounded-xl bg-black/25 backdrop-blur-md border border-white/25 px-4 py-3 shadow-sm">
                <p className="text-2xl font-bold">25+ Years</p>
                <p className="text-xs text-white/90">Management Expertise</p>
              </div>
              <div className="rounded-xl bg-black/25 backdrop-blur-md border border-white/25 px-4 py-3 shadow-sm">
                <p className="text-2xl font-bold">19 Fields</p>
                <p className="text-xs text-white/90">SSW &amp; TITP Sectors</p>
              </div>
              <div className="rounded-xl bg-black/25 backdrop-blur-md border border-white/25 px-4 py-3 shadow-sm">
                <p className="text-2xl font-bold">Dhaka &amp; Tokyo</p>
                <p className="text-xs text-white/90">Bilingual Coordination</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modern Recruitment & Assessment Facility Banner */}
      <section className="w-full py-14 sm:py-18 px-4 sm:px-6 lg:px-12 bg-[#f8f9fb] border-b border-black/5">
        <div className="max-w-[1520px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-[16/10]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/employers-recruitment-office.webp"
                alt="Well-equipped recruitment and candidate assessment office"
                className="size-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent flex items-end p-6 sm:p-8">
                <div>
                  <p className="font-bold text-lg sm:text-xl text-white">
                    Dedicated Interview &amp; Recruitment Infrastructure
                  </p>
                  <p className="text-white/80 text-xs sm:text-sm mt-1">
                    Structured online interviews, CBT/trade screening, and bilingual dossier preparation in Dhaka.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-6 space-y-4">
            <p className="text-[#cc0a2f] text-sm font-semibold uppercase tracking-wider">
              End-to-End Employer Support
            </p>
            <h2 className="text-[26px] sm:text-[36px] font-bold text-[#151719] tracking-tight leading-[1.15]">
              Seamless Screening, Online Interviews &amp; Documentation
            </h2>
            <p className="text-[#5c606b] text-[15.5px] leading-relaxed">
              Our Dhaka recruitment center is equipped with dedicated interview rooms, computer-based language
              assessment stations, and bilingual coordinators so Japanese companies can evaluate shortlisted candidates
              effortlessly from Japan or in person.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="#employer-inquiry"
                className="h-[46px] px-6 rounded-[10px] bg-[#0c2230] hover:bg-[#151719] text-white font-semibold text-[14.5px] inline-flex items-center justify-center transition-colors"
              >
                Schedule Candidate Interviews
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Why Japanese Employers Choose Us */}
      <section className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-12 bg-white">
        <div className="max-w-[1520px] mx-auto space-y-10">
          <div className="max-w-[760px]">
            <p className="text-[#cc0a2f] text-sm font-semibold uppercase tracking-wider">Why Sanjana International</p>
            <h2 className="text-[28px] sm:text-[38px] font-bold text-[#151719] tracking-tight mt-1">
              Built for Japanese Quality, Safety &amp; Compliance Standards
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {advantages.map((a) => (
              <div
                key={a.title}
                className="rounded-2xl border border-black/8 bg-[#f8f9fb] p-6 sm:p-7 hover:border-[#cc0a2f]/40 transition-colors"
              >
                <span className="text-xs font-bold uppercase tracking-wider text-[#cc0a2f]">{a.badge}</span>
                <h3 className="text-[19px] font-bold text-[#151719] mt-2">{a.title}</h3>
                <p className="text-[#5c606b] text-[14.5px] leading-relaxed mt-2">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visa Pathways */}
      <section className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-12 bg-[#fff5f5] border-y border-black/5">
        <div className="max-w-[1520px] mx-auto space-y-8">
          <div className="max-w-[760px]">
            <p className="text-[#cc0a2f] text-sm font-semibold uppercase tracking-wider">Recruitment Pathways</p>
            <h2 className="text-[28px] sm:text-[36px] font-bold text-[#151719] tracking-tight mt-1">
              Flexible Hiring Programs for Every Industry
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pathways.map((p) => (
              <div key={p.title} className="rounded-2xl bg-white border border-black/5 shadow-sm p-6 sm:p-7 flex flex-col">
                <span className="w-fit rounded-full bg-[#fff0f2] px-3 py-1 text-xs font-bold text-[#cc0a2f]">
                  {p.tag}
                </span>
                <h3 className="text-[20px] font-bold text-[#151719] mt-3">{p.title}</h3>
                <p className="text-[#5c606b] text-[14.5px] leading-relaxed mt-2 flex-1">{p.text}</p>
                <Link href={p.href} className="mt-5 text-sm font-bold text-[#cc0a2f] hover:underline">
                  Explore program details →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Step Hiring Process */}
      <section className="w-full py-16 px-4 sm:px-6 lg:px-12 bg-white">
        <div className="max-w-[1520px] mx-auto space-y-8">
          <h2 className="text-[26px] sm:text-[34px] font-bold text-[#151719] tracking-tight">
            Simple 4-Step Hiring Workflow
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((s) => (
              <div key={s.n} className="rounded-2xl border border-black/8 p-6 bg-white shadow-xs">
                <span className="text-3xl font-extrabold text-[#cc0a2f]/25">{s.n}</span>
                <h3 className="text-[17px] font-bold text-[#151719] mt-2">{s.title}</h3>
                <p className="text-[14px] text-[#5c606b] mt-1.5 leading-relaxed">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Employer Inquiry Form */}
      <section id="employer-inquiry" className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-12 bg-[#f4f5f7]">
        <div className="max-w-[1040px] mx-auto rounded-3xl bg-white border border-black/5 shadow-md p-6 sm:p-10">
          <div className="mb-8">
            <p className="text-[#cc0a2f] text-sm font-semibold uppercase tracking-wider">
              Employer Recruitment Request
            </p>
            <h2 className="text-[26px] sm:text-[34px] font-bold text-[#151719] tracking-tight mt-1">
              Submit Your Hiring Requirements
            </h2>
            <p className="text-[#5c606b] text-[15.5px] mt-2">
              Tell us about your staffing needs in Japan. Our Tokyo and Dhaka team will prepare a tailored candidate
              shortlist and deployment timeline.
            </p>
          </div>
          <EmployerInquiryForm />
        </div>
      </section>

      <FaqSection title="Japanese Employers: Frequently Asked Questions" items={faqs} />
    </SubPageShell>
  );
}
