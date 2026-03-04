export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 text-center py-8 px-4">
      <div className="text-gray-200 font-bold text-lg mb-1">🚐 พรพะนารถตู้ - ไทยแวนเซอร์วิส</div>
      <p className="text-sm">บริการรถตู้เหมาคัน ทั่วประเทศไทย</p>
      <p className="text-xs mt-3 opacity-50">
        © {new Date().getFullYear()} ThaiVanService. All rights reserved.
      </p>
    </footer>
  );
}