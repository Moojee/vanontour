interface SectionHeaderProps {
  eyebrow: string;
  title: string;
}

export default function SectionHeader({ eyebrow, title }: SectionHeaderProps) {
  return (
    <div className="text-center mb-14">
      <span className="text-teal-500 font-semibold text-sm uppercase tracking-widest">
        {eyebrow}
      </span>
      <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-2">{title}</h2>
      <div className="w-16 h-1 rounded mx-auto mt-4" style={{ background: "linear-gradient(90deg, #0ea5e9, #38bdf8)" }} />
    </div>
  );
}