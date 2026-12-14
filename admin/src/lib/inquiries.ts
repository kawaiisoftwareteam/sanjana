import { redirect } from "next/navigation";
import { getToken } from "./auth";
import { API_URL } from "./jobs";

export interface EmployerInquiry {
  id: number;
  company_name: string;
  contact_person: string;
  email: string;
  phone: string;
  industry: string;
  workers_needed: string;
  visa_type: string;
  data: Record<string, unknown>;
  created_at: string;
}

export async function listInquiries(): Promise<EmployerInquiry[]> {
  const token = await getToken();
  const res = await fetch(`${API_URL}/employer-inquiries/`, {
    cache: "no-store",
    headers: token ? { Authorization: `Token ${token}` } : {},
  });
  if (res.status === 401 || res.status === 403) redirect("/login");
  if (!res.ok) throw new Error(`Failed to load inquiries (${res.status})`);
  return res.json();
}

export async function removeInquiry(id: string) {
  const token = await getToken();
  const res = await fetch(`${API_URL}/employer-inquiries/${id}/`, {
    method: "DELETE",
    cache: "no-store",
    headers: token ? { Authorization: `Token ${token}` } : {},
  });
  if (res.status === 401 || res.status === 403) redirect("/login");
}
