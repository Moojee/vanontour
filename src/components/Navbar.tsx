import { useEffect, useState } from "react";
import { PHONE_NUMBER } from "../constants/data";
import Van from "../assets/Ellipse 1.png";

const NAV_LINKS = [
  ["บริการ", "#services"],
  ["เงื่อนไข", "#conditions"],
  ["วิธีจอง", "#booking"],
  ["ติดต่อ", "#contact"],
] as const;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-md" : "bg-white/80 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-5xl mx-auto px-4 flex items-center justify-between h-16">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <img src={Van} alt="Van Logo" className="w-18 h-18 rounded-lg object-cover" />
          <span className="font-bold text-gray-900 text-lg tracking-tight">พรพะนารถตู้ - ไทยแวนเซอร์วิส</span>
        </div>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-7 text-sm font-medium text-gray-600">
          {NAV_LINKS.map(([label, href]) => (
            <a key={href} href={href} className="nav-link hover:text-teal-600 transition-colors">
              {label}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <a
          href={`tel:${PHONE_NUMBER}`}
          className="hidden md:flex items-center gap-2 bg-teal-500 hover:bg-teal-600 text-white text-sm font-semibold px-4 py-2 rounded-full transition-colors"
        >
          <span>📞</span> {PHONE_NUMBER}
        </a>
      </div>
    </nav>
  );
}