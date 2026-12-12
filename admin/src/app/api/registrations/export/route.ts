import ExcelJS from "exceljs";
import { NextResponse } from "next/server";
import { getToken } from "@/lib/auth";
import { API_URL } from "@/lib/jobs";
import { REGISTRATION_COLUMNS, type Registration } from "@/lib/registrations";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const token = await getToken();
  if (!token) return NextResponse.json({ detail: "Unauthorized" }, { status: 401 });

  const jobFilter = new URL(req.url).searchParams.get("job") ?? "";

  const res = await fetch(`${API_URL}/registrations/`, {
    cache: "no-store",
    headers: { Authorization: `Token ${token}` },
  });
  if (!res.ok) return NextResponse.json({ detail: "Failed to load registrations" }, { status: res.status });
  let rows: Registration[] = await res.json();
  if (jobFilter) {
    rows = rows.filter((r) => (r.data?.job ?? "") === jobFilter);
  }

  const wb = new ExcelJS.Workbook();
  const ws = wb.addWorksheet("Registrations");
  ws.columns = [
    { header: "#", key: "id", width: 6 },
    { header: "Submitted", key: "created", width: 20 },
    { header: "Name", key: "name", width: 24 },
    { header: "Age", key: "age", width: 8 },
    { header: "Phone", key: "phone", width: 18, style: { numFmt: "@" } },
    { header: "CV File", key: "cvFile", width: 24 },
    ...REGISTRATION_COLUMNS.map((c) => ({ header: c.label, key: c.key, width: 30 })),
  ];
  ws.getRow(1).font = { bold: true };
  ws.views = [{ state: "frozen", ySplit: 1 }];

  for (const r of rows) {
    ws.addRow({
      id: r.id,
      created: new Date(r.created_at).toLocaleString("en-GB", { timeZone: "Asia/Dhaka" }),
      name: r.name,
      age: r.age,
      phone: r.phone,
      cvFile: r.data?.cvFileName || "",
      ...Object.fromEntries(REGISTRATION_COLUMNS.map((c) => [c.key, r.data?.[c.key] ?? ""])),
    });
  }

  const buf = await wb.xlsx.writeBuffer();
  const stamp = new Date().toISOString().slice(0, 10);
  const slug = jobFilter ? `-${jobFilter.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 30) || "filtered"}` : "";
  return new NextResponse(buf as ArrayBuffer, {
    headers: {
      "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": `attachment; filename="registrations${slug}-${stamp}.xlsx"`,
    },
  });
}
