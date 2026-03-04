import { LINE_URL, PHONE_NUMBER } from "../constants/data";

export default function FloatingButtons() {
  return (
    <div className="fixed bottom-5 left-0 right-0 z-50 flex justify-center gap-3 md:hidden px-4">
      <a
        href={LINE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-line flex-1 max-w-xs text-white font-bold py-3.5 rounded-2xl flex items-center justify-center gap-2 float-btn pulse-green text-base"
      >
        LINE
      </a>
      <a
        href={`tel:${PHONE_NUMBER}`}
        className="btn-phone flex-1 max-w-xs text-white font-bold py-3.5 rounded-2xl flex items-center justify-center gap-2 float-btn text-base"
      >
        โทร
      </a>
    </div>
  );
}
