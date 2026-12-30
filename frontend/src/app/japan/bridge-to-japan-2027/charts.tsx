import type { ReactNode } from "react";
import { funnel, jft, jftLevels, jlpt, monthlyArrivals, pathways, sectorCaps } from "./data";

// Charts are plain HTML/SVG with CSS-only tooltips, so every value is in the static page
// and the site translator can reach the labels.

const RED = "#c1262e";
const BLUE = "#1a7fb0";
export const fmt = (n: number) => n.toLocaleString("en-US");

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

export function Legend({ items, dark = false }: { items: [string, string][]; dark?: boolean }) {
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

export function DataTable({ head, rows, label = "View as table" }: { head: string[]; rows: (string | number)[][]; label?: string }) {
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
                  <td key={i} className={`py-2 pr-4 ${i ? "text-right" : ""}`}>{typeof c === "number" ? fmt(c) : c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}

/** 5,000 people as a sun disc, with the 2,600 students as the inner disc. Areas are to scale. */
export function LegacySun() {
  const inner = Math.sqrt(2600 / 5000) * 100;
  return (
    <div
      role="img"
      aria-label="5,000 people sent in total, of whom 2,600 were students sent to Japan"
      className="relative mx-auto aspect-square w-full max-w-[420px] rounded-full bg-[#f6dcdc]"
    >
      <div className="absolute inset-x-0 top-[7%] text-center text-[#171b1c]">
        <p className="text-[36px] sm:text-[46px] font-bold leading-none">5,000</p>
        <p className="mt-1 text-[15px]">people sent, all pathways</p>
      </div>
      <div
        className="absolute bottom-0 left-1/2 flex -translate-x-1/2 flex-col items-center justify-center rounded-full bg-[#c1262e] text-white"
        style={{ width: `${inner}%`, height: `${inner}%` }}
      >
        <p className="text-[42px] sm:text-[58px] font-bold leading-none">2,600</p>
        <p className="mt-2 text-base">students sent to Japan</p>
      </div>
    </div>
  );
}

/** One dot per person: 200 planned arrivals, grouped by pathway and half-year. */
export function ArrivalDots() {
  return (
    <div>
      <Legend items={[[RED, "January to June: 60"], [BLUE, "July to December: 140"]]} />
      <div className="mt-6 divide-y divide-black/10">
        {pathways.map((p) => (
          <div key={p.name} className="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-3 py-4 sm:grid-cols-[170px_1fr_56px]">
            <div>
              <p className="font-semibold text-[#171b1c]">{p.name}</p>
              <p className="text-sm text-[#666]">{p.visa}</p>
            </div>
            <div
              role="img"
              tabIndex={0}
              aria-label={`${p.name}: ${p.h1} arrivals planned for January to June, ${p.h2} for July to December`}
              className="group relative order-3 col-span-2 grid grid-cols-[repeat(25,minmax(0,11px))] gap-1 rounded sm:order-none sm:col-span-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c1262e]"
            >
              {Array.from({ length: p.h1 + p.h2 }, (_, i) => (
                <span key={i} aria-hidden="true" className="aspect-square w-full rounded-full" style={{ background: i < p.h1 ? RED : BLUE }} />
              ))}
              <Tip className="bottom-full left-0 mb-2" value={`${p.h1} + ${p.h2}`} label="First half + second half" />
            </div>
            <p className="text-right text-[26px] font-bold text-[#171b1c]">{p.h1 + p.h2}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Running total of arrivals, drawn as the climb of a bridge cable with a hanger for each month. */
export function BridgeChart() {
  const W = 1000, H = 300, MAX = 200;
  const steps = monthlyArrivals.map((_, i) => monthlyArrivals.slice(0, i + 1).reduce((sum, m) => sum + m[1], 0));
  const x = (i: number) => ((i + 0.5) / 12) * W;
  const y = (v: number) => H - (v / MAX) * H;
  const line = steps.map((v, i) => `${x(i)},${y(v)}`).join(" ");
  return (
    <div>
      <div className="flex">
        <div aria-hidden="true" className="relative h-[240px] w-9 shrink-0 text-xs tabular-nums text-white/65 sm:h-[300px]">
          {[0, 50, 100, 150, 200].map((v) => (
            <span key={v} className="absolute right-2 translate-y-1/2" style={{ bottom: `${(v / MAX) * 100}%` }}>{v}</span>
          ))}
        </div>
        <div className="relative h-[240px] flex-1 sm:h-[300px]">
          {[0, 50, 100, 150, 200].map((v) => (
            <span key={v} aria-hidden="true" className="absolute inset-x-0 h-px bg-white/12" style={{ bottom: `${(v / MAX) * 100}%` }} />
          ))}
          <svg aria-hidden="true" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
            <polygon points={`${x(0)},${H} ${line} ${x(11)},${H}`} fill="#f2c879" opacity="0.1" />
            {steps.map((v, i) => (
              <line key={i} x1={x(i)} x2={x(i)} y1={y(v)} y2={H} stroke="#f2c879" strokeOpacity="0.4" vectorEffect="non-scaling-stroke" />
            ))}
            <polyline points={line} fill="none" stroke="#f2c879" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
          <div className="absolute inset-0 grid grid-cols-12">
            {monthlyArrivals.map(([m, n], i) => (
              <div
                key={m}
                tabIndex={0}
                role="img"
                aria-label={`${m}: ${n} arrivals, ${steps[i]} in total`}
                className="group relative rounded focus-visible:outline-2 focus-visible:outline-white/70"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 size-[11px] -translate-x-1/2 translate-y-1/2 rounded-full bg-[#f2c879] ring-2 ring-[#0c2230] transition-transform group-hover:scale-140"
                  style={{ bottom: `${(steps[i] / MAX) * 100}%` }}
                />
                {(i === 5 || i === 11) && (
                  <span
                    aria-hidden="true"
                    className="absolute right-1/2 mb-3 mr-1 text-[22px] font-bold leading-none text-white sm:text-[28px]"
                    style={{ bottom: `${(steps[i] / MAX) * 100}%` }}
                  >
                    {steps[i]}
                  </span>
                )}
                <Tip
                  className={`bottom-3 bg-white! text-[#171b1c]! [&_span]:text-[#555]! ${i < 3 ? "left-0" : i > 8 ? "right-0" : "left-1/2 -translate-x-1/2"}`}
                  value={n ? `+${n}` : "0"}
                  label={`${m} · total ${steps[i]}`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="ml-9 mt-3 grid grid-cols-12 text-center text-[11px] text-white/80 sm:text-sm">
        {monthlyArrivals.map(([m, n]) => (
          <div key={m}>
            <p>{m}</p>
            <p aria-hidden="true" className="mt-0.5 font-semibold text-white">{n ? `+${n}` : "0"}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/** 650 candidates narrowing to 200 arrivals. */
export function Funnel() {
  return (
    <ol className="flex flex-col gap-[14px]">
      {funnel.map(([label, n], i) => {
        const last = i === funnel.length - 1;
        return (
          <li key={label} className="grid grid-cols-[56px_1fr] items-center gap-4">
            <span className="text-right text-[24px] font-bold text-[#171b1c]">{n}</span>
            <div>
              <p className="mb-1.5 text-[15px] text-[#444]">{label}</p>
              <span
                aria-hidden="true"
                className="block h-[14px] rounded-r"
                style={{ width: `${(n / 650) * 100}%`, background: last ? RED : "#8fa3ae" }}
              />
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/** Three-sector ceiling as discs. Areas are to scale. */
export function SectorDiscs() {
  const max = sectorCaps[0].value;
  return (
    <div className="flex items-end justify-center gap-[3%]">
      {sectorCaps.map((s) => (
        <div key={s.name} className="text-center" style={{ width: `${Math.sqrt(s.value / max) * 36}%` }}>
          <div className="flex aspect-square w-full items-center justify-center rounded-full bg-[#c1262e] text-white">
            <span className="text-[15px] font-bold min-[420px]:text-[19px] sm:text-[28px]">{fmt(s.value)}</span>
          </div>
          <p className="mt-3 text-sm font-semibold text-[#171b1c] sm:text-base">{s.name}</p>
        </div>
      ))}
    </div>
  );
}

/** Horizontal bars where the solid part is a subset of the pale track (passes out of examinees). */
export function PartBars({ rows, max, part, whole, color = RED }: {
  rows: readonly (readonly [string, number, number])[];
  max: number;
  part: string;
  whole: string;
  color?: string;
}) {
  return (
    <div className="flex flex-col gap-5">
      {rows.map(([label, all, some]) => (
        <div key={label} tabIndex={0} className="group relative rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c1262e]">
          <div className="mb-1.5 flex items-baseline justify-between gap-4">
            <p className="text-[15.5px] font-medium text-[#171b1c]">{label}</p>
            <p className="text-lg font-bold tabular-nums text-[#171b1c]">{fmt(some)}</p>
          </div>
          <div className="relative h-[14px]">
            <span aria-hidden="true" className="absolute inset-y-0 left-0 min-w-[3px] rounded-r" style={{ width: `${(all / max) * 100}%`, background: `color-mix(in srgb, ${color} 22%, white)` }} />
            <span aria-hidden="true" className="absolute inset-y-0 left-0 min-w-[2px] rounded-r" style={{ width: `${(some / max) * 100}%`, background: color }} />
          </div>
          <Tip className="bottom-full right-0 mb-1" value={`${fmt(some)} / ${fmt(all)}`} label={`${part} / ${whole} · ${Math.round((some / all) * 100)}%`} />
        </div>
      ))}
    </div>
  );
}

export function JlptChart() {
  return (
    <>
      <Legend items={[[BLUE, "Sat the exam"], ["#cbe1ec", "Applied"]]} />
      <div className="mt-6">
        <PartBars rows={jlpt} max={12350} part="sat the exam" whole="applied" color={BLUE} />
      </div>
      <DataTable head={["Level", "Applicants", "Examinees"]} rows={[...jlpt.map((r) => [...r]), ["Total", 17059, 15123]]} />
    </>
  );
}

export function JftChart() {
  const max = 3500;
  return (
    <>
      <Legend items={[[BLUE, "Reached A2.2"], ["#cbe1ec", "All examinees"]]} />
      <div className="mt-8 grid h-[230px] grid-cols-4 border-b border-black/20">
        {jft.map(([p, all, a2]) => (
          <div key={p} tabIndex={0} role="img" aria-label={`${p}: ${fmt(a2)} of ${fmt(all)} reached A2.2`} className="group relative flex items-end justify-center focus-visible:outline-2 focus-visible:outline-[#c1262e]">
            <span aria-hidden="true" className="relative block w-6 rounded-t bg-[#cbe1ec]" style={{ height: `${(all / max) * 100}%` }}>
              <span className="absolute -top-7 left-1/2 -translate-x-1/2 text-sm font-semibold text-[#171b1c]">{fmt(all)}</span>
              <span className="absolute inset-x-0 bottom-0 rounded-t bg-[#1a7fb0]" style={{ height: `${(a2 / all) * 100}%` }} />
            </span>
            <Tip className="bottom-2 left-1/2 -translate-x-1/2" value={`${fmt(a2)} / ${fmt(all)}`} label={`reached A2.2 · ${Math.round((a2 / all) * 100)}%`} />
          </div>
        ))}
      </div>
      <div aria-hidden="true" className="mt-2 grid grid-cols-4 text-center text-sm text-[#555]">
        {jft.map(([p]) => <span key={p}>{p}</span>)}
      </div>
      <DataTable head={["2026 period", "Examinees", "A2.2 results"]} rows={[...jft.map((r) => [...r]), ["Total", 9920, 4269]]} />
      <DataTable
        label="View levels attained, August to November"
        head={["Level", "Aug–Sep", "Oct–Nov", "Total"]}
        rows={[...jftLevels.map(([l, a, b]) => [l, a, b, a + b]), ["Total", 2507, 2663, 5170]]}
      />
    </>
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
