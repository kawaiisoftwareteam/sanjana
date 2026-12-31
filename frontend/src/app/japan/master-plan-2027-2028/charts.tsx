import type { ReactNode } from "react";
import { allocation, growth, output, quarters, visaColors, visaMix, type Range } from "./data";
import motion from "./motion.module.css";

// Charts are plain HTML with CSS-only tooltips, so every value is in the static page
// and the site translator can reach the labels.

const Y1 = "#6fa8cc";
const Y2 = "#14506f";
const range = ([a, b]: Range) => `${a}–${b}`;
const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c1262e]";

const fmt = (n: number) => n.toLocaleString("en-US");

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

function DataTable({ head, rows, label = "View as table" }: { head: string[]; rows: (string | number)[][]; label?: string }) {
  return (
    <details className="mt-6 text-sm text-[#444]">
      <summary className="w-fit cursor-pointer py-1 font-semibold text-[#0c2230] underline decoration-black/25 underline-offset-4 hover:decoration-[#c1262e]">
        {label}
      </summary>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full tabular-nums">
          <thead>
            <tr className="border-b border-black/15 text-left">
              {head.map((h, i) => (
                <th key={h} scope="col" className={`py-2 pr-4 font-semibold ${i ? "text-right" : ""}`}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r[0]} className="border-b border-black/5">
                {r.map((c, i) => (
                  <td key={i} className={`py-2 pr-4 ${i ? "whitespace-nowrap text-right" : ""}`}>{typeof c === "number" ? fmt(c) : c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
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
      <div className="mt-10 flex">
        <div aria-hidden="true" className="relative h-[280px] sm:h-[340px] w-9 shrink-0 text-xs tabular-nums text-[#666]">
          {ticks.map((t) => (
            <span key={t} className="absolute right-2.5 translate-y-1/2" style={{ bottom: `${(t / MAX) * 100}%` }}>{t}</span>
          ))}
        </div>
        <div className="relative h-[280px] sm:h-[340px] flex-1">
          {ticks.map((t) => (
            <span key={t} aria-hidden="true" className={`absolute inset-x-0 h-px ${t ? "bg-black/8" : "bg-black/30"}`} style={{ bottom: `${(t / MAX) * 100}%` }} />
          ))}
          <div className="absolute inset-0 grid grid-cols-3">
            {output.map((o) => (
              <div key={o.stage} className="flex justify-center gap-3 sm:gap-6">
                {([["2027", o.y1, Y1], ["2028", o.y2, Y2]] as const).map(([year, r, color]) => (
                  <div key={year} tabIndex={0} role="img" aria-label={`${o.stage}, ${year}: ${range(r)} people`} className={`group relative h-full w-8 rounded sm:w-12 ${focus}`}>
                    <span aria-hidden="true" className={`absolute bottom-0 left-1/2 w-6 -translate-x-1/2 overflow-hidden rounded-t transition-[filter] group-hover:brightness-110 ${motion.up}`} style={{ height: `${(r[1] / MAX) * 100}%` }}>
                      <span className="absolute inset-0" style={{ background: `color-mix(in srgb, ${color} 35%, white)` }} />
                      <span className="absolute inset-x-0 bottom-0" style={{ background: color, height: `${(r[0] / r[1]) * 100}%` }} />
                    </span>
                    <span aria-hidden="true" data-no-translate="true" className="absolute left-1/2 mb-1.5 -translate-x-1/2 whitespace-nowrap text-[11px] font-semibold text-[#171b1c] sm:text-[15px]" style={{ bottom: `${(r[1] / MAX) * 100}%` }}>
                      {range(r)}
                    </span>
                    <Tip className="bottom-3 left-1/2 -translate-x-1/2" value={range(r)} label={`${o.stage} · ${year}`} />
                  </div>
                ))}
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

/** Year 1 as one whole, split by visa category. Every value is printed in the list below the ring. */
export function VisaDonut() {
  const R = 40, C = 2 * Math.PI * R, GAP = 1.2;
  const arcs = visaMix.map((v, i) => ({ ...v, start: visaMix.slice(0, i).reduce((sum, m) => sum + m.share, 0) }));
  return (
    <div>
      <div className="relative mx-auto size-[250px] sm:size-[280px]">
        <svg aria-hidden="true" viewBox="0 0 100 100" className="size-full -rotate-90">
          {arcs.map((a) => (
            <circle
              key={a.key}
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
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <p className="whitespace-nowrap text-[30px] font-bold leading-none text-[#171b1c] sm:text-[34px]">100–150</p>
          <p className="mt-1.5 text-[15px] text-[#555]">people in Year 1</p>
        </div>
      </div>
      <ul className="mt-8 divide-y divide-black/10 border-t border-black/10">
        {visaMix.map((v) => (
          <li key={v.key} className="grid grid-cols-[14px_1fr_auto_64px] items-center gap-3 py-3">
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
      <DataTable
        label="View people per category"
        head={["Category", "Share of SSW", "Share of total", "Minimum (100)", "Full (150)"]}
        rows={[
          ...allocation.map((a) => [a.key === "SSW" ? `SSW: ${a.name}` : a.key === "ESDP" ? "ESDP: 7 priority sectors" : "Student visa", a.ofSsw, `${a.share}%`, a.min, a.full]),
          ["SSW subtotal", "100%", "50%", 50, 75],
          ["Year 1 total", "–", "100%", 100, 150],
        ]}
      />
    </>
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
