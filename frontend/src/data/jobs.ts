// Sample listings. Replace with data from a CMS / API when available.

export type Demand = "Very High" | "High" | "Medium";

export interface Job {
  id: string;
  title: string;
  sector: string;
  country: string;
  city: string;
  visa: string;
  salary: string;
  openings: number;
  language: string;
  experience: string;
  benefits: string[];
  requirements: string[];
  demand: Demand;
  posted: string; // ISO date
  image?: string;
}

export interface SectorDemand {
  sector: string;
  demand: Demand;
  note: string;
}

export const sectorDemand: SectorDemand[] = [
  { sector: "Construction", demand: "Very High", note: "Civil Engineering, Building & Plastering, Lifeline" },
  { sector: "Agriculture", demand: "High", note: "Farming, greenhouse, livestock" },
  { sector: "Building Cleaning", demand: "Medium", note: "Hotels, hospitals, offices" },
];

export const jobs: Job[] = [
  {
    id: "ssw-construction-2026",
    title: "জাপানে SSW ভিসায় Construction কর্মী নিয়োগ (Civil, Building & Lifeline)",
    sector: "Construction",
    country: "Japan",
    city: "Tokyo & Hyogo",
    visa: "Specified Skilled Worker (SSW Type-1)",
    salary: "¥220,000–¥280,000 / month",
    openings: 6,
    language: "JLPT N4 Level",
    experience: "SSW Construction Skills & relevant experience",
    image: "/ssw/ssw-construction.webp",
    benefits: [
      "01. SSW Construction – Civil Engineering (土木): Tokyo · ¥250,000–¥280,000 · ২ জন · বয়স ২০–৩৫ বছর · পুরুষ",
      "02. SSW Construction – Building & Plastering (建築・左官): Hyogo · যাচাই সাপেক্ষে · ২ জন · বয়স ২০–৪০ বছর · পুরুষ (দেয়াল ও সিঁড়ির প্লাস্টারিং)",
      "03. SSW Construction – Lifeline & Equipment (ライフライン・設備): Hyogo · ¥220,000–¥240,000 · ২ জন · বয়স ২০–৪০ বছর · পুরুষ (পাইপ ও মেশিনে ইনসুলেশন এবং মেটাল শিট স্থাপন)",
    ],
    requirements: [
      "Updated CV",
      "Valid Passport",
      "Japanese Language Certificate (N4 Level)",
      "সংশ্লিষ্ট SSW Skills Certificate অথবা গ্রহণযোগ্য সমমানের যোগ্যতা",
      "অভিজ্ঞতার সনদ (প্রযোজ্য ক্ষেত্রে)",
    ],
    demand: "Very High",
    posted: "2026-12-12",
  },
  {
    id: "ssw-agriculture-2027",
    title: "SSW Agriculture Interview Registration 2027",
    sector: "Agriculture",
    country: "Japan",
    city: "Various regions",
    visa: "SSW Type-1",
    salary: "",
    openings: 0,
    language: "JLPT N4 / N3+ / JFT-Basic A2",
    experience: "Previous farming experience is asked in the form",
    benefits: ["Learn crop care", "Change of region 2–3 times a year", "Hands-on farm & dairy experience"],
    requirements: [
      "Work on agricultural and livestock farms in various regions of Japan",
      "Able to wake up at 5 AM every day",
      "Able to relocate to any region of Japan",
      "Able to share a room with people of other nationalities",
    ],
    demand: "High",
    posted: "2026-12-07",
  },
];

export const allCountries = Array.from(new Set(jobs.map((j) => j.country)));
export const allSectors = Array.from(new Set(jobs.map((j) => j.sector)));
export const allVisas = Array.from(new Set(jobs.map((j) => j.visa)));
