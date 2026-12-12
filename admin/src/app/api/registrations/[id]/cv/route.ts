import { NextResponse } from "next/server";
import { getToken } from "@/lib/auth";
import { API_URL } from "@/lib/jobs";

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const token = await getToken();
  if (!token) {
    return NextResponse.json({ detail: "Unauthorized" }, { status: 401 });
  }
  const { id } = await params;
  const res = await fetch(`${API_URL}/registrations/${id}/`, {
    headers: { Authorization: `Token ${token}` },
    cache: "no-store",
  });
  if (!res.ok) {
    return NextResponse.json({ detail: "Not found" }, { status: res.status });
  }
  const row = await res.json();
  const dataUrl: string = row?.data?.cvFileData ?? "";
  const fileName: string = row?.data?.cvFileName || `cv-${id}.pdf`;
  const match = dataUrl.match(/^data:([^;]+);base64,(.+)$/);
  if (!match) {
    return NextResponse.json({ detail: "No CV uploaded" }, { status: 404 });
  }
  const mime = match[1];
  const buf = Buffer.from(match[2], "base64");
  const inline = new URL(req.url).searchParams.get("view") === "1";
  const safeName = fileName.replace(/["\r\n]/g, "_");
  return new NextResponse(buf, {
    status: 200,
    headers: {
      "Content-Type": mime,
      "Content-Disposition": `${inline ? "inline" : "attachment"}; filename="${safeName}"`,
    },
  });
}
