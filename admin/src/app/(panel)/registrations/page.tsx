import { revalidatePath } from "next/cache";
import { ConfirmDeleteButton } from "@/components/ConfirmActions";
import JobFilterSelect from "@/components/JobFilterSelect";
import { listRegistrations, removeRegistration } from "@/lib/registrations";
import { T } from "@/lib/i18n";

export const dynamic = "force-dynamic";

async function deleteRegistrationAction(formData: FormData) {
  "use server";
  const id = String(formData.get("id") ?? "");
  if (id) {
    await removeRegistration(id);
    revalidatePath("/registrations");
  }
}

export default async function RegistrationsPage({
  searchParams,
}: {
  searchParams: Promise<{ job?: string }>;
}) {
  const { job: selectedJob = "" } = await searchParams;
  const allRows = await listRegistrations();
  const jobOptions = Array.from(new Set(allRows.map((r) => r.data?.job).filter(Boolean) as string[]));
  const rows = selectedJob ? allRows.filter((r) => (r.data?.job ?? "") === selectedJob) : allRows;
  const exportHref = selectedJob
    ? `/api/registrations/export?job=${encodeURIComponent(selectedJob)}`
    : "/api/registrations/export";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold">
            <T en="SSW Registrations" jp="SSW登録一覧" />
          </h1>
          <p className="text-sm text-gray-500">
            <T en={`${rows.length} submissions`} jp={`${rows.length}件の登録`} />
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <JobFilterSelect jobs={jobOptions} selected={selectedJob} />
          <a
            href={exportHref}
            className="inline-flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3v12" />
              <path d="m7 10 5 5 5-5" />
              <path d="M5 21h14" />
            </svg>
            <T en="Download Excel" jp="Excelをダウンロード" />
          </a>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b bg-gray-50 text-xs uppercase text-gray-500">
            <tr>
              <th className="px-4 py-3"><T en="Name" jp="氏名" /></th>
              <th className="px-4 py-3"><T en="Job" jp="求人" /></th>
              <th className="px-4 py-3"><T en="Sector" jp="分野" /></th>
              <th className="px-4 py-3"><T en="Age" jp="年齢" /></th>
              <th className="px-4 py-3"><T en="Phone" jp="電話番号" /></th>
              <th className="px-4 py-3"><T en="Japanese" jp="日本語" /></th>
              <th className="px-4 py-3"><T en="Experience" jp="経験" /></th>
              <th className="px-4 py-3"><T en="CV" jp="履歴書" /></th>
              <th className="px-4 py-3"><T en="Submitted" jp="提出日" /></th>
              <th className="px-4 py-3 text-right"><T en="Actions" jp="操作" /></th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {rows.length === 0 ? (
              <tr>
                <td colSpan={10} className="px-4 py-8 text-center text-gray-500">
                  <T en="No registrations yet." jp="登録はまだありません。" />
                </td>
              </tr>
            ) : (
              rows.map((r) => (
                <tr key={r.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium">{r.name}</td>
                  <td className="px-4 py-3 text-gray-600 max-w-[200px] truncate" title={r.data?.job || ""}>
                    {r.data?.job || "—"}
                  </td>
                  <td className="px-4 py-3 text-gray-600">{r.data?.sector || "—"}</td>
                  <td className="px-4 py-3 text-gray-600">{r.age || "—"}</td>
                  <td className="px-4 py-3 text-gray-600">{r.phone}</td>
                  <td className="px-4 py-3 text-gray-600">{r.data?.japanese || "—"}</td>
                  <td className="px-4 py-3 text-gray-600">{r.data?.experience || "—"}</td>
                  <td className="px-4 py-3">
                    {r.data?.cvFileData ? (
                      <div className="flex items-center gap-1.5">
                        <a
                          href={`/api/registrations/${r.id}/cv?view=1`}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={r.data?.cvFileName || "View CV"}
                          className="inline-flex items-center justify-center rounded-lg border border-gray-200 p-1.5 text-gray-700 hover:bg-gray-100 hover:text-blue-600"
                        >
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                            <circle cx="12" cy="12" r="3" />
                          </svg>
                        </a>
                        <a
                          href={`/api/registrations/${r.id}/cv`}
                          title={`Download ${r.data?.cvFileName || "CV"}`}
                          className="inline-flex items-center justify-center rounded-lg border border-gray-200 p-1.5 text-gray-700 hover:bg-gray-100 hover:text-[#cc0a2f]"
                        >
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 3v12" />
                            <path d="m7 10 5 5 5-5" />
                            <path d="M5 21h14" />
                          </svg>
                        </a>
                      </div>
                    ) : (
                      <span className="text-gray-400">—</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-gray-500">{new Date(r.created_at).toLocaleDateString()}</td>
                  <td className="px-4 py-3 text-right">
                    <form action={deleteRegistrationAction} className="inline">
                      <input type="hidden" name="id" value={r.id} />
                      <ConfirmDeleteButton
                        title="Delete Registration"
                        messageEn="Are you sure you want to delete this registration? This cannot be undone."
                        messageJp="この登録を削除してもよろしいですか？元に戻せません。"
                        className="inline-flex items-center justify-center rounded-lg border border-gray-200 p-1.5 text-gray-500 hover:bg-red-50 hover:text-red-600 cursor-pointer"
                      >
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M3 6h18" />
                          <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                          <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                        </svg>
                      </ConfirmDeleteButton>
                    </form>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
