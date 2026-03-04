import { LINE_URL, PHONE_NUMBER } from "../constants/data";

import VanIllustration from "./VanIllustration";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-16 overflow-hidden bg-gradient-to-b from-slate-50 to-white">
      {/* Background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-0 w-96 h-96 bg-sky-50 rounded-full blur-3xl opacity-60 -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-sky-50 rounded-full blur-3xl opacity-40 translate-y-1/3 -translate-x-1/4" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 w-full ">
        {/* Headline */}
        <div className="text-center mb-6 hero-text-anim mt-15">
         
          <h1
            className="text-4xl md:text-6xl font-extrabold text-teal-600 leading-tight mb-4"
            style={{ letterSpacing: "-0.02em" }}
          >
            ปลอดภัย มั่นใจ 
            <br />
            <span className="text-gray-700"> บริการเป็นกันเอง </span>
          </h1>
          <p className="text-gray-500 text-lg md:text-xl max-w-xl mx-auto leading-relaxed">
            บริการรถตู้เช่าเหมาคัน รับ-ส่งสนามบิน ทัวร์ท่องเที่ยว และองค์กร ทั่วทุกจังหวัดในประเทศไทย
          </p>
        </div>

        {/* Van */}
        <div className="van-anim w-full max-w-3xl mx-auto my-4">
          <VanIllustration />
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center mt-2 hero-text-anim">
          <a
            href={LINE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-line pulse-green text-white font-bold px-8 py-4 rounded-2xl flex items-center justify-center gap-3 text-lg transition-colors float-btn"
          >
         
            แอด LINE สอบถาม
          </a>
          <a
            href={`tel:${PHONE_NUMBER}`}
            className="btn-phone text-white font-bold px-8 py-4 rounded-2xl flex items-center justify-center gap-3 text-lg transition-colors float-btn"
          >
            
            โทรหาเราเลย
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      {/* <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-40">
        <span className="text-xs text-gray-400">เลื่อนลง</span>
        <div className="w-5 h-8 border-2 border-gray-300 rounded-full flex justify-center pt-1.5">
          <div className="w-1 h-2 bg-gray-400 rounded-full animate-bounce" />
        </div>
      </div> */}
    </section>
  );
}