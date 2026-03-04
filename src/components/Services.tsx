import { SERVICES } from "../constants/data";
import FadeIn from "./FadeIn";
import SectionHeader from "./SectionHeader";

export default function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4">
        <FadeIn>
          <SectionHeader eyebrow="บริการของเรา" title="ครบ จบในที่เดียว" />
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SERVICES.map((s, i) => (
            <FadeIn key={i} delay={i * 0.12}>
              <div className="card-hover bg-white border border-gray-100 rounded-2xl p-8 text-center shadow-sm">
                <div className="text-5xl mb-5">{s.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{s.title}</h3>
                <p className="text-gray-500 leading-relaxed">{s.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}