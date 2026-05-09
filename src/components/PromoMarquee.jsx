import { PROMO } from "../data/promos";

export function PromoMarquee() {
  const items = [...PROMO, ...PROMO, ...PROMO];
  return (
    <section className="bg-gray-900 py-3 overflow-hidden">
      <div className="flex gap-8 animate-marquee whitespace-nowrap">
        {items.map((p, i) => (
          <span key={i} className="inline-flex items-center gap-2 text-white text-sm font-medium px-4">
            <span className="text-lg">{p.icon}</span> <strong>{p.label}</strong> — {p.sub}{" "}
            <span className="text-gray-500 mx-2">•</span>
          </span>
        ))}
      </div>
    </section>
  );
}
