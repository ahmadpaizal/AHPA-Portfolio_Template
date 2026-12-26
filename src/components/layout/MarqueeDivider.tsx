const items = [
  "Web Development",
  "Software Development",
  "IT Project Management",
  "Business Development",
  "Technology Meets Business",
  "Building Digital Possibilities",
];

export function MarqueeDivider() {
  const repeated = [...items, ...items];

  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-t border-white/10 bg-[#0B0B0B] py-4 select-none"
    >
      <div className="flex w-max animate-marquee items-center gap-8 text-xs font-medium tracking-[0.18em] text-[#78746E]">
        {repeated.map((label, i) => (
          <span key={`${label}-${i}`} className="inline-flex items-center gap-8 whitespace-nowrap">
            <span>{label}</span>
            <span className="h-1 w-1 rounded-full bg-[#D58B45]/60" />
          </span>
        ))}
      </div>
    </div>
  );
}
