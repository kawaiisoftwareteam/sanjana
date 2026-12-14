import { revalidatePath } from "next/cache";
import { ConfirmDeleteButton } from "@/components/ConfirmActions";
import { listInquiries, removeInquiry } from "@/lib/inquiries";
import { T } from "@/lib/i18n";

export const dynamic = "force-dynamic";

async function deleteInquiryAction(formData: FormData) {
  "use server";
  const id = String(formData.get("id") ?? "");
  if (id) {
    await removeInquiry(id);
    revalidatePath("/inquiries");
  }
}

export default async function InquiriesPage() {
  const rows = await listInquiries();
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">
          <T en="Japanese Employer Inquiries" jp="日本企業からの採用相談" />
        </h1>
        <p className="text-sm text-gray-500">
          <T en={`${rows.length} inquiries`} jp={`${rows.length}件の問い合わせ`} />
        </p>
      </div>

      <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b bg-gray-50 text-xs uppercase text-gray-500">
            <tr>
              <th className="px-4 py-3"><T en="Company" jp="企業名" /></th>
              <th className="px-4 py-3"><T en="Contact" jp="担当者" /></th>
              <th className="px-4 py-3"><T en="Industry" jp="業種" /></th>
              <th className="px-4 py-3"><T en="Visa" jp="在留資格" /></th>
              <th className="px-4 py-3"><T en="Workers" jp="希望人数" /></th>
              <th className="px-4 py-3"><T en="Submitted" jp="送信日" /></th>
              <th className="px-4 py-3 text-right"><T en="Actions" jp="操作" /></th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {rows.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-gray-500">
                  <T en="No employer inquiries yet." jp="企業からの問い合わせはまだありません。" />
                </td>
              </tr>
            ) : (
              rows.map((r) => (
                <tr key={r.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium">
                    <div>{r.company_name}</div>
                    <div className="text-xs text-gray-500">{r.email}</div>
                  </td>
                  <td className="px-4 py-3 text-gray-600">
                    <div>{r.contact_person || "—"}</div>
                    <div className="text-xs text-gray-500">{r.phone}</div>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{r.industry || "—"}</td>
                  <td className="px-4 py-3 text-gray-600">{r.visa_type || "—"}</td>
                  <td className="px-4 py-3 text-gray-600">{r.workers_needed || "—"}</td>
                  <td className="px-4 py-3 text-gray-500">{new Date(r.created_at).toLocaleDateString()}</td>
                  <td className="px-4 py-3 text-right">
                    <form action={deleteInquiryAction} className="inline">
                      <input type="hidden" name="id" value={r.id} />
                      <ConfirmDeleteButton
                        title="Delete Inquiry"
                        messageEn="Are you sure you want to delete this inquiry?"
                        messageJp="この問い合わせを削除してもよろしいですか？"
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
