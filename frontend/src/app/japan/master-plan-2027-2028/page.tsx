import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { pageSeo } from "@/lib/seo";
import SubPageShell from "@/components/SubPageShell";
import { AllocationChart, OutputChart, Panel, VisaDonut, YearTimeline } from "./charts";
import GrowOnView from "./GrowOnView";
import { esdpFeatured, esdpMore, onDemand } from "./data";

export const metadata: Metadata = {
  ...pageSeo("/japan/master-plan-2027-2028/"),
  title: "Master Plan 2027–2028 | Bangladesh to Japan - Sanjana International",
  description:
    "Sanjana International's two-year plan to deploy 300–390 Japanese-proficient Bangladeshi professionals to Japan through SSW, ESDP and student visa pathways.",
};

const shell = "mx-auto max-w-[1280px]";
const pad = "px-4 sm:px-6 lg:px-12";
const h2 = "text-balance font-bold leading-[1.12] text-[30px] sm:text-[44px]";

function Intro({ title, children, dark = false }: { title: string; children: ReactNode; dark?: boolean }) {
  return (
    <div className="max-w-[760px]">
      <h2 className={`${h2} ${dark ? "text-white" : "text-[#171b1c]"}`}>{title}</h2>
      <p className={`mt-4 text-[17px] leading-relaxed sm:text-lg ${dark ? "text-white/80" : "text-[#555]"}`}>{children}</p>
    </div>
  );
}

const headline = [
  ["400–500", "students enrolled"],
  ["310–390", "qualified candidates"],
  ["78%", "average target pass rate"],
  ["4 to 6", "daily batches, 2027 to 2028"],
];

const phases = [
  { months: "Months 1–3", ticks: [1, 2, 3], name: "Phase 1: JLPT N5", target: "Basic proficiency", focus: "Foundational Japanese, grammar and workplace etiquette.", bg: "bg-[#14506f]" },
  { months: "Months 4–6", ticks: [4, 5, 6], name: "Phase 2: JLPT N4 / JFT-Basic (A2)", target: "75–80% pass", focus: "Professional Japanese, SSW skill test and interview preparation.", bg: "bg-[#c1262e]" },
];

const cycleFacts = [
  ["2", "cycles per year"],
  ["4", "batches per day in 2027"],
  ["20–25", "students per batch"],
  ["80–100", "students per cycle in 2027"],
];

const changes = [
  ["Daily active batches", "4", "6"],
  ["Students per 6-month cycle", "80–100", "120–150"],
  ["Target pass rate", "75%", "78–80%"],
];

export default function MasterPlanPage() {
  return (
    <SubPageShell active="/japan/master-plan-2027-2028">
      {/* Hero */}
      <section className={`relative isolate flex min-h-[620px] items-center overflow-hidden bg-[#0c2230] pb-32 pt-16 text-white sm:min-h-[740px] sm:pb-40 ${pad}`}>
        <img
          src="/images/japan-bridge.jpg"
          alt="Two people in kimono walking towards a pagoda in Kyoto at dusk"
          fetchPriority="high"
          className="absolute inset-y-0 right-0 -z-20 size-full object-cover object-[62%_50%] lg:w-[72%]"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#0c2230]/70 lg:bg-transparent lg:bg-linear-to-r lg:from-[#0c2230] lg:from-28% lg:via-[#0c2230]/70 lg:via-50% lg:to-transparent lg:to-75%" />
        <div className={`${shell} w-full`}>
          <h1 className="break-keep text-balance text-[40px] font-bold leading-[1.02] sm:text-[60px]">Master Plan 2027–2028</h1>
          <p className="mt-6 whitespace-nowrap text-[clamp(50px,17.5vw,150px)] font-bold leading-[0.9] text-[#f2c879] sm:text-[150px] lg:text-[170px]">300–390</p>
          <p className="mt-6 max-w-[600px] text-[20px] font-medium leading-snug sm:text-[26px]">
            skilled, Japanese-proficient Bangladeshi professionals deployed to Japan over two years.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/japan-employers" className="rounded-xl bg-[#c1262e] px-6 py-3.5 font-bold text-white transition-colors hover:bg-[#a61e25]">Partner as a Japanese employer</Link>
            <Link href="/candidates" className="rounded-xl bg-white px-6 py-3.5 font-bold text-[#0c2230] transition-colors hover:bg-white/85">Register as a candidate</Link>
          </div>
        </div>
      </section>

      {/* Headline numbers, vision and mission */}
      <section className={`bg-white pb-16 sm:pb-28 ${pad}`}>
        <div className={shell}>
          <dl className="relative -mt-20 grid grid-cols-2 gap-x-6 gap-y-8 rounded-3xl bg-white p-7 shadow-[0_18px_50px_-18px_rgba(12,34,48,0.35)] sm:p-10 lg:grid-cols-4">
            {headline.map(([n, l]) => (
              <div key={l} className="flex flex-col-reverse justify-end">
                <dt className="mt-2 text-[16px] leading-snug text-[#555]">{l}</dt>
                <dd className="whitespace-nowrap text-[clamp(23px,7vw,30px)] font-bold leading-none text-[#171b1c] sm:text-[46px]">{n}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-16 grid items-center gap-12 sm:mt-28 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
            <div>
              <h2 className="text-xl font-bold text-[#c1262e]">Our vision</h2>
              <p className="mt-3 text-pretty text-[25px] font-semibold leading-[1.3] text-[#171b1c] sm:text-[36px]">
                Deploy 300–390 skilled, Japanese-proficient Bangladeshi professionals to Japan over two years through a transparent, high-compliance workforce pipeline.
              </p>
              <h2 className="mt-10 border-t border-black/10 pt-8 text-xl font-bold text-[#c1262e]">Our mission</h2>
              <p className="mt-3 text-lg leading-relaxed text-[#444] sm:text-xl sm:leading-relaxed">
                Deliver structured language training (JLPT N5/N4 and JFT-Basic), trade-specific preparation, and Japanese workplace discipline (5S, Hou-Ren-So) aligned with employer demand.
              </p>
            </div>
            <img src="/images/bangladesh-japan.jpg" alt="Red torii gate standing in a calm lake in Japan" loading="lazy" className="h-[320px] w-full rounded-3xl object-cover sm:h-[560px]" />
          </div>
        </div>
      </section>

      {/* Training */}
      <section className={`bg-[#f6f3ee] py-16 sm:py-28 ${pad}`}>
        <div className={shell}>
          <Intro title="Six months from first lesson to interview">
            Every course runs in two phases of three months. Language comes first, then the tests and interview preparation that lead to a job.
          </Intro>
          <ol className="mt-12 grid gap-1 overflow-hidden rounded-3xl md:grid-cols-2">
            {phases.map((p) => (
              <li key={p.name} className={`flex flex-col text-white ${p.bg}`}>
                <div aria-hidden="true" className="grid grid-cols-3 border-b border-white/25 text-[15px] font-semibold">
                  {p.ticks.map((t) => <span key={t} className="border-l border-white/25 px-4 py-3 first:border-l-0 sm:px-9">{t}</span>)}
                </div>
                <div className="flex flex-1 flex-col p-7 sm:p-9">
                  <p className="text-[16px] font-medium text-white/85">{p.months}</p>
                  <h3 className="mt-1.5 text-[26px] font-bold leading-tight sm:text-[34px]">{p.name}</h3>
                  <p className="mb-8 mt-3 max-w-[440px] text-[17px] leading-relaxed text-white/90">{p.focus}</p>
                  <p className="mt-auto text-[17px]"><span>Target:</span> <strong className="text-[21px]">{p.target}</strong></p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <img src="/images/training-classroom.jpg" alt="Students listening to a teacher in a classroom" loading="lazy" className="h-[260px] w-full rounded-3xl object-cover sm:h-[340px]" />
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-[#f6f3ee]">
              {cycleFacts.map(([n, l]) => (
                <div key={l} className="flex flex-col-reverse justify-center bg-white p-6 sm:px-9">
                  <dt className="mt-2 text-[16px] leading-snug text-[#555]">{l}</dt>
                  <dd className="whitespace-nowrap text-[clamp(26px,8vw,36px)] font-bold leading-none text-[#171b1c] sm:text-[48px]">{n}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Output */}
      <section className={`bg-white py-16 sm:py-28 ${pad}`}>
        <div className={shell}>
          <Intro title="Growing by half in the second year">
            Daily batches rise from four to six in 2028, and the target pass rate moves from 75% to 78–80%.
          </Intro>
          <div className="mt-12 grid gap-6 lg:grid-cols-[1.9fr_1fr]">
            <Panel title="Enrolled, passed and deployed, by year" note="Number of people. Each target is a range.">
              <GrowOnView><OutputChart /></GrowOnView>
            </Panel>
            <div className="flex flex-col rounded-3xl bg-[#14506f] p-7 text-white sm:p-9">
              <h3 className="text-[21px] font-bold leading-snug sm:text-2xl">From 2027 to 2028</h3>
              <dl className="mt-4 flex flex-1 flex-col divide-y divide-white/20">
                {changes.map(([l, a, b]) => (
                  <div key={l} className="flex flex-1 flex-col justify-center py-6">
                    <dt className="text-[16px] text-white/80">{l}</dt>
                    <dd className="mt-2 flex flex-wrap items-baseline gap-x-3">
                      <span className="text-[24px] font-semibold text-white/75">{a}</span>
                      <span aria-hidden="true" className="text-xl text-white/60">→</span>
                      <span className="text-[38px] font-bold leading-none text-[#f2c879]">{b}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Year 1 pipeline */}
      <section className={`bg-[#0c2230] py-16 text-white sm:py-28 ${pad}`}>
        <div className={shell}>
          <Intro dark title="Year 1, quarter by quarter">
            Two full cycles of 100 students each: 200 enrolled, 150 passed and 100–150 deployed by the end of the year.
          </Intro>
          <div className="mt-12"><YearTimeline /></div>
        </div>
      </section>

      {/* Visa allocation */}
      <section className={`bg-[#f6f3ee] py-16 sm:py-28 ${pad}`}>
        <div className={shell}>
          <Intro title="Where Year 1 candidates will go">
            Half of the 100–150 deployments are planned through SSW, with agriculture in highest demand.
          </Intro>
          <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.45fr]">
            <Panel title="Deployment by visa category"><VisaDonut /></Panel>
            <Panel title="Deployment by sector" note="Share of all Year 1 deployments."><GrowOnView><AllocationChart /></GrowOnView></Panel>
          </div>
        </div>
      </section>

      {/* ESDP */}
      <section className={`bg-white py-16 sm:py-28 ${pad}`}>
        <div className={shell}>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <Intro title="Seven priority sectors for ESDP">
              Employment for Skill Development takes 30% of the Year 1 plan, shared across seven core fields.
            </Intro>
            <div className="shrink-0">
              <p className="text-[56px] font-bold leading-none text-[#171b1c] sm:text-[76px]">30–45</p>
              <p className="mt-2 text-[17px] text-[#555]">ESDP candidates in Year 1</p>
            </div>
          </div>
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {esdpFeatured.map((s) => (
              <li key={s.name} className="group relative isolate flex min-h-[340px] items-end overflow-hidden rounded-3xl p-6 text-white sm:min-h-[420px] sm:p-7">
                <img src={s.image} alt={s.alt} loading="lazy" className="absolute inset-0 -z-20 size-full object-cover transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transition-none" />
                <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-[#0c2230] from-12% via-[#0c2230]/70 via-40% to-transparent to-75%" />
                <div>
                  <h3 className="text-[24px] font-bold leading-tight">{s.name}</h3>
                  <p className="mt-2 text-[16.5px] leading-relaxed text-white/90">{s.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {esdpMore.map(([t, d]) => (
              <li key={t} className="rounded-3xl bg-[#e6f0f6] p-6">
                <h3 className="text-[20px] font-bold leading-snug text-[#0c2230]">{t}</h3>
                <p className="mt-2 text-[16px] leading-relaxed text-[#3f505b]">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* On-demand preparation */}
      <section className={`bg-white pb-16 sm:pb-28 ${pad}`}>
        <div className={shell}>
          <div className="grid overflow-hidden rounded-3xl bg-[#0c2230] text-white lg:grid-cols-[1fr_1.15fr]">
            <img src="/images/japanese-employers-hero.webp" alt="Japanese and South Asian engineers discussing plans in a factory" loading="lazy" className="h-[260px] w-full object-cover sm:h-[360px] lg:h-full" />
            <div className="p-7 sm:p-12">
              <Intro dark title="Talent prepared to your order">
                Japanese employers can ask for a batch recruited, trained and tested around their own roles.
              </Intro>
              <dl className="mt-8 divide-y divide-white/15 border-t border-white/15">
                {onDemand.map(([t, d]) => (
                  <div key={t} className="py-5">
                    <dt className="text-xl font-bold text-[#f2c879]">{t}</dt>
                    <dd className="mt-1.5 text-[16.5px] leading-relaxed text-white/85">{d}</dd>
                  </div>
                ))}
              </dl>
              <Link href="/japan-employers" className="mt-5 inline-block rounded-xl bg-[#c1262e] px-6 py-3.5 font-bold text-white transition-colors hover:bg-[#a61e25]">Request a dedicated batch</Link>
            </div>
          </div>
          <p className="mt-10 max-w-[860px] text-[15px] leading-relaxed text-[#5c5c5c]">
            All figures are planning targets, not guarantees of a job, admission or visa. Recruiting License RL-711. OTIT Sending Organization BGD000036.
          </p>
        </div>
      </section>
    </SubPageShell>
  );
}
