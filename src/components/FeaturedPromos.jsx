import { PROMO } from "../data/promos";

export function FeaturedPromos({ scrollToMenu }) {
  return (
    <section className="max-w-7xl mx-auto px-3 sm:px-4 pb-10 sm:pb-14">
      <h2 className="text-xl sm:text-2xl font-black text-gray-900 mb-4 sm:mb-6">🔥 Promociones del día</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
        {PROMO.map((p, i) => (
          <div
            key={i}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && scrollToMenu()}
            className={`bg-gradient-to-br ${p.color} rounded-2xl p-5 sm:p-6 text-white cursor-pointer active:scale-[0.98] sm:hover:scale-105 transition-transform shadow-lg touch-manipulation`}
            onClick={scrollToMenu}
          >
            <div className="text-5xl mb-4">{p.icon}</div>
            <div className="text-xl font-black">{p.label}</div>
            <div className="text-white/70 text-sm mt-1">{p.sub}</div>
            <div className="mt-4 inline-block bg-white/20 rounded-full px-4 py-1.5 text-sm font-semibold">Ver más →</div>
          </div>
        ))}
      </div>
    </section>
  );
}
