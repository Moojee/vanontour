import BookingSteps from "./components/BookingSteps";
import Conditions from "./components/Conditions";
import Contact from "./components/Contact";
import FloatingButtons from "./components/FloatingButtons";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Services from "./components/Services";

export default function App() {
  return (
    <div
      className="bg-white text-gray-800 min-h-screen"
      style={{ fontFamily: "'Sarabun', 'Noto Sans Thai', sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sarabun:wght@300;400;500;600;700;800&display=swap');
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        .btn-line { background: #06C755; }
        .btn-line:hover { background: #059a42; }
        .btn-phone { background: #0ea5e9; }
        .btn-phone:hover { background: #0284c7; }
        .card-hover { transition: box-shadow 0.25s, transform 0.25s; }
        .card-hover:hover { box-shadow: 0 12px 40px rgba(14,165,233,0.13); transform: translateY(-3px); }
        .nav-link { position: relative; }
        .nav-link::after { content:''; position:absolute; left:0; bottom:-2px; width:0; height:2px; background:#0ea5e9; transition:width 0.25s; }
        .nav-link:hover::after { width:100%; }
        .float-btn { box-shadow: 0 4px 20px rgba(0,0,0,0.18); }
        .condition-card { border-left: 3px solid #0ea5e9; }
        @keyframes vanSlide {
          from { opacity: 0; transform: translateX(-60px); }
          to { opacity: 1; transform: translateX(0); }
        }
        .van-anim { animation: vanSlide 1.1s cubic-bezier(.22,1,.36,1) 0.2s both; }
        @keyframes fadeDown {
          from { opacity: 0; transform: translateY(-18px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .hero-text-anim { animation: fadeDown 0.9s ease 0.1s both; }
        @keyframes pulse-green {
          0%, 100% { box-shadow: 0 0 0 0 rgba(6,199,85,0.5); }
          50% { box-shadow: 0 0 0 10px rgba(6,199,85,0); }
        }
        .pulse-green { animation: pulse-green 2s infinite; }
      `}</style>

      <Navbar />
      <Hero />
      <Services />
      <Conditions />
      <BookingSteps />
      <Contact />
      <Footer />
      <FloatingButtons />
    </div>
  );
}