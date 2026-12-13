"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { API_URL } from "@/lib/api";
import { trackEvent } from "@/lib/tracking";

type Text = { kind: "text"; key: string; label: string; type?: string; numeric?: boolean; placeholder?: string };
type Choice = { kind: "choice" | "multi"; key: string; label: string; options: string[] };
type Field = Text | Choice;

const YES_NO = ["হ্যাঁ", "না"];

const fields: Field[] = [
  { kind: "text", key: "name", label: "নাম", placeholder: "আপনার পুরো নাম লিখুন" },
  { kind: "text", key: "age", label: "আপনার বয়স কত?", numeric: true, placeholder: "যেমন: ২৫" },
  { kind: "text", key: "phone", label: "ফোন নংঃ", type: "tel", placeholder: "যেমন: 01XXXXXXXXX" },
  {
    kind: "choice",
    key: "otherAgency",
    label:
      "আপনি কি ইতিমধ্যে অন্য কোনো এজেন্সিতে জাপানে যাওয়ার জন্য ফাইল বা পাসপোর্ট জমা দিয়েছেন অথবা কোনো ধরনের আর্থিক লেনদেন করেছেন?",
    options: [
      "না, কোনো এজেন্সিতে ফাইল/পাসপোর্ট জমা দিইনি এবং আর্থিক লেনদেনও করিনি",
      "হ্যাঁ, অন্য এজেন্সিতে ফাইল বা পাসপোর্ট জমা দিয়েছি",
      "হ্যাঁ, অন্য এজেন্সির সঙ্গে আর্থিক লেনদেন করেছি",
      "হ্যাঁ, ফাইল/পাসপোর্ট জমা দিয়েছি এবং আর্থিক লেনদেনও করেছি",
    ],
  },
  { kind: "text", key: "height", label: "আপনার উচ্চতা কত? (সেমি)", numeric: true, placeholder: "যেমন: ১৭০" },
  { kind: "text", key: "weight", label: "আপনার ওজন কত কেজি?", numeric: true, placeholder: "যেমন: ৬৫" },
  {
    kind: "choice",
    key: "japanese",
    label: "আপনার জাপানি ভাষার যোগ্যতা কী?",
    options: ["JLPT N4", "JLPT N3 বা তার বেশি", "JFT-Basic A2"],
  },
  {
    kind: "choice",
    key: "experience",
    label: "আপনার কৃষিকাজের পূর্ব অভিজ্ঞতা কতটুকু?",
    options: ["কোনো অভিজ্ঞতা নেই", "১ বছরের কম", "১–২ বছর", "২ বছরের বেশি"],
  },
  {
    kind: "multi",
    key: "sswSkillTest",
    label: "SSW Skill Test পাশ?",
    options: ["Crop Farming", "Livestock", "Building Cleaning"],
  },
  {
    kind: "choice",
    key: "buildingCleaning",
    label: "Building Cleaning বিভাগে SSW যোগ্যতা আছে কি?",
    options: ["হ্যাঁ, পাস করেছি", "না, তবে মার্চ ২০২৭-এর মধ্যে পাস করতে পারব"],
  },
  { kind: "choice", key: "drivingLicence", label: "আপনার কি বৈধ ড্রাইভিং লাইসেন্স আছে?", options: YES_NO },
  {
    kind: "choice",
    key: "anyRegion",
    label: "জাপানের যেকোনো অঞ্চলে কর্মস্থল ও বাসস্থান পরিবর্তন করতে পারবেন?",
    options: ["হ্যাঁ, কোনো আপত্তি নেই", "না, নির্দিষ্ট অঞ্চলে কাজ করতে চাই"],
  },
  { kind: "choice", key: "shareRoom", label: "ভিন্ন জাতীয়তার ব্যক্তিদের সঙ্গে একই কক্ষে থাকতে পারবেন?", options: YES_NO },
  { kind: "choice", key: "wake5am", label: "প্রতিদিন ভোর ৫টায় ঘুম থেকে উঠতে পারবেন?", options: YES_NO },
  {
    kind: "choice",
    key: "winterReturn",
    label: "শীতকালে কাজ কমে গেলে সাময়িকভাবে বাংলাদেশে ফিরে আসতে হলে আপনার আপত্তি আছে কি?",
    options: ["না, কোনো আপত্তি নেই", "হ্যাঁ, আপত্তি আছে"],
  },
  {
    kind: "choice",
    key: "winterCleaning",
    label:
      "শীতকালে Building Cleaning-এর কাজ নিশ্চিত নয় এবং কাজ না থাকলে বাংলাদেশে ফিরে আসতে হতে পারে—এটি মেনে নিচ্ছেন?",
    options: ["হ্যাঁ, সম্পূর্ণ বুঝেছি ও সম্মত", "না, সম্মত নই"],
  },
];

const inputCls =
  "h-[48px] w-full rounded-[10px] border border-black/15 bg-white px-3 text-[15px] text-[#151719] focus:outline-2 focus:outline-[#cc0a2f]";

export default function ApplyForm({ jobId, jobTitle }: { jobId?: string; jobTitle: string }) {
  const isConstruction = jobId === "ssw-construction-2026";
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "failed">("idle");
  const [error, setError] = useState("");
  const [cvFile, setCvFile] = useState<{ name: string; dataUrl: string } | null>(null);
  const [cvError, setCvError] = useState("");

  const router = useRouter();

  useEffect(() => {
    trackEvent(
      "ViewContent",
      { job_id: jobId || "general", job_title: jobTitle, content_category: "job_apply_page" },
      { isStandardMeta: true, gtmEvent: "view_job_details" },
    );
  }, [jobId, jobTitle]);

  const onCvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCvError("");
    const file = e.target.files?.[0];
    if (!file) {
      setCvFile(null);
      return;
    }
    if (file.size > 1024 * 1024) {
      setCvError("CV ফাইলের সাইজ সর্বোচ্চ 1 MB হতে পারবে।");
      setCvFile(null);
      e.target.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setCvFile({ name: file.name, dataUrl: reader.result });
      }
    };
    reader.readAsDataURL(file);
  };

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const data: Record<string, string> = {};

    if (isConstruction) {
      data.name = String(fd.get("name") ?? "").trim();
      data.phone = String(fd.get("phone") ?? "").trim();
      data.sector = String(fd.get("sector") ?? "").trim();
      if (!data.sector) {
        setError("অনুগ্রহ করে একটি সেক্টর নির্বাচন করুন।");
        setStatus("failed");
        return;
      }
      if (cvFile) {
        data.cvFileName = cvFile.name;
        data.cvFileData = cvFile.dataUrl;
      }
    } else {
      fields.forEach((f) => {
        data[f.key] =
          f.kind === "multi" ? fd.getAll(f.key).map(String).join(", ") : String(fd.get(f.key) ?? "").trim();
      });
      if (!data.sswSkillTest) {
        setError("অন্তত একটি অপশন বেছে নিন: SSW Skill Test পাশ?");
        setStatus("failed");
        return;
      }
    }
    data.job = jobTitle;

    setError("");
    setStatus("sending");
    try {
      const res = await fetch(`${API_URL}/registrations/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: data.name, age: data.age ?? "", phone: data.phone, data }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus("done");
      trackEvent(
        "Lead",
        {
          job_id: jobId || "general",
          job_title: jobTitle,
          sector: data.sector || "",
          content_category: "job_application",
        },
        { isStandardMeta: true, gtmEvent: "job_application_submit" },
      );
    } catch {
      setStatus("failed");
    }
  };

  return (
    <>
    <form onSubmit={submit} className="bg-white rounded-[18px] border border-black/5 shadow-sm p-4 sm:p-8 flex flex-col gap-5 sm:gap-6">
      <p className="text-[13.5px] text-[#737783]">
        <span className="text-[#cc0a2f]">*</span> আবশ্যক
      </p>

      {isConstruction ? (
        <>
          <label className="flex flex-col gap-1.5 text-[15px] font-medium text-[#151719]">
            <span>
              নাম <span className="text-[#cc0a2f]">*</span>
            </span>
            <input
              name="name"
              type="text"
              required
              placeholder="আপনার পুরো নাম লিখুন"
              autoComplete="name"
              className={inputCls}
            />
          </label>
          <label className="flex flex-col gap-1.5 text-[15px] font-medium text-[#151719]">
            <span>
              ফোন নংঃ <span className="text-[#cc0a2f]">*</span>
            </span>
            <input
              name="phone"
              type="tel"
              required
              placeholder="যেমন: 01XXXXXXXXX"
              inputMode="tel"
              autoComplete="tel"
              className={inputCls}
            />
          </label>
          <fieldset className="flex flex-col gap-2">
            <legend className="text-[15px] font-medium text-[#151719] mb-1">
              কোন সেক্টর? <span className="text-[#cc0a2f]">*</span>
            </legend>
            {["Civil Engineering", "Building & Plastering", "Lifeline & Equipment"].map((sec, i) => (
              <label key={sec} className="flex items-center gap-2.5 text-[15px] text-[#4a4d55] cursor-pointer">
                <input
                  type="radio"
                  name="sector"
                  value={sec}
                  required={i === 0}
                  className="size-4 accent-[#cc0a2f]"
                />
                <span>{sec}</span>
              </label>
            ))}
          </fieldset>
          <label className="flex flex-col gap-1.5 text-[15px] font-medium text-[#151719]">
            <span>
              CV <span className="text-[#737783] font-normal">(ঐচ্ছিক / Optional — সর্বোচ্চ 1 MB)</span>
            </span>
            <input
              type="file"
              accept=".pdf,.doc,.docx,image/*"
              onChange={onCvChange}
              className="w-full rounded-[10px] border border-black/15 bg-white px-3 py-2.5 text-[14px] text-[#151719] file:mr-3 file:rounded-[8px] file:border-0 file:bg-[#f1f2f4] file:px-3 file:py-1.5 file:font-semibold file:cursor-pointer"
            />
            {cvFile && (
              <span className="text-[12.5px] text-[#166534]">✓ সংযুক্ত: {cvFile.name}</span>
            )}
            {cvError && <span className="text-[12.5px] text-[#cc0a2f]">{cvError}</span>}
          </label>
        </>
      ) : (
        fields.map((f) =>
        f.kind === "text" ? (
          <label key={f.key} className="flex flex-col gap-1.5 text-[15px] font-medium text-[#151719]">
            <span>
              {f.label} <span className="text-[#cc0a2f]">*</span>
            </span>
            <input
              name={f.key}
              type={f.type ?? "text"}
              required
              placeholder={f.placeholder}
              inputMode={f.numeric ? "decimal" : f.type === "tel" ? "tel" : undefined}
              pattern={f.numeric ? "[0-9০-৯]+([.][0-9০-৯]+)?" : undefined}
              title={f.numeric ? "শুধু সংখ্যা লিখুন" : undefined}
              autoComplete={f.key === "name" ? "name" : f.type === "tel" ? "tel" : "off"}
              className={inputCls}
            />
          </label>
        ) : (
          <fieldset key={f.key} className="flex flex-col gap-2">
            <legend className="text-[15px] font-medium text-[#151719] mb-1">
              {f.label} <span className="text-[#cc0a2f]">*</span>
            </legend>
            {f.options.map((o, i) => (
              <label key={o} className="flex items-start gap-2.5 text-[15px] text-[#4a4d55] cursor-pointer">
                <input
                  type={f.kind === "multi" ? "checkbox" : "radio"}
                  name={f.key}
                  value={o}
                  required={f.kind === "choice" && i === 0}
                  className="mt-1 size-4 accent-[#cc0a2f]"
                />
                <span>{o}</span>
              </label>
            ))}
          </fieldset>
        ),
      ))}

      {status === "failed" && (
        <p role="alert" className="text-[14.5px] text-[#a60826] font-medium">
          {error || "ফর্ম জমা দেওয়া যায়নি। ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন।"}
        </p>
      )}

      <div className="flex flex-col-reverse sm:flex-row gap-3">
        <button
          type="submit"
          disabled={status === "sending"}
          className="sm:flex-1 h-[50px] rounded-[12px] bg-[#cc0a2f] hover:bg-[#a60826] disabled:opacity-60 text-white font-bold text-[16px] transition-colors cursor-pointer"
        >
          {status === "sending" ? "জমা হচ্ছে…" : "জমা দিন"}
        </button>
        <button
          type="reset"
          className="h-[50px] sm:px-5 rounded-[12px] border border-black/15 text-[#151719] font-semibold hover:border-[#cc0a2f] hover:text-[#cc0a2f] transition-colors cursor-pointer"
        >
          ফর্ম মুছুন
        </button>
      </div>
    </form>
    {status === "done" && <SuccessPopup jobTitle={jobTitle} onClose={() => router.push("/jobs")} />}
    </>
  );
}

function SuccessPopup({ jobTitle, onClose }: { jobTitle: string; onClose: () => void }) {
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="success-title"
      className="fixed inset-0 z-[100] bg-black/55 flex items-center justify-center p-4"
    >
      <div className="bg-white w-full max-w-[420px] rounded-[20px] p-6 sm:p-8 text-center font-['Inter',sans-serif] shadow-2xl">
        <div className="mx-auto size-16 rounded-full bg-[#effaf3] flex items-center justify-center">
          <svg className="size-9 text-[#16a34a]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m5 12.5 4.5 4.5L19 7.5" />
          </svg>
        </div>
        <h2 id="success-title" className="font-bold text-[#151719] text-[22px] mt-4">
          সফলভাবে জমা হয়েছে!
        </h2>
        <p className="text-[#4a4d55] text-[15px] mt-2 leading-[1.5]">
          ধন্যবাদ! <span className="font-semibold">{jobTitle}</span>-এর জন্য আপনার রেজিস্ট্রেশন গ্রহণ করা হয়েছে। আমাদের টিম শীঘ্রই আপনার সাথে যোগাযোগ করবে।
        </p>
        <button
          type="button"
          autoFocus
          onClick={onClose}
          className="mt-6 w-full h-[48px] rounded-[12px] bg-[#cc0a2f] hover:bg-[#a60826] text-white font-bold text-[16px] transition-colors cursor-pointer"
        >
          ঠিক আছে
        </button>
      </div>
    </div>
  );
}
