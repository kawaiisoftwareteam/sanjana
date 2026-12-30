import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { pageSeo } from "@/lib/seo";
import SubPageShell from "@/components/SubPageShell";
import {
  ArrivalDots, BridgeChart, DataTable, Funnel, JftChart, JlptChart, LegacySun, Legend, PartBars, Panel, SectorDiscs, fmt,
} from "./charts";
import { constructionTests, monthlyTests, outreach, pathways, roadmap, skillTests, workersInJapan } from "./data";

export const metadata: Metadata = {
  ...pageSeo("/japan/bridge-to-japan-2027/"),
  title: "Bridge to Japan 2027 | Bangladesh to Japan Plan - Sanjana International",
  description:
    "Bridge to Japan 2027 is Sanjana International's plan to help 200 people from Bangladesh arrive in Japan in 2027 through SSW, skill development and student pathways.",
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

const objectives = [
  ["Talent pipeline", "A verified candidate pool, built on language level, occupational skills and work experience."],
  ["Japan partnerships", "Working relationships with Japanese employers, schools and partner organizations."],
  ["Responsible recruitment", "Transparent terms, verified documents and compliant placement."],
];

const readiness = [
  ["A", "Interview ready", "Verify qualifications, experience and CV, then match with employer demand."],
  ["B", "Language or skill upgrade", "Complete remaining exams, speaking practice and skills within a set preparation period."],
  ["C", "Interested or student", "Choose a pathway, start admission or training, and prepare finances and documents."],
];

const languageTrack = [
  ["Foundation", "A1/N5 basics and everyday Japanese conversation."],
  ["Upgrade", "JFT A2/N4 preparation, listening and workplace Japanese."],
  ["Interview readiness", "Sector vocabulary, reporting and mock interviews."],
];

// The Creative Commons licences require this credit wherever the photos are used.
const photoCredits = [
  ["Tsunoshima Bridge by yuki5287", "https://commons.wikimedia.org/wiki/File:IMGP3567_(33260344365).jpg", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0/"],
  ["Rice fields in Katori by Katorisi", "https://commons.wikimedia.org/wiki/File:Rice_fields_and_Kashima_line_during_the_harvest_season,Katori_city,Japan.jpg", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/"],
  ["Mount Fuji by Midori", "https://commons.wikimedia.org/wiki/File:Lake_Kawaguchiko_Sakura_Mount_Fuji_1.JPG", "CC BY 3.0", "https://creativecommons.org/licenses/by/3.0/"],
  ["Language class, U.S. Navy photo", "https://commons.wikimedia.org/wiki/File:Ikego_Japanese_Language_Course_(8964142).jpg", "public domain", ""],
];

export default function BridgeToJapanPage() {
  return (
    <SubPageShell active="/japan/bridge-to-japan-2027">
      {/* Hero */}
      <section className={`relative isolate flex min-h-[620px] items-end overflow-hidden bg-[#d9f0f5] pb-14 pt-32 text-[#0c2230] sm:min-h-[720px] sm:pb-20 ${pad}`}>
        <img
          src="/images/kakehashi/tsunoshima-bridge.webp"
          alt="White Tsunoshima Bridge crossing a turquoise sea in Yamaguchi, Japan"
          fetchPriority="high"
          className="absolute inset-0 -z-20 size-full object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-white/90 via-white/60 to-transparent to-85% lg:bg-linear-to-r lg:from-white/85 lg:via-white/45 lg:to-transparent lg:to-65%" />
        <div className={`${shell} flex w-full items-end justify-between gap-10`}>
          <div className="max-w-[780px]">
            <h1 className="font-bold leading-[0.98] text-balance text-[50px] sm:text-[84px] lg:text-[100px]">Bridge to Japan 2027</h1>
            <p className="mt-5 text-balance text-[21px] font-medium leading-snug sm:text-[28px]">
              From Bangladesh to a new life in Japan, for 200 people in one year.
            </p>
            <p className="mt-4 max-w-[620px] text-[17px] font-medium leading-relaxed text-[#0c2230]/90">
              Our 2027 plan brings together language training, professional skills and transparent recruitment.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/candidates" className="rounded-xl bg-[#c1262e] px-6 py-3.5 font-bold text-white transition-colors hover:bg-[#a61e25]">
                Register as a candidate
              </Link>
              <Link href="/japan-employers" className="rounded-xl bg-[#0c2230] px-6 py-3.5 font-bold text-white transition-colors hover:bg-[#16384d]">
                Partner as a Japanese employer
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Legacy and vision */}
      <section className={`bg-white py-16 sm:py-24 ${pad}`}>
        <div className={`${shell} grid items-center gap-12 lg:grid-cols-[1fr_440px] lg:gap-20`}>
          <div>
            <Intro title="5,000 people have already crossed">
              More than half of the people we have sent went to Japan as students. Bridge to Japan 2027 builds on that experience with a clear goal: 200 people safely arrived in Japan, each with a valid visa and every procedure complete.
            </Intro>
            <dl className="mt-10 divide-y divide-black/10 border-y border-black/10">
              {objectives.map(([t, d]) => (
                <div key={t} className="grid gap-1 py-5 sm:grid-cols-[220px_1fr] sm:gap-6">
                  <dt className="text-lg font-bold text-[#171b1c]">{t}</dt>
                  <dd className="text-[16.5px] leading-relaxed text-[#555]">{d}</dd>
                </div>
              ))}
            </dl>
          </div>
          <LegacySun />
        </div>
      </section>

      {/* Pathways */}
      <section className={`bg-[#f6f3ee] py-16 sm:py-24 ${pad}`}>
        <div className={shell}>
          <Intro title="Five ways across">
            We hold 390 candidate and student records today. By June 2027 we aim to grow that to 650 unique candidates across five pathways.
          </Intro>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {pathways.map((p, i) => (
              <article key={p.name} className={`flex flex-col overflow-hidden rounded-3xl bg-white ${i < 3 ? "lg:col-span-2" : "lg:col-span-3"} ${i === 4 ? "sm:col-span-2" : ""}`}>
                <img src={p.image} alt={p.alt} loading="lazy" className="h-[210px] w-full object-cover" />
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-[22px] font-bold text-[#171b1c]">{p.name}</h3>
                    <span className="text-sm font-medium text-[#666]">{p.visa}</span>
                  </div>
                  <p className="mb-6 mt-2 text-[16px] leading-relaxed text-[#555]">{p.text}</p>
                  <div className="mt-auto">
                    <div className="flex items-end justify-between text-[#171b1c]">
                      <p><strong className="text-[26px] leading-none">{p.current}</strong> <span className="text-sm text-[#666]">today</span></p>
                      <p><strong className="text-[26px] leading-none">{p.june}</strong> <span className="text-sm text-[#666]">by June</span></p>
                    </div>
                    <div aria-hidden="true" className="mt-2.5 h-2 overflow-hidden rounded-full bg-[#f3d9da]">
                      <span className="block h-full rounded-full bg-[#c1262e]" style={{ width: `${(p.current / p.june) * 100}%` }} />
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-6 max-w-[860px] text-[15px] leading-relaxed text-[#5c5c5c]">
            Current caregiving candidates are 30 women and 15 men. The 89 skill development candidates are provisionally classified, and today&apos;s records may include duplicates.
          </p>
        </div>
      </section>

      {/* Mission 200 */}
      <section className={`bg-[#0c2230] py-16 text-white sm:py-24 ${pad}`}>
        <div className={shell}>
          <Intro dark title="Month by month, to 200 arrivals">
            The plan starts carefully, reaches 60 arrivals by the end of June, and completes 140 more in the second half. Only people who have actually arrived in Japan are counted.
          </Intro>
          <div className="mt-14">
            <h3 className="mb-6 text-lg font-semibold">Planned arrivals in Japan, running total for 2027</h3>
            <BridgeChart />
          </div>
        </div>
      </section>

      <section className={`bg-white py-16 sm:py-24 ${pad}`}>
        <div className={`${shell} grid gap-14 lg:grid-cols-[1.25fr_1fr] lg:gap-20`}>
          <div>
            <h2 className={`${h2} text-[#171b1c]`}>Every dot is a person</h2>
            <p className="mb-8 mt-4 text-[17px] leading-relaxed text-[#555]">The 200 planned arrivals, by pathway and half-year.</p>
            <ArrivalDots />
          </div>
          <div>
            <h2 className={`${h2} text-[#171b1c]`}>From 650 to 200</h2>
            <p className="mb-8 mt-4 text-[17px] leading-relaxed text-[#555]">
              About 31% of unique candidates need to complete the whole journey to reach the goal.
            </p>
            <Funnel />
          </div>
        </div>
      </section>

      {/* Demand */}
      <section className={`bg-[#f6f3ee] py-16 sm:py-24 ${pad}`}>
        <div className={shell}>
          <Intro title="Why Japan, why now">
            Japan plans to accept up to 293,000 Specified Skilled Workers in our three focus sectors between April 2024 and March 2029.
          </Intro>
          <div className="mt-12 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
            <Panel title="Planned maximum acceptance by sector" note="Five-year ceiling for all countries. It is not a Bangladesh quota or a count of open jobs.">
              <SectorDiscs />
            </Panel>
            <Panel title="1,189 Bangladeshi SSW workers were in Japan in June 2026" note="SSW (i) residents, as quoted in a published report.">
              <div className="flex flex-col gap-5">
                {workersInJapan.map(([l, n]) => (
                  <div key={l}>
                    <div className="mb-1.5 flex justify-between text-[15.5px] text-[#171b1c]"><span>{l}</span><strong className="text-lg">{n}</strong></div>
                    <span aria-hidden="true" className="block h-[14px] rounded-r bg-[#c1262e]" style={{ width: `${(n / 361) * 100}%` }} />
                  </div>
                ))}
              </div>
            </Panel>
          </div>
          <div className="mt-6 grid gap-8 rounded-3xl bg-[#c1262e] p-7 text-white sm:p-10 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
            <div>
              <p className="text-[34px] font-bold leading-tight sm:text-[44px]">1 April 2027</p>
              <h3 className="mt-2 text-xl font-semibold leading-snug">Employment for Skill Development (ESD) is scheduled to begin accepting workers</h3>
              <p className="mt-3 leading-relaxed text-white/90">
                The Bangladesh–Japan cooperation agreement was finalized on 17 October 2026. Our ESD activity depends on approval under the new rules; TITP authorization does not carry over automatically.
              </p>
            </div>
            <div className="self-center">
              <h4 className="mb-4 text-lg font-bold">How we are preparing</h4>
              <ul className="grid gap-3 text-[17px]">
              {[
                "Secure sending organization approval under the new rules",
                "Introduce A1/N5 foundation training, speaking and workplace Japanese",
                "Engage supervising and support organizations in Japan",
                "Check the transitional rules for existing TITP files",
              ].map((t) => (
                <li key={t} className="border-b border-white/30 pb-3 last:border-0 last:pb-0">{t}</li>
              ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Talent in Bangladesh */}
      <section className={`bg-white py-16 sm:py-24 ${pad}`}>
        <div className={shell}>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <Intro title="Bangladesh is learning Japanese">
              The number of learners roughly doubled between 2021 and 2024. More than 250 institutions and about 20,000 Bangladeshi students in Japan were reported in December 2026.
            </Intro>
            <img src="/images/kakehashi/japanese-study.webp" alt="Adults attending a Japanese language class" loading="lazy" className="h-[280px] w-full rounded-3xl object-cover sm:h-[340px]" />
          </div>
          <dl className="mt-12 grid gap-y-8 border-y border-black/10 py-8 sm:grid-cols-3">
            {[["14,918", "language learners in 2024"], ["165", "language institutions in 2024"], ["643", "language instructors in 2024"]].map(([n, l]) => (
              <div key={l} className="flex flex-col-reverse">
                <dt className="mt-1 text-[16px] text-[#555]">{l}</dt>
                <dd className="text-[44px] font-bold leading-none text-[#171b1c]">{n}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <Panel title="JLPT in Dhaka, December 2025" note="15,123 people sat the exam out of 17,059 applicants, most of them at N5.">
              <JlptChart />
            </Panel>
            <Panel title="JFT-Basic, April to November 2026" note="43% of 9,920 test participations reached A2.2. People may sit the test more than once.">
              <JftChart />
            </Panel>
          </div>
          <div className="mt-6 grid gap-8 rounded-3xl bg-[#0c2230] p-7 text-white sm:p-10 lg:grid-cols-[1fr_1.4fr] lg:gap-14">
            <div>
              <p className="text-[52px] font-bold leading-none text-[#f2c879]">2,613</p>
              <p className="mt-3 text-[17px] leading-relaxed text-white/85">
                A1 and A2.1 results between August and November 2026. These learners are close, and our language upgrade track is designed to help them reach the level SSW requires.
              </p>
            </div>
            <ol className="grid gap-5 sm:grid-cols-3">
              {languageTrack.map(([t, d]) => (
                <li key={t} className="border-t-2 border-[#f2c879] pt-4">
                  <h3 className="text-lg font-bold">{t}</h3>
                  <p className="mt-1.5 text-[15.5px] leading-relaxed text-white/80">{d}</p>
                </li>
              ))}
            </ol>
          </div>
          <p className="mt-5 max-w-[900px] text-[15px] leading-relaxed text-[#5c5c5c]">
            A private estimate puts JLPT certificate holders in Bangladesh at about 17,000: 13,000 with N5 only, 2,360 with N4, and 1,520 with N3 or above. It is not an official count.
          </p>
        </div>
      </section>

      {/* Skills tests */}
      <section className={`bg-[#f6f3ee] py-16 sm:py-24 ${pad}`}>
        <div className={shell}>
          <Intro title="Skills are ready to cross">
            Nine in ten agriculture examinees passed their SSW skills test in autumn 2026. Construction passes rose every month from September to November.
          </Intro>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <Panel title="SSW skills tests in Bangladesh, 2026" note="Agriculture and construction cover September to November. Care covers September and October.">
              <Legend items={[["#c1262e", "Passed"], ["#f1cfd1", "Sat the test"]]} />
              <div className="mt-6"><PartBars rows={skillTests} max={1231} part="passed" whole="sat the test" /></div>
              <DataTable
                label="View monthly results"
                head={["Month", "Agri. sat", "Agri. passed", "Const. sat", "Const. passed"]}
                rows={[...monthlyTests.map((r) => [...r]), ["Total", 1231, 1113, 1163, 705]]}
              />
            </Panel>
            <Panel title="Inside construction" note="Three test categories, September to November 2026.">
              <Legend items={[["#c1262e", "Passed"], ["#f1cfd1", "Sat the test"]]} />
              <div className="mt-6"><PartBars rows={constructionTests} max={1231} part="passed" whole="sat the test" /></div>
              <div className="mt-9 border-t border-black/10 pt-6">
                <p className="text-[15.5px] leading-relaxed text-[#5c5c5c]">Projected passes over six months if the same pace continues:</p>
                <dl className="mt-4 grid grid-cols-3 gap-4">
                  {([["Agriculture", 2226], ["Construction", 1410], ["Care skills", 906]] as const).map(([l, n]) => (
                    <div key={l} className="flex flex-col-reverse">
                      <dt className="text-sm text-[#555]">{l}</dt>
                      <dd className="text-[24px] font-bold text-[#171b1c] sm:text-[30px]">{`~${fmt(n)}`}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Panel>
          </div>
        </div>
      </section>

      {/* Readiness and roadmap */}
      <section className={`bg-white py-16 sm:py-24 ${pad}`}>
        <div className={shell}>
          <Intro title="Where each candidate begins">
            We sort candidates into three groups, so the next step is always clear.
          </Intro>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {readiness.map(([l, t, d]) => (
              <div key={l} className="flex gap-5">
                <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-[#c1262e] text-2xl font-bold text-white">{l}</span>
                <div>
                  <h3 className="text-xl font-bold text-[#171b1c]">{t}</h3>
                  <p className="mt-1.5 text-[16px] leading-relaxed text-[#555]">{d}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-20 sm:mt-28">
            <Intro title="The first six months">
              From January to June 2027 we plan to welcome 260 new candidates while employers, schools and approvals fall into place.
            </Intro>
            <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {roadmap.map((r) => (
                <li key={r.month} className="border-t-2 border-[#0c2230] pt-5">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-[22px] font-bold text-[#171b1c]">{r.month}</h3>
                    <p className="text-[15px] font-semibold text-[#1a6b94]">{`+${r.add} candidates`}</p>
                  </div>
                  <p className="mt-2 text-[16px] leading-relaxed text-[#555]">{r.plan}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className={`bg-[#f6f3ee] py-16 sm:py-24 ${pad}`}>
        <div className={`${shell} grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20`}>
          <div>
            <Intro title="Built with partners in Japan">
              We plan to reach out to 120 organizations and build 15 to 20 active partnerships by June 2027, with a pipeline of more than 250 job and school places.
            </Intro>
            <img src="/images/kakehashi/fuji-sakura.webp" alt="Mount Fuji framed by cherry blossoms at Lake Kawaguchi" loading="lazy" className="mt-8 h-[260px] w-full rounded-3xl object-cover" />
          </div>
          <div className="self-center">
            <h3 className="mb-4 text-lg font-semibold text-[#171b1c]">Organizations we plan to contact, and where candidates will come from</h3>
            <ul className="divide-y divide-black/10 border-y border-black/10">
            {outreach.map(([t, n, s]) => (
              <li key={t} className="grid grid-cols-[72px_1fr] items-center gap-4 py-5">
                <span className="text-[40px] font-bold leading-none text-[#c1262e]">{n}</span>
                <div>
                  <h4 className="text-lg font-bold text-[#171b1c]">{t}</h4>
                  <p className="text-[15.5px] text-[#5c5c5c]">{`Candidates: ${s}`}</p>
                </div>
              </li>
            ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Call to action and notes */}
      <section className={`bg-[#0c2230] py-16 text-white sm:py-24 ${pad}`}>
        <div className={shell}>
          <h2 className={`${h2} max-w-[760px]`}>Take your place on the bridge</h2>
          <p className="mt-4 max-w-[620px] text-lg leading-relaxed text-white/80">
            Register your skills and language level, or tell us which roles or student places you need to fill.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/candidates" className="rounded-xl bg-[#c1262e] px-6 py-3.5 font-bold transition-colors hover:bg-[#a61e25]">Register as a candidate</Link>
            <Link href="/japan-employers" className="rounded-xl bg-white px-6 py-3.5 font-bold text-[#0c2230] transition-colors hover:bg-white/85">Partner as a Japanese employer</Link>
          </div>
          <div className="mt-16 max-w-[980px] border-t border-white/20 pt-6 text-[15px] leading-relaxed text-white/70">
            <h3 className="font-semibold text-white">About these figures</h3>
            <p className="mt-2">
              The 2027 numbers are planning targets, not guarantees of a job, admission or visa. The 5,000 and 2,600 totals were supplied by management and have not been independently verified. Test figures count results, not unique or job-ready people. Prepared in December 2026 under Recruiting Licence RL-711 and OTIT BGD000036.
            </p>
            <p className="mt-3">
              Photos are illustrative. Wikimedia Commons, resized:{" "}
              {photoCredits.map(([label, href, licence, licenceHref], i) => (
                <span key={href} data-no-translate="true">
                  {i > 0 && "; "}
                  <a href={href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-white">{label}</a>
                  {licenceHref ? (
                    <> (<a href={licenceHref} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-white">{licence}</a>)</>
                  ) : ` (${licence})`}
                </span>
              ))}
            </p>
          </div>
        </div>
      </section>
    </SubPageShell>
  );
}
