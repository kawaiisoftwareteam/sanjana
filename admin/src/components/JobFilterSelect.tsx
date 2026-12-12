"use client";

import { useRouter } from "next/navigation";
import { useAdminLang } from "@/lib/i18n";

export default function JobFilterSelect({
  jobs,
  selected,
}: {
  jobs: string[];
  selected: string;
}) {
  const router = useRouter();
  const { lang } = useAdminLang();

  const onChange = (val: string) => {
    router.push(val ? `/registrations?job=${encodeURIComponent(val)}` : "/registrations");
  };

  return (
    <select
      aria-label="Filter by job"
      value={selected}
      onChange={(e) => onChange(e.target.value)}
      className="h-[38px] max-w-[280px] rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-800 focus:border-blue-500 focus:outline-none cursor-pointer"
    >
      <option value="">{lang === "jp" ? "すべての求人 (All Jobs)" : "All Jobs"}</option>
      {jobs.map((j) => (
        <option key={j} value={j}>
          {j}
        </option>
      ))}
    </select>
  );
}
