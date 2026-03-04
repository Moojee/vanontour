import { LINE_ID, LINE_URL, PHONE_NUMBER } from "../constants/data";
import FadeIn from "./FadeIn";

import SectionHeader from "./SectionHeader";

const INFO_ITEMS = [
  { icon: "📍", label: "ให้บริการทั่วประเทศไทย" },
  { icon: "⏰", label: "ทุกวัน" },
  { icon: "🚐", label: "รถตู้มาตรฐาน 9 ที่นั่ง" },
] as const;

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-slate-50">
      <div className="max-w-3xl mx-auto px-4">
        <FadeIn>
          <SectionHeader eyebrow="สอบถามได้เลย" title="ช่องทางติดต่อ" />
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* LINE Card */}
          <FadeIn delay={0.1}>
            <div className="card-hover bg-white rounded-2xl p-8 shadow-sm border border-gray-100 flex flex-col items-center text-center">
             
              <h3 className="font-bold text-xl text-gray-900 mb-1">LINE Official</h3>
              <p className="text-gray-400 text-sm mb-1">
                ID: <span className="font-semibold text-gray-700">{LINE_ID}</span>
              </p>
              <p className="text-gray-400 text-xs mb-6">ตอบกลับไว</p>
              <a
                href={LINE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-line w-full text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-colors text-base"
              >
                💬 แอด LINE เลย
              </a>
            </div>
          </FadeIn>

          {/* Phone Card */}
          <FadeIn delay={0.18}>
            <div className="card-hover bg-white rounded-2xl p-8 shadow-sm border border-gray-100 flex flex-col items-center text-center">
            
              <h3 className="font-bold text-xl text-gray-900 mb-1">โทรศัพท์</h3>
              <p className="text-gray-700 text-lg font-semibold mb-1">{PHONE_NUMBER}</p>
              <p className="text-gray-400 text-xs mb-6">เปิดให้บริการทุกวัน</p>
              <a
                href={`tel:${PHONE_NUMBER}`}
                className="btn-phone w-full text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-colors text-base"
              >
                📞 โทรหาเราเลย
              </a>
            </div>
          </FadeIn>
        </div>

        {/* Info Strip */}
        <FadeIn delay={0.25}>
          <div className="mt-6 bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex flex-wrap items-center justify-center gap-6 text-sm text-gray-500">
            {INFO_ITEMS.map((item, i) => (
              <span key={i} className="flex items-center gap-1.5">
                <span>{item.icon}</span> {item.label}
              </span>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}