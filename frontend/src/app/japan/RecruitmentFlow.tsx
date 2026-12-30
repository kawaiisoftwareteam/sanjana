import type { CSSProperties } from "react";
import FlowMotion from "./FlowMotion";
import styles from "./RecruitmentFlow.module.css";

// Server component. FlowMotion draws the road between the stops and flies the plane along it.

type Step = { text: string; time?: string };

const phases: { label: string; title: string; steps: Step[] }[] = [
  {
    label: "Phase 1",
    title: "Employer Request & Candidate Selection",
    steps: [
      { text: "Receiving organization issues a signed and stamped demand letter on official company letterhead." },
      { text: "Request is certified by the Embassy of Bangladesh in Japan." },
      { text: "Certified request is sent to the sending organization in Bangladesh." },
      { text: "Interviews and candidate selection." },
      { text: "Preparation of selected candidates’ documents." },
    ],
  },
  {
    label: "Phase 2",
    title: "Japanese Immigration & Visa Procedures",
    steps: [
      { text: "Receiving organization applies to the Japanese Immigration Bureau for the Certificate of Eligibility (COE)." },
      { text: "COE is issued by the Immigration Bureau.", time: "About 2–5 months" },
      { text: "Receiving organization submits the COE to Sanjana International." },
      { text: "Candidates apply for Japanese visas through VFS Global according to the available appointment schedule." },
      { text: "Visa issuance.", time: "About 5–10 working days" },
    ],
  },
  {
    label: "Phase 3",
    title: "Bangladesh Government Clearance & Departure",
    steps: [
      { text: "Permission from the Ministry of Expatriates’ Welfare and Overseas Employment.", time: "About 7 days" },
      { text: "BMET approval procedures, including 3 days of training.", time: "About 5–7 days overall" },
      { text: "BMET issues the entry permit card." },
      { text: "Airline ticket arrangements and departure to Narita Airport, Japan." },
    ],
  },
];

const destinations = [
  {
    code: "ESDP",
    text: "After completing the necessary procedures with the Japanese government, candidates join a Supervising Organization and receive government-arranged Japanese-language and cultural training before starting the technical training program.",
  },
  {
    code: "SSW",
    text: "Upon arrival at the airport in Japan, candidates are received by the accepting company or placement agency and begin working according to their agreed employment terms.",
  },
];

export default function RecruitmentFlow() {
  const firstStep = phases.map((_, p) => phases.slice(0, p).reduce((n, ph) => n + ph.steps.length, 1));

  return (
    <section
      id="recruitment-process"
      aria-labelledby="recruitment-process-title"
      className={`${styles.section} w-full scroll-mt-20 bg-linear-to-b from-[#e9f4fb] via-[#f6f8fa] to-[#fdeae6] px-4 py-16 sm:px-6 sm:py-24 lg:px-12`}
    >
      <div className="mx-auto max-w-[1520px]">
        <div className="mx-auto max-w-[760px] text-center">
          <h2 id="recruitment-process-title" className="text-balance text-[30px] font-bold leading-tight text-[#173b63] sm:text-[42px]">
            SSW and ESDP Recruitment Process
          </h2>
          <p className="mt-3 text-balance text-base leading-relaxed text-[#48586a] sm:text-lg">
            The official paperwork behind every placement: 14 steps, from the employer’s signed request to arrival in Japan.
          </p>
        </div>

        <FlowMotion
          className={styles.journey}
          plane={
            <svg viewBox="0 0 24 24">
              <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" />
            </svg>
          }
        >
          <ol className={styles.phases}>
            {phases.map((phase, p) => (
              <li key={phase.label} className={styles.phase}>
                <div className={styles.sign}>
                  <p className={styles.label}>{phase.label}</p>
                  <h3 className={styles.title}>{phase.title}</h3>
                </div>
                <ol start={firstStep[p]} className={styles.steps}>
                  {phase.steps.map((step, i) => (
                    <li key={step.text} data-stop="" className={styles.step}>
                      <span data-anchor="" className={styles.node}>
                        {firstStep[p] + i}
                      </span>
                      <div className={styles.body}>
                        <p>{step.text}</p>
                        {step.time && <p className={styles.time}>{step.time}</p>}
                      </div>
                    </li>
                  ))}
                </ol>
                {p === phases.length - 1 && (
                  <div data-stop="" className={styles.arrival}>
                    <div data-anchor="" className={styles.sun}>
                      <h3>Final Destination</h3>
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ol>

          <ul className={styles.tickets}>
            {destinations.map((d, i) => (
              <li key={d.code} data-ticket="" className={styles.ticket} style={{ "--i": i } as CSSProperties}>
                <h4 className={styles.code}>{d.code}</h4>
                <p className={styles.fare}>{d.text}</p>
              </li>
            ))}
          </ul>
        </FlowMotion>
      </div>
    </section>
  );
}
