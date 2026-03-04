import { LINE_URL, PHONE_NUMBER, STEPS } from "../constants/data";
import FadeIn from "./FadeIn";
import SectionHeader from "./SectionHeader";

export default function BookingSteps() {
  return (
    <section id="booking" className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4">
        <FadeIn>
          <SectionHeader eyebrow="จองผ่านไลน์หรือโทรได้เลย!" title="วิธีการจอง" />
        </FadeIn>

        {/* Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STEPS.map((step, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="relative text-center">
                {i < STEPS.length - 1 && (
                  <div
                    className="hidden lg:block absolute top-8 h-0.5 bg-sky-100 z-0"
                    style={{ left: "50%", width: "100%" }}
                  />
                )}
                <div className="relative z-10 inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-sky-50 text-teal-600 font-extrabold text-xl mb-4 shadow-sm">
                  {step.num}
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">{step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* CTA Banner */}
        <FadeIn delay={0.3}>
          <div className="mt-14 bg-gradient-to-r bg-teal-700 text-teal-400 rounded-3xl p-8 md:p-10 text-center text-white">
            <h3 className="text-2xl md:text-3xl font-extrabold mb-2">พร้อมจองแล้วใช่ไหม? 🎉</h3>
            <p className="opacity-90 mb-7 text-lg">
              ติดต่อเราได้เลย ทีมงานพร้อมให้บริการทุกวัน
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={LINE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-teal-600 font-bold px-8 py-3.5 rounded-2xl flex items-center justify-center gap-2 hover:bg-teal-50 transition-colors"
              >
                💬 แชท LINE
              </a>
              <a
                href={`tel:${PHONE_NUMBER}`}
                className="bg-teal-500 text-white font-bold px-8 py-3.5 rounded-2xl flex items-center justify-center gap-2 hover:bg-teal-800 transition-colors"
              >
                📞 โทรเลย
              </a>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}