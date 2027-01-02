import type { CSSProperties, ReactNode } from "react";
import { allocation, growth, output, quarters, readyPool, visaColors, visaMix, type Range } from "./data";
import motion from "./motion.module.css";

// Charts are plain HTML with CSS-only tooltips, so every value is in the static page
// and the site translator can reach the labels.

const Y1 = "#6fa8cc";
const Y2 = "#14506f";
const range = ([a, b]: Range) => `${a}–${b}`;
const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c1262e]";

/** Start time of a mark's entrance, read by motion.module.css. */
const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

function Tip({ value, label, className = "" }: { value: string; label: string; className?: string }) {
  return (
    <span
      className={`pointer-events-none absolute z-20 whitespace-nowrap rounded-lg bg-[#171b1c] px-3 py-1.5 text-left text-white shadow-lg opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 ${className}`}
    >
      <strong className="block text-[15px] leading-tight">{value}</strong>
      <span className="block text-[12.5px] text-white/75">{label}</span>
    </span>
  );
}

function Legend({ items, dark = false }: { items: [string, string][]; dark?: boolean }) {
  return (
    <ul className={`flex flex-wrap gap-x-5 gap-y-1.5 text-sm ${dark ? "text-white/80" : "text-[#555]"}`}>
      {items.map(([color, label]) => (
        <li key={label} className="flex items-center gap-2">
          <span aria-hidden="true" className="size-3 rounded-full" style={{ background: color }} />
          <span>{label}</span>
        </li>
      ))}
    </ul>
  );
}

function Disclosure({ label, children }: { label: string; children: ReactNode }) {
  return (
    <details className={`group/details mt-7 ${motion.details}`}>
      <summary className={`flex w-fit cursor-pointer list-none items-center gap-2.5 rounded-full border border-[#14506f]/25 px-5 py-2.5 text-[15px] font-semibold text-[#14506f] transition-colors hover:border-[#14506f] hover:bg-[#14506f] hover:text-white group-open/details:border-[#14506f] group-open/details:bg-[#14506f] group-open/details:text-white [&::-webkit-details-marker]:hidden ${focus}`}>
        <span>{label}</span>
        <svg aria-hidden="true" viewBox="0 0 12 8" className="w-3 transition-transform duration-300 group-open/details:rotate-180 motion-reduce:transition-none"><path d="M1 1.5 6 6.5l5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </summary>
      <div className={`mt-4 overflow-x-auto rounded-2xl border border-black/10 ${motion.reveal}`}>{children}</div>
    </details>
  );
}

const headRow = "bg-[#f6f3ee] text-[12px] leading-tight text-[#555] sm:text-[14px]";
const cell = "px-2 py-3 first:pl-3 last:pr-3 sm:px-4 sm:first:pl-5 sm:last:pr-5";

function DataTable({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <Disclosure label="View as table">
      <table className="w-full text-[13px] tabular-nums text-[#444] sm:text-[15.5px]">
        <thead>
          <tr className={headRow}>
            {head.map((h, i) => <th key={h} scope="col" className={`${cell} font-semibold ${i ? "text-right" : "text-left"}`}>{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, ...values]) => (
            <tr key={name} className="border-t border-black/8 transition-colors hover:bg-[#f6f3ee]/60">
              <th scope="row" className={`${cell} text-left font-medium text-[#171b1c]`}>{name}</th>
              {values.map((v, i) => <td key={i} className={`${cell} text-right ${v.includes(" ") ? "sm:whitespace-nowrap" : "whitespace-nowrap"}`}>{v}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </Disclosure>
  );
}

/** Year 1 people by visa category. SSW heads its four sectors; the total closes the table. */
function AllocationTable() {
  const number = `${cell} text-right`;
  return (
    <Disclosure label="View people per category">
      <table className="w-full text-[13px] tabular-nums text-[#444] sm:text-[15.5px]">
        <thead>
          <tr className={headRow}>
            {["Category", "Share of SSW", "Share of total", "Minimum (100)", "Full (150)"].map((h, i) => (
              <th key={h} scope="col" className={`${cell} font-semibold ${i ? "text-right" : "text-left"}`}>{h}</th>
            ))}
          </tr>
        </thead>
        {visaMix.map((v) => {
          const sectors = allocation.filter((a) => a.key === v.key);
          const color = visaColors[v.key];
          return (
            <tbody key={v.key} className="border-t border-black/10">
              <tr className="font-bold text-[#171b1c]" style={{ background: `color-mix(in srgb, ${color} 9%, white)` }}>
                <th scope="row" className={`${cell} text-left leading-snug`} style={{ boxShadow: `inset 5px 0 ${color}` }}>
                  <span className="block pl-1.5">{v.name}</span>
                  {sectors.length === 1 && <span className="block pl-1.5 text-[12.5px] font-normal text-[#555] sm:text-sm">{sectors[0].name}</span>}
                </th>
                <td className={number}>{v.key === "SSW" ? "100%" : <span className="font-normal text-[#666]">–</span>}</td>
                <td className={number}>{`${v.share}%`}</td>
                <td className={number}>{v.min}</td>
                <td className={number}>{v.full}</td>
              </tr>
              {sectors.length > 1 && sectors.map((a) => (
                <tr key={a.name} className="border-t border-black/6 transition-colors hover:bg-[#f6f3ee]/60">
                  <th scope="row" className={`${cell} text-left font-normal`} style={{ boxShadow: `inset 5px 0 ${color}` }}><span className="block pl-1.5 sm:pl-5">{a.name}</span></th>
                  <td className={number}>{a.ofSsw}</td>
                  <td className={number}>{`${a.share}%`}</td>
                  <td className={number}>{a.min}</td>
                  <td className={number}>{a.full}</td>
                </tr>
              ))}
            </tbody>
          );
        })}
        <tfoot>
          <tr className="bg-[#0c2230] font-bold text-white">
            <th scope="row" className={`${cell} text-left`}>Year 1 total</th>
            <td className={number}><span className="font-normal text-white/70">–</span></td>
            <td className={number}>100%</td>
            <td className={number}>100</td>
            <td className={`${number} text-[#f2c879]`}>150</td>
          </tr>
        </tfoot>
      </table>
    </Disclosure>
  );
}

export function Panel({ title, note, children, className = "" }: { title: string; note?: string; children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-3xl border border-black/8 bg-white p-6 sm:p-9 ${className}`}>
      <h3 className="text-[21px] font-bold leading-snug text-[#171b1c] sm:text-2xl">{title}</h3>
      {note && <p className="mt-2 text-[15.5px] leading-relaxed text-[#5c5c5c]">{note}</p>}
      <div className="mt-7">{children}</div>
    </div>
  );
}

/** Grouped columns, one pair per stage. Solid = lower target, pale cap = up to the upper target. */
export function OutputChart() {
  const MAX = 300;
  const ticks = [0, 100, 200, 300];
  return (
    <>
      <div className="flex flex-wrap gap-x-8 gap-y-2">
        <Legend items={[[Y1, "2027"], [Y2, "2028"]]} />
        <p className="text-sm text-[#555]">Solid bar: lower target. Pale top: upper target.</p>
      </div>
      <div className="mt-14 flex">
        <div aria-hidden="true" className="relative h-[280px] sm:h-[340px] w-9 shrink-0 text-xs tabular-nums text-[#666]">
          {ticks.map((t) => (
            <span key={t} className="absolute right-2.5 translate-y-1/2" style={{ bottom: `${(t / MAX) * 100}%` }}>{t}</span>
          ))}
        </div>
        <div className="relative h-[280px] sm:h-[340px] flex-1">
          {ticks.map((t) => (
            <span key={t} aria-hidden="true" className={`absolute inset-x-0 h-px ${t ? "bg-black/8" : "bg-black/30"}`} style={{ bottom: `${(t / MAX) * 100}%` }} />
          ))}
          <div className={`absolute inset-0 grid grid-cols-3 ${motion.plot}`}>
            {output.map((o, stage) => (
              <div key={o.stage} className="flex justify-center gap-4 sm:gap-5">
                {([["2027", o.y1, Y1], ["2028", o.y2, Y2]] as const).map(([year, r, color], i) => {
                  const start = stage * 180 + i * 260;
                  return (
                    <div key={year} tabIndex={0} role="img" aria-label={`${o.stage}, ${year}: ${range(r)} people`} className={`group relative h-full w-6 rounded sm:w-11 ${motion.column} ${focus}`}>
                      <span aria-hidden="true" className={`absolute inset-x-0 rounded-t-md ${motion.up}`} style={{ ...delay(start + 450), bottom: `calc(${(r[0] / MAX) * 100}% + 2px)`, height: `calc(${((r[1] - r[0]) / MAX) * 100}% - 2px)`, background: `color-mix(in srgb, ${color} 35%, white)` }} />
                      <span aria-hidden="true" className={`absolute inset-x-0 bottom-0 ${motion.up}`} style={{ ...delay(start), height: `${(r[0] / MAX) * 100}%`, background: color }} />
                      <span aria-hidden="true" data-no-translate="true" className="absolute left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap text-[11px] font-bold text-[#171b1c] sm:text-[16px]" style={{ bottom: `${(r[1] / MAX) * 100}%` }}>
                        <span className={`block ${motion.rise}`} style={delay(start + 700)}>{range(r)}</span>
                      </span>
                      <Tip className="bottom-3 left-1/2 -translate-x-1/2" value={range(r)} label={`${o.stage} · ${year}`} />
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="ml-9 mt-3 grid grid-cols-3 text-center text-[15px] font-medium text-[#171b1c]">
        {output.map((o) => <span key={o.stage}>{o.stage}</span>)}
      </div>
      <DataTable head={["Metric", "2027", "2028", "Two-year total"]} rows={growth} />
    </>
  );
}

const GOLD = "#f2c879";
const PALE = "#9fc3d8";

function Change({ label, from, to, at, children }: { label: string; from: string; to: string; at: number; children: ReactNode }) {
  return (
    <div className="flex flex-1 flex-col justify-center py-6">
      <dt className="text-[16px] text-white/80">{label}</dt>
      <dd>
        <p className="mt-2 flex flex-wrap items-baseline gap-x-3">
          <span className="text-[24px] font-semibold text-white/75">{from}</span>
          <span aria-hidden="true" className="text-xl text-white/60">→</span>
          <span className={`inline-block text-[34px] font-bold leading-none text-[#f2c879] sm:text-[46px] ${motion.rise}`} style={delay(at + 350)}>{to}</span>
        </p>
        <div aria-hidden="true" className="mt-4">{children}</div>
      </dd>
    </div>
  );
}

/** What changes between the two years, each with a small drawing of the same figures. */
export function GrowthChanges() {
  const cycle: [Range, string][] = [[[80, 100], PALE], [[120, 150], GOLD]];
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <h3 className="text-[21px] font-bold leading-snug sm:text-2xl">From 2027 to 2028</h3>
        <Legend dark items={[[PALE, "2027"], [GOLD, "2028"]]} />
      </div>
      <dl className="mt-3 flex flex-1 flex-col divide-y divide-white/20">
        <Change label="Daily active batches" from="4" to="6" at={0}>
          <div className="grid grid-cols-6 gap-1.5">
            {[0, 1, 2, 3, 4, 5].map((n) => (
              <span key={n} className={`h-7 rounded-md ${motion.pop}`} style={{ ...delay(n * 110 + (n > 3 ? 250 : 0)), background: n > 3 ? GOLD : PALE }} />
            ))}
          </div>
        </Change>
        <Change label="Students per 6-month cycle" from="80–100" to="120–150" at={300}>
          <div className="grid gap-1.5">
            {cycle.map(([[low, high], color], i) => (
              <div key={color} className={`flex h-3 gap-0.5 ${motion.right}`} style={{ ...delay(300 + i * 250), width: `${(high / 150) * 100}%` }}>
                <span style={{ width: `${(low / high) * 100}%`, background: color }} />
                <span className="flex-1 rounded-r opacity-45" style={{ background: color }} />
              </div>
            ))}
          </div>
        </Change>
        <Change label="Target pass rate" from="75%" to="78–80%" at={600}>
          <div className="relative h-3 overflow-hidden rounded bg-white/15">
            <span className={`absolute inset-y-0 left-0 w-[75%] ${motion.right}`} style={{ ...delay(600), background: PALE }} />
            <span className={`absolute inset-y-0 left-[75%] w-[3%] ${motion.right}`} style={{ ...delay(1150), background: GOLD }} />
            <span className={`absolute inset-y-0 left-[78%] w-[2%] opacity-60 ${motion.right}`} style={{ ...delay(1300), background: GOLD }} />
          </div>
        </Change>
      </dl>
    </>
  );
}

/** Year 1 as one whole, split by visa category. Every value is printed in the list below the ring. */
export function VisaDonut() {
  const R = 40, C = 2 * Math.PI * R, GAP = 1.2;
  const arcs = visaMix.map((v, i) => ({ ...v, start: visaMix.slice(0, i).reduce((sum, m) => sum + m.share, 0) }));
  const rowStart = [450, 850, 1100]; // each row arrives as the sweep finishes its slice
  return (
    <div className={motion.donut}>
      <div className="relative mx-auto size-[250px] sm:size-[280px]">
        <svg aria-hidden="true" viewBox="0 0 100 100" className="size-full -rotate-90">
          <mask id="visa-sweep" maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100">
            <circle className={motion.sweep} cx="50" cy="50" r={R} fill="none" stroke="#fff" strokeWidth="18" pathLength={100} />
          </mask>
          <g mask="url(#visa-sweep)">
            {arcs.map((a) => (
              <circle
                key={a.key}
                data-visa={a.key}
                cx="50"
                cy="50"
                r={R}
                fill="none"
                stroke={visaColors[a.key]}
                strokeWidth="13"
                strokeDasharray={`${(a.share / 100) * C - GAP} ${C}`}
                strokeDashoffset={-((a.start / 100) * C + GAP / 2)}
              />
            ))}
          </g>
        </svg>
        <div className={`pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center ${motion.pop}`} style={delay(350)}>
          <p className="whitespace-nowrap text-[30px] font-bold leading-none text-[#171b1c] sm:text-[34px]">100–150</p>
          <p className="mt-1.5 text-[15px] text-[#555]">people in Year 1</p>
        </div>
      </div>
      <ul className="mt-8 divide-y divide-black/10 border-t border-black/10">
        {visaMix.map((v, i) => (
          <li key={v.key} data-visa={v.key} className={`grid grid-cols-[14px_1fr_auto_64px] items-center gap-3 py-3 ${motion.rise}`} style={delay(rowStart[i])}>
            <span aria-hidden="true" className="size-3.5 rounded-sm" style={{ background: visaColors[v.key] }} />
            <span className="text-[15.5px] leading-snug text-[#171b1c]">{v.name}</span>
            <strong className="text-xl text-[#171b1c]">{`${v.share}%`}</strong>
            <span className="text-right text-[15px] tabular-nums text-[#555]">{`${v.min}–${v.full}`}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Horizontal bars on one axis: each line's share of all Year 1 deployments. */
export function AllocationChart() {
  const MAX = 30;
  const ticks = [0, 10, 20, 30];
  const cols = "grid grid-cols-[1fr_44px] gap-x-3 sm:grid-cols-[180px_1fr_44px]";
  return (
    <>
      <div className="relative">
        <div aria-hidden="true" className={`absolute inset-0 ${cols}`}>
          <div className="relative sm:col-start-2">
            {ticks.map((t) => (
              <span key={t} className={`absolute inset-y-0 w-px ${t ? "bg-black/8" : "bg-black/30"}`} style={{ left: `${(t / MAX) * 100}%` }} />
            ))}
          </div>
        </div>
        <ul className="relative">
          {allocation.map((a) => (
            <li key={a.name} tabIndex={0} className={`group relative items-center rounded py-2.5 lg:py-[15px] ${cols} ${focus}`}>
              <p className="col-span-2 mb-1.5 pl-2 text-[15.5px] leading-tight text-[#171b1c] sm:col-span-1 sm:mb-0 sm:pl-0">
                <span className="font-semibold">{a.name}</span>{" "}
                <span className="text-sm text-[#666]">{a.key === "Student" ? "Student visa" : a.key}</span>
              </p>
              <span aria-hidden="true" className={`block h-5 rounded-r transition-[filter] group-hover:brightness-110 ${motion.right}`} style={{ width: `${(a.share / MAX) * 100}%`, background: visaColors[a.key] }} />
              <span className="text-right text-[17px] font-bold tabular-nums text-[#171b1c]">{`${a.share}%`}</span>
              <Tip className="bottom-full right-0 -mb-1" value={`${a.min}–${a.full}`} label="people in Year 1" />
            </li>
          ))}
        </ul>
      </div>
      <div aria-hidden="true" className={`mt-1 ${cols}`}>
        <div className="relative h-5 text-xs tabular-nums text-[#666] sm:col-start-2">
          {ticks.map((t) => (
            <span key={t} className={`absolute ${t ? "-translate-x-1/2" : ""}`} style={{ left: `${(t / MAX) * 100}%` }}>{`${t}%`}</span>
          ))}
        </div>
      </div>
      <AllocationTable />
    </>
  );
}

const MALE = "#14506f";
const FEMALE = "#e07a5f";

/** SSW candidates available today, one bar per sector, split by gender. Every value is printed. */
export function ReadyPoolChart() {
  const max = Math.max(...readyPool.map((p) => p.male + p.female));
  const male = readyPool.reduce((sum, p) => sum + p.male, 0);
  const female = readyPool.reduce((sum, p) => sum + p.female, 0);
  const split = (m: number, f: number) => (
    <p className="flex gap-5 text-[15px] text-[#555]">
      <span><span>Male</span> <strong className="text-[#171b1c]">{m}</strong></span>
      <span><span>Female</span> <strong className="text-[#171b1c]">{f}</strong></span>
    </p>
  );
  return (
    <>
      <Legend items={[[MALE, "Male"], [FEMALE, "Female"]]} />
      <ul className="mt-4 divide-y divide-black/10">
        {readyPool.map((p, i) => {
          const total = p.male + p.female;
          return (
            <li key={p.name} className={`py-5 ${motion.rise}`} style={delay(i * 300)}>
              <div className="flex items-end justify-between gap-4">
                <p className="leading-snug">
                  <span className="block text-[19px] font-bold text-[#171b1c]">{p.name}</span>
                  <span className="text-[15px] text-[#555]">{p.role}</span>
                </p>
                <strong data-count={total} data-no-translate="true" className="text-[34px] leading-none tabular-nums text-[#171b1c] sm:text-[40px]" style={delay(i * 300 + 150)}>{total}</strong>
              </div>
              <div aria-hidden="true" className="my-3 flex h-5 gap-0.5 overflow-hidden rounded-r-md" style={{ width: `${(total / max) * 100}%` }}>
                <span className={motion.right} style={{ ...delay(i * 300 + 150), background: MALE, flexGrow: p.male }} />
                {p.female > 0 && <span className={motion.right} style={{ ...delay(i * 300 + 750), background: FEMALE, flexGrow: p.female }} />}
              </div>
              {split(p.male, p.female)}
            </li>
          );
        })}
      </ul>
      <div className={`flex flex-wrap items-center justify-between gap-x-6 gap-y-2 rounded-2xl bg-[#e6f0f6] px-5 py-4 ${motion.rise}`} style={delay(1000)}>
        <p className="text-[17px] font-bold text-[#0c2230]">SSW candidates in total</p>
        <div className="flex items-center gap-6">
          {split(male, female)}
          <strong data-count={male + female} data-no-translate="true" className="min-w-[1.8em] text-right text-[28px] leading-none tabular-nums text-[#0c2230]" style={delay(1000)}>{male + female}</strong>
        </div>
      </div>
    </>
  );
}

/** One figure per candidate, ten to a row, arriving in order. The number itself is printed beside it. */
export function PeopleGrid({ count }: { count: number }) {
  return (
    <div aria-hidden="true" className="grid grid-cols-10 gap-x-1 gap-y-2.5">
      {Array.from({ length: count }, (_, i) => (
        <svg key={i} viewBox="0 0 16 20" className={`mx-auto w-full max-w-[20px] ${motion.pop}`} style={delay(200 + i * 18)} fill={GOLD}>
          <circle cx="8" cy="5" r="4" />
          <path d="M1 20v-3.5A6 6 0 0 1 7 10.5h2a6 6 0 0 1 6 6V20z" />
        </svg>
      ))}
    </div>
  );
}

/** Year 1 as a schedule: two six-month cycles laid over four quarters. */
export function YearTimeline() {
  const cycles = [
    { name: "Cycle 1", color: "#f2c879", items: quarters.slice(0, 2) },
    { name: "Cycle 2", color: "#8cc4e4", items: quarters.slice(2) },
  ];
  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-6">
      {cycles.map((c) => (
        <section key={c.name}>
          <h3 className="rounded-t-2xl px-6 py-3 text-xl font-bold text-[#0c2230]" style={{ background: c.color }}>{c.name}</h3>
          <ol className="grid gap-px overflow-hidden rounded-b-2xl bg-[#0c2230] sm:grid-cols-2">
            {c.items.map((q) => (
              <li key={q.q} className="flex flex-col bg-[#17354a] p-6">
                <div className="flex items-baseline justify-between gap-3">
                  <h4 className="text-[30px] font-bold leading-none">{q.q}</h4>
                  <span className="text-[15px] text-white/75">{q.months}</span>
                </div>
                <p className="mb-7 mt-3 text-[17px] leading-snug">{q.activity}</p>
                <dl className="mt-auto">
                  <div className="flex flex-col-reverse">
                    <dt className="mt-1 text-[15px] text-white/75">Deployment plan</dt>
                    <dd className="text-[28px] font-bold leading-tight" style={{ color: c.color }}>{q.deployment}</dd>
                  </div>
                  {([["Enrolled", q.enrolled], ["Passed (75%)", q.passed ?? "–"]] as const).map(([l, v], i) => (
                    <div key={l} className={`flex items-baseline justify-between gap-3 border-t border-white/15 py-2.5 text-[15.5px] ${i ? "pb-0" : "mt-5"}`}>
                      <dt className="text-white/75">{l}</dt>
                      <dd className="text-[17px] font-bold">{v}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}
