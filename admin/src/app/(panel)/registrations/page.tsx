import { listRegistrations } from "@/lib/registrations";
import { T } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export default async function RegistrationsPage() {
  const rows = await listRegistrations();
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
        <a
          href="/api/registrations/export"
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

      <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b bg-gray-50 text-xs uppercase text-gray-500">
            <tr>
              <th className="px-4 py-3"><T en="Name" jp="氏名" /></th>
              <th className="px-4 py-3"><T en="Age" jp="年齢" /></th>
              <th className="px-4 py-3"><T en="Phone" jp="電話番号" /></th>
              <th className="px-4 py-3"><T en="Japanese" jp="日本語" /></th>
              <th className="px-4 py-3"><T en="Experience" jp="経験" /></th>
              <th className="px-4 py-3"><T en="Submitted" jp="提出日" /></th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {rows.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-gray-500">
                  <T en="No registrations yet." jp="登録はまだありません。" />
                </td>
              </tr>
            ) : (
              rows.map((r) => (
                <tr key={r.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium">{r.name}</td>
                  <td className="px-4 py-3 text-gray-600">{r.age}</td>
                  <td className="px-4 py-3 text-gray-600">{r.phone}</td>
                  <td className="px-4 py-3 text-gray-600">{r.data?.japanese || "—"}</td>
                  <td className="px-4 py-3 text-gray-600">{r.data?.experience || "—"}</td>
                  <td className="px-4 py-3 text-gray-500">{new Date(r.created_at).toLocaleDateString()}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
