import { HERO_SLIDES } from "../data/hero";

const FLOAT_ICONS = ["🍔", "🍟", "🌶️", "⭐", "🔥"];

export function HeroSection({ heroIdx, setHeroIdx, scrollToMenu, onTrackClick }) {
  const slide = HERO_SLIDES[heroIdx];

  return (
    <section
      className={`relative bg-gradient-to-br ${slide.bg} text-white overflow-hidden min-h-[380px] sm:min-h-[480px] md:min-h-[520px] flex items-center transition-all duration-1000`}
    >
      <div className="absolute inset-0 opacity-10">
        {[...Array(20)].map((_, i) => {
          const left = ((i * 47) % 92) + 4;
          const top = ((i * 31) % 88) + 4;
          return (
            <div
              key={i}
              className="absolute text-4xl sm:text-6xl animate-pulse"
              style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${i * 0.3}s`, opacity: 0.3 }}
            >
              {FLOAT_ICONS[i % 5]}
            </div>
          );
        })}
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-3 sm:px-4 w-full py-10 sm:py-16">
        <div className="grid md:grid-cols-2 gap-6 md:gap-10 items-center">
          <div className="text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur rounded-full px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium mb-4 sm:mb-6 max-w-full flex-wrap justify-center md:justify-start">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse shrink-0" />{" "}
              <span>Abierto ahora · Entrega 20-35 min</span>
            </div>
            <h1 className="text-3xl sm:text-5xl md:text-7xl font-black leading-tight mb-3 sm:mb-4">{slide.title}</h1>
            <p className="text-base sm:text-xl text-white/80 mb-6 sm:mb-8 max-w-md mx-auto md:mx-0">{slide.sub}</p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 justify-center md:justify-start">
              <button
                type="button"
                onClick={scrollToMenu}
                className="bg-white text-gray-900 font-bold px-6 sm:px-8 py-3 sm:py-4 rounded-full hover:bg-orange-50 transition-all active:scale-95 shadow-lg text-base sm:text-lg w-full sm:w-auto touch-manipulation min-h-[48px]"
              >
                {slide.cta} →
              </button>
              <button
                type="button"
                onClick={onTrackClick}
                className="bg-white/20 backdrop-blur border border-white/30 text-white font-semibold px-5 sm:px-6 py-3 sm:py-4 rounded-full hover:bg-white/30 transition-all w-full sm:w-auto touch-manipulation min-h-[48px]"
              >
                📍 Rastrear pedido
              </button>
            </div>
            <div className="flex flex-wrap justify-center md:justify-start gap-4 sm:gap-6 mt-8 sm:mt-10">
              {[
                ["⭐", "4.9/5", "Rating"],
                ["🚀", "< 30 min", "Entrega"],
                ["🍔", "50+", "Productos"],
              ].map(([ic, val, lab]) => (
                <div key={lab} className="min-w-[5.5rem]">
                  <div className="text-lg sm:text-2xl font-black">
                    {ic} {val}
                  </div>
                  <div className="text-white/60 text-[10px] sm:text-xs mt-0.5">{lab}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex justify-center md:justify-end order-first md:order-none pt-2 md:pt-0">
            <div
              className="text-7xl sm:text-8xl md:text-[180px] drop-shadow-2xl animate-bounce leading-none"
              style={{ animationDuration: "3s" }}
            >
              {slide.img}
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {HERO_SLIDES.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setHeroIdx(i)}
            className={`h-2 rounded-full transition-all touch-manipulation ${i === heroIdx ? "bg-white w-6" : "bg-white/40 w-2"}`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
