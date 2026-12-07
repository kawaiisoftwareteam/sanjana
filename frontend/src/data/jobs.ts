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
}

export interface SectorDemand {
  sector: string;
  demand: Demand;
  note: string;
}

export const sectorDemand: SectorDemand[] = [
  { sector: "Agriculture", demand: "High", note: "Farming, greenhouse, livestock" },
  { sector: "Building Cleaning", demand: "Medium", note: "Hotels, hospitals, offices" },
];

export const jobs: Job[] = [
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
