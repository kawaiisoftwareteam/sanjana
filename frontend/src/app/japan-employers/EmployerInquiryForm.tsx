"use client";

import { useState } from "react";
import { API_URL } from "@/lib/api";
import { trackEvent } from "@/lib/tracking";

const industries = [
  "Construction (建設)",
  "Nursing Care (介護)",
  "Manufacturing (製造業)",
  "Agriculture (農業)",
  "Food Processing (飲食料品製造)",
  "Food Service (外食業)",
  "Automobile Maintenance (自動車整備)",
  "Building Cleaning (ビルクリーニング)",
  "Hospitality (宿泊)",
  "IT & Engineering (技術・人文知識・国際業務)",
  "Other (その他)",
];

const visaTypes = [
  "Specified Skilled Worker (SSW Type-1 / 特定技能1号)",
  "Technical Intern Training (TITP / 技能実習生)",
  "Engineer / Specialist in Humanities (技術・人文知識・国際業務)",
  "Consultation Needed (要相談)",
];

const inputCls =
  "h-[48px] w-full rounded-[10px] border border-black/15 bg-white px-3.5 text-[15px] text-[#151719] placeholder:text-[#9a9ea8] focus:outline-2 focus:outline-[#cc0a2f]";

export default function EmployerInquiryForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "failed">("idle");

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      company_name: String(fd.get("company_name") ?? "").trim(),
      contact_person: String(fd.get("contact_person") ?? "").trim(),
      email: String(fd.get("email") ?? "").trim(),
      phone: String(fd.get("phone") ?? "").trim(),
      industry: String(fd.get("industry") ?? "").trim(),
      workers_needed: String(fd.get("workers_needed") ?? "").trim(),
      visa_type: String(fd.get("visa_type") ?? "").trim(),
      data: {
        age: String(fd.get("age") ?? "").trim(),
        country_origin: String(fd.get("country_origin") ?? "Bangladesh").trim(),
        sex: String(fd.get("sex") ?? "").trim(),
        prefecture: String(fd.get("prefecture") ?? "").trim(),
        japanese_level: String(fd.get("japanese_level") ?? "").trim(),
        target_timeline: String(fd.get("target_timeline") ?? "").trim(),
        notes: String(fd.get("notes") ?? "").trim(),
        source: "japan-employers-page",
      },
    };

    setStatus("sending");
    try {
      const res = await fetch(`${API_URL}/employer-inquiries/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus("done");
      trackEvent(
        "Lead",
        {
          sector: payload.industry,
          content_category: "japanese_employer_inquiry",
        },
        { isStandardMeta: true, gtmEvent: "employer_inquiry_submit" },
      );
      form.reset();
    } catch {
      setStatus("failed");
    }
  };

  if (status === "done") {
    return (
      <div className="rounded-[20px] bg-[#effaf3] border border-[#bfe8cd] p-8 text-center">
        <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-[#16a34a] text-white text-2xl font-bold">
          ✓
        </div>
        <h3 className="text-[22px] font-bold text-[#166534] mt-4">
          Thank you! Your recruitment inquiry has been received.
        </h3>
        <p className="text-[#166534]/90 text-[15.5px] mt-2 max-w-[520px] mx-auto">
          Our Tokyo &amp; Dhaka corporate coordination team will respond in Japanese or English within 1–2 business days
          with candidate availability and an actionable recruitment schedule.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 h-[46px] px-6 rounded-[10px] bg-[#151719] text-white font-semibold hover:bg-black cursor-pointer"
        >
          Submit another inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
      <label className="flex flex-col gap-1.5 text-[14px] font-semibold text-[#151719]">
        <span>
          Company Name <span className="text-[#cc0a2f]">*</span>
        </span>
        <input name="company_name" required placeholder="e.g. Tokyo Kogyo Co., Ltd." className={inputCls} />
      </label>

      <label className="flex flex-col gap-1.5 text-[14px] font-semibold text-[#151719]">
        <span>
          Contact Person <span className="text-[#cc0a2f]">*</span>
        </span>
        <input name="contact_person" required placeholder="Full name / Department" className={inputCls} />
      </label>

      <label className="flex flex-col gap-1.5 text-[14px] font-semibold text-[#151719]">
        <span>
          Business Email <span className="text-[#cc0a2f]">*</span>
        </span>
        <input name="email" type="email" required placeholder="hr@company.co.jp" className={inputCls} />
      </label>

      <label className="flex flex-col gap-1.5 text-[14px] font-semibold text-[#151719]">
        <span>
          Phone Number <span className="text-[#cc0a2f]">*</span>
        </span>
        <input name="phone" type="tel" required placeholder="+81 3-XXXX-XXXX" className={inputCls} />
      </label>

      <label className="flex flex-col gap-1.5 text-[14px] font-semibold text-[#151719]">
        <span>
          Industry Sector <span className="text-[#cc0a2f]">*</span>
        </span>
        <input
          name="industry"
          list="industry-options"
          required
          placeholder="e.g. Construction, Nursing Care, Manufacturing..."
          className={inputCls}
        />
        <datalist id="industry-options">
          {industries.map((ind) => (
            <option key={ind} value={ind} />
          ))}
        </datalist>
      </label>

      <label className="flex flex-col gap-1.5 text-[14px] font-semibold text-[#151719]">
        <span>
          Visa Category <span className="text-[#cc0a2f]">*</span>
        </span>
        <input
          name="visa_type"
          list="visa-options"
          required
          placeholder="e.g. SSW Type-1, TITP, Engineer..."
          className={inputCls}
        />
        <datalist id="visa-options">
          {visaTypes.map((v) => (
            <option key={v} value={v} />
          ))}
        </datalist>
      </label>

      <label className="flex flex-col gap-1.5 text-[14px] font-semibold text-[#151719]">
        <span>Age</span>
        <input name="age" placeholder="e.g. 20–35 years" className={inputCls} />
      </label>

      <label className="flex flex-col gap-1.5 text-[14px] font-semibold text-[#151719]">
        <span>Country Origin</span>
        <input
          name="country_origin"
          value="🇧🇩 Bangladesh"
          readOnly
          className={`${inputCls} bg-[#f8f9fb] text-[#151719] font-medium cursor-default`}
        />
      </label>

      <label className="flex flex-col gap-1.5 text-[14px] font-semibold text-[#151719]">
        <span>Sex</span>
        <select name="sex" className={`${inputCls} cursor-pointer`}>
          <option value="Any / Both">Any / Both</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>
      </label>

      <label className="flex flex-col gap-1.5 text-[14px] font-semibold text-[#151719]">
        <span>Number of Workers Needed</span>
        <input name="workers_needed" type="number" min={1} placeholder="e.g. 5" className={inputCls} />
      </label>

      <label className="flex flex-col gap-1.5 text-[14px] font-semibold text-[#151719]">
        <span>Work Location (Prefecture / City)</span>
        <input name="prefecture" placeholder="e.g. Tokyo, Osaka, Hyogo, Aichi" className={inputCls} />
      </label>

      <label className="flex flex-col gap-1.5 text-[14px] font-semibold text-[#151719]">
        <span>Required Japanese Level</span>
        <select name="japanese_level" className={`${inputCls} cursor-pointer`}>
          <option value="JLPT N4 / JFT-Basic A2">JLPT N4 / JFT-Basic A2</option>
          <option value="JLPT N3 or higher">JLPT N3 or higher</option>
          <option value="JLPT N5 / Basic">JLPT N5 / Basic</option>
          <option value="Flexible">Flexible</option>
        </select>
      </label>

      <label className="flex flex-col gap-1.5 text-[14px] font-semibold text-[#151719]">
        <span>Target Joining Timeline</span>
        <input name="target_timeline" placeholder="e.g. Within 3–4 months" className={inputCls} />
      </label>

      <label className="sm:col-span-2 flex flex-col gap-1.5 text-[14px] font-semibold text-[#151719]">
        <span>Job Description &amp; Special Requirements</span>
        <textarea
          name="notes"
          rows={3}
          placeholder="Describe job duties, salary range, accommodation support, or preferred interview format..."
          className="w-full rounded-[10px] border border-black/15 bg-white p-3.5 text-[15px] text-[#151719] placeholder:text-[#9a9ea8] focus:outline-2 focus:outline-[#cc0a2f]"
        />
      </label>

      {status === "failed" && (
        <p className="sm:col-span-2 text-sm font-medium text-[#cc0a2f]">
          Could not submit your inquiry. Please check your connection and try again.
        </p>
      )}

      <div className="sm:col-span-2 pt-1">
        <button
          type="submit"
          disabled={status === "sending"}
          className="w-full sm:w-auto h-[52px] px-8 rounded-[12px] bg-[#cc0a2f] hover:bg-[#a60826] disabled:opacity-60 text-white font-bold text-[16px] transition-colors cursor-pointer"
        >
          {status === "sending" ? "Submitting..." : "Request Candidates & Consultation"}
        </button>
      </div>
    </form>
  );
}
