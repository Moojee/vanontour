import { CONDITIONS } from "../constants/data";
import FadeIn from "./FadeIn";
import SectionHeader from "./SectionHeader";

export default function Conditions() {
  return (
    <section id="conditions" className="py-20 bg-slate-50">
      <div className="max-w-5xl mx-auto px-4">
        <FadeIn>
          <SectionHeader eyebrow="ข้อตกลง" title="เงื่อนไขการให้บริการ" />
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CONDITIONS.map((c, i) => (
            <FadeIn key={i} delay={i * 0.07}>
              <div className="condition-card bg-white rounded-xl px-6 py-5 flex items-start gap-4 shadow-sm">
                <span className="text-2xl mt-0.5 flex-shrink-0">{c.icon}</span>
                <p className="text-gray-700 leading-relaxed text-sm">{c.text}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}