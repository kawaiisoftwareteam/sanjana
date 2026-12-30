// Figures from the "Vision 2027" plan (December 2026). Update the numbers here; the charts follow.

export const pathways = [
  { name: "Agriculture", visa: "SSW", current: 115, june: 175, h1: 20, h2: 30, image: "/images/kakehashi/rice-harvest.webp", alt: "Golden rice fields in Katori, Japan, with a train passing behind", text: "Field, greenhouse and harvest work for candidates who have passed the agriculture skills test." },
  { name: "Construction", visa: "SSW", current: 71, june: 140, h1: 15, h2: 30, image: "/hero/optimized/construction-768.webp", alt: "Construction team reviewing blueprints on site", text: "Civil engineering, building, and lifeline and equipment work." },
  { name: "Caregiving", visa: "SSW", current: 45, june: 95, h1: 5, h2: 20, image: "/hero/optimized/nurse-768.webp", alt: "Care worker supporting a patient", text: "Care roles that call for general Japanese, care skills and care Japanese." },
  { name: "Skill development", visa: "ESD / TITP", current: 89, june: 140, h1: 5, h2: 35, image: "/images/titp-hero.jpg", alt: "Trainees learning to operate workshop machinery", text: "Structured training placements, subject to approvals and transitional rules." },
  { name: "Study in Japan", visa: "Student visa", current: 70, june: 100, h1: 15, h2: 25, image: "/images/training-classroom.jpg", alt: "Students in a classroom", text: "Japanese language education, school selection and admission support." },
];

export const monthlyArrivals = [
  ["Jan", 0], ["Feb", 5], ["Mar", 10], ["Apr", 20], ["May", 10], ["Jun", 15],
  ["Jul", 20], ["Aug", 20], ["Sep", 20], ["Oct", 35], ["Nov", 20], ["Dec", 25],
] as const;

export const funnel = [
  ["Unique candidates", 650],
  ["Eligibility and document checks", 400],
  ["Interview or admission ready", 300],
  ["Employer or school selection", 250],
  ["COE and visa approved", 225],
  ["Arrived in Japan", 200],
] as const;

export const sectorCaps = [
  { name: "Caregiving", value: 135000 },
  { name: "Construction", value: 80000 },
  { name: "Agriculture", value: 78000 },
];

export const workersInJapan = [
  ["Agriculture", 334],
  ["Caregiving", 326],
  ["Construction", 168],
  ["Other sectors", 361],
] as const;

/** [label, examinees, passes] */
export const skillTests = [
  ["Agriculture", 1231, 1113],
  ["Construction", 1163, 705],
  ["Care skills", 432, 302],
  ["Care Japanese", 457, 287],
] as const;

export const constructionTests = [
  ["Civil engineering", 353, 197],
  ["Building", 681, 428],
  ["Lifeline and equipment", 129, 80],
] as const;

/** [month, agriculture examinees, agriculture passes, construction examinees, construction passes] */
export const monthlyTests = [
  ["September", 377, 341, 336, 211],
  ["October", 466, 419, 384, 235],
  ["November", 388, 353, 443, 259],
] as const;

/** [level, applicants, examinees] */
export const jlpt = [
  ["N5", 12350, 10967],
  ["N4", 4287, 3825],
  ["N3", 351, 285],
  ["N2", 51, 33],
  ["N1", 20, 13],
] as const;

/** [period, examinees, A2.2 results] */
export const jft = [
  ["Apr–May", 1645, 676],
  ["Jun–Jul", 2325, 1036],
  ["Aug–Sep", 2891, 1209],
  ["Oct–Nov", 3059, 1348],
] as const;

/** [level, Aug–Sep, Oct–Nov] */
export const jftLevels = [
  ["A1", 549, 525],
  ["A2.1", 749, 790],
  ["A2.2 (A2)", 1209, 1348],
] as const;

export const roadmap = [
  { month: "January", plan: "Verify and classify all 390 records, check sector CVs, language and skills, and build the Japanese partner list.", add: 40 },
  { month: "February", plan: "Meet Japanese employers, seek job orders, hold mock interviews and check TITP file timelines.", add: 40 },
  { month: "March", plan: "Final interviews, COE processing, April student intake and preparation for ESD approvals.", add: 40 },
  { month: "April", plan: "Begin ESD activity subject to approval, with student intake, SSW applications and new partner meetings.", add: 50 },
  { month: "May", plan: "Hold major interview sessions, select ESD candidates, prepare the July student intake and secure agreements.", add: 45 },
  { month: "June", plan: "Review the 650-candidate database and the first 60 arrivals, then prepare for 140 more.", add: 45 },
];

export const outreach = [
  ["Construction companies", 30, "polytechnics, TTCs and work experience"],
  ["Agriculture companies", 30, "agricultural training institutions"],
  ["Caregiver facilities", 25, "caregiver and nursing institutions"],
  ["Support organizations", 20, "returnees and language institutions"],
  ["Language schools", 15, "student intake and language learners"],
] as const;
