import { redirect } from "next/navigation";
import { getToken } from "./auth";
import { API_URL } from "./jobs";

export interface Registration {
  id: number;
  name: string;
  age: string;
  phone: string;
  data: Record<string, string>;
  created_at: string;
}

// Form columns in the same order as the public registration form.
export const REGISTRATION_COLUMNS: { key: string; label: string }[] = [
  { key: "otherAgency", label: "Other agency file/passport/payment" },
  { key: "height", label: "Height (cm)" },
  { key: "weight", label: "Weight (kg)" },
  { key: "japanese", label: "Japanese qualification" },
  { key: "experience", label: "Farming experience" },
  { key: "sswSkillTest", label: "SSW Skill Test passed" },
  { key: "buildingCleaning", label: "Building Cleaning SSW" },
  { key: "drivingLicence", label: "Driving licence" },
  { key: "anyRegion", label: "Any region of Japan" },
  { key: "shareRoom", label: "Share room" },
  { key: "wake5am", label: "Wake up 5 AM" },
  { key: "winterReturn", label: "Winter return objection" },
  { key: "winterCleaning", label: "Winter cleaning accepted" },
  { key: "sector", label: "Sector" },
  { key: "job", label: "Job" },
];

export async function listRegistrations(): Promise<Registration[]> {
  const token = await getToken();
  const res = await fetch(`${API_URL}/registrations/`, {
    cache: "no-store",
    headers: token ? { Authorization: `Token ${token}` } : {},
  });
  if (res.status === 401 || res.status === 403) redirect("/login");
  if (!res.ok) throw new Error(`Failed to load registrations (${res.status})`);
  return res.json();
}

export async function removeRegistration(id: string) {
  const token = await getToken();
  const res = await fetch(`${API_URL}/registrations/${id}/`, {
    method: "DELETE",
    cache: "no-store",
    headers: token ? { Authorization: `Token ${token}` } : {},
  });
  if (res.status === 401 || res.status === 403) redirect("/login");
}
