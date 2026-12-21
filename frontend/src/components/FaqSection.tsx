// Visible question-and-answer block for answer engines. Native <details>, so the text is in the static HTML.
export default function FaqSection({ title, items }: { title: string; items: { q: string; a: string }[] }) {
  return (
    <section className="w-full py-14 sm:py-20 px-4 sm:px-6 lg:px-12 bg-[#f8f9fa]">
      <div className="max-w-[900px] mx-auto">
        <h2 className="font-bold text-[#171b1c] text-[28px] sm:text-[36px] leading-tight text-center">{title}</h2>
        <div className="flex flex-col gap-3 mt-8">
          {items.map((f) => (
            <details key={f.q} className="group bg-white border border-black/10 rounded-2xl px-5 py-4">
              <summary className="cursor-pointer list-none flex justify-between gap-4 font-semibold text-[#171b1c] text-[16.5px]">
                <h3>{f.q}</h3>
                <span className="text-[#c1262e] group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="text-[#555] text-[15.5px] leading-relaxed mt-3">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
