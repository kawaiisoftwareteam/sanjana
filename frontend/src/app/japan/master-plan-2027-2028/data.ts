// Figures from the "2-Year Strategic Workforce & Deployment Plan (2027–2028)". Update the numbers here; the charts follow.

export type Range = readonly [min: number, max: number];

export const output: { stage: string; y1: Range; y2: Range; total: Range }[] = [
  { stage: "Enrolled", y1: [160, 200], y2: [240, 300], total: [400, 500] },
  { stage: "Passed", y1: [120, 150], y2: [190, 240], total: [310, 390] },
  { stage: "Deployed", y1: [100, 150], y2: [200, 240], total: [300, 390] },
];

export const growth = [
  ["Daily active batches", "4", "6 (+50%)", "–"],
  ["Students per 6-month cycle", "80–100", "120–150", "–"],
  ["Enrolled per year (2 cycles)", "160–200", "240–300", "400–500"],
  ["Target pass rate", "75%", "78–80%", "78% average"],
  ["Qualified candidates", "120–150", "190–240", "310–390"],
  ["Japan deployment target", "100–150", "200–240", "300–390"],
];

export const quarters = [
  { q: "Q1", months: "Months 1–3", cycle: 1, activity: "JLPT N5 (4 batches)", enrolled: 100, passed: null, deployment: "Pre-selection" },
  { q: "Q2", months: "Months 4–6", cycle: 1, activity: "N4 / JFT-Basic and skill test", enrolled: 100, passed: 75, deployment: "50–75" },
  { q: "Q3", months: "Months 7–9", cycle: 2, activity: "JLPT N5 (4 new batches)", enrolled: 100, passed: null, deployment: "Cycle 1 flights" },
  { q: "Q4", months: "Months 10–12", cycle: 2, activity: "N4 / JFT-Basic and interviews", enrolled: 100, passed: 75, deployment: "50–75" },
] as const;

export const visaColors = { SSW: "#c1262e", ESDP: "#2a78b5", Student: "#c98a1b" } as const;

export const visaMix = [
  { key: "SSW", name: "Specified Skilled Worker (SSW)", share: 50, min: 50, full: 75 },
  { key: "ESDP", name: "Employment for Skill Development (ESDP)", share: 30, min: 30, full: 45 },
  { key: "Student", name: "Student visa", share: 20, min: 20, full: 30 },
] as const;

export const allocation = [
  { key: "SSW", name: "Agriculture", ofSsw: "40%", share: 20, min: 20, full: 30 },
  { key: "SSW", name: "Nursing care", ofSsw: "28%", share: 14, min: 14, full: 21 },
  { key: "SSW", name: "Construction", ofSsw: "20%", share: 10, min: 10, full: 15 },
  { key: "SSW", name: "Building cleaning", ofSsw: "12%", share: 6, min: 6, full: 9 },
  { key: "ESDP", name: "7 priority sectors", ofSsw: "–", share: 30, min: 30, full: 45 },
  { key: "Student", name: "Language and vocational schools", ofSsw: "–", share: 20, min: 20, full: 30 },
] as const;

/** Candidates available today ("Current Ready Candidate Pool" in the plan). The ESDP group has no male/female split. */
export const readyPool = [
  { name: "Agriculture", role: "Crop and farm worker", male: 90, female: 10 },
  { name: "Nursing care", role: "Caregiver", male: 30, female: 20 },
  { name: "Construction", role: "Site and technical worker", male: 30, female: 0 },
] as const;

export const readyEsdp = 70;

/** The three ESDP sectors that are also SSW focus sectors, shown with a photo. */
export const esdpFeatured = [
  { name: "Agriculture and crop production", text: "Crop farming, greenhouse operations, livestock support", image: "/hero/optimized/strawberry-768.webp", alt: "Worker picking strawberries in a greenhouse" },
  { name: "Nursing care (caregiving)", text: "Elderly care facilities, daily living assistance, hygiene support", image: "/hero/optimized/nurse-768.webp", alt: "Care worker tending plants with an older man" },
  { name: "Construction", text: "Civil engineering, scaffolding, formwork, rebar and site operations", image: "/hero/optimized/construction-768.webp", alt: "Construction team reviewing blueprints on site" },
];

export const esdpMore = [
  ["Building cleaning management", "Commercial facility maintenance, sanitation and safety standards"],
  ["Food and beverage manufacturing", "Food processing lines, packaging, HACCP hygiene compliance"],
  ["Shipbuilding and ship machinery", "Welding, hull assembly, painting, marine mechanical maintenance"],
  ["Accommodation (hotel and hospitality)", "Front-desk support, housekeeping, guest services and banquet operations"],
];

export const onDemand = [
  ["Dedicated batches", "Custom recruitment and batch formation matched to the Japanese employer's job description, age and skill criteria."],
  ["Custom curriculum", "JLPT N5/N4 or JFT-Basic plus technical vocabulary, safety protocols, 5S, Hou-Ren-So and trade tests."],
  ["Screening and interviews", "Online or in-person Dhaka interviews supported by practical trade test video evaluations."],
];
