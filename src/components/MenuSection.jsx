import { useState, useEffect } from "react";
import { CATS } from "../data/categories";
import { fmt } from "../utils/format";
import { tagColor } from "../utils/tagColor";

export function MenuSection({
  menuRef,
  category,
  setCategory,
  search,
  setSearch,
  displayed,
  filtered,
  favs,
  toggleFav,
  addToCart,
}) {
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    setExpandedId(null);
  }, [category, search]);

  const toggleCard = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section ref={menuRef} className="max-w-7xl mx-auto px-3 sm:px-4 pb-12 sm:pb-16">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 sm:mb-8">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900">Nuestro Menú</h2>
          <p className="text-gray-500 mt-1 text-sm sm:text-base">Ingredientes frescos, sabores que recuerdas</p>
        </div>
        <div className="flex items-center gap-2 bg-gray-100 rounded-full px-4 py-2 md:hidden">
          <span className="text-gray-400 shrink-0">🔍</span>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar..."
            className="bg-transparent text-sm outline-none flex-1 min-w-0"
          />
        </div>
      </div>

      {!search && (
        <div className="flex gap-2 mb-6 sm:mb-8 overflow-x-auto pb-2 -mx-1 px-1 snap-x snap-mandatory">
          {CATS.map((c) => (
            <button
              key={c.key}
              type="button"
              onClick={() => setCategory(c.key)}
              className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-full font-semibold text-xs sm:text-sm whitespace-nowrap transition-all snap-start shrink-0 touch-manipulation ${
                category === c.key
                  ? "bg-orange-500 text-white shadow-lg"
                  : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
              }`}
            >
              {c.icon} {c.label}
            </button>
          ))}
        </div>
      )}

      {search && (
        <div className="mb-4 text-sm text-gray-500">
          Resultados para &quot;<strong>{search}</strong>&quot;: {filtered.length} productos
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {displayed.map((item) => {
          const isOpen = expandedId === item.id;
          return (
            <article
              key={item.id}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col"
            >
              <div className="bg-gradient-to-br from-orange-50 to-amber-50 h-32 sm:h-40 flex items-center justify-center relative shrink-0">
                <span
                  className={`transition-transform duration-300 select-none ${isOpen ? "text-7xl sm:text-8xl scale-105" : "text-5xl sm:text-8xl"}`}
                >
                  {item.img}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFav(item.id);
                  }}
                  className={`absolute top-2 right-2 sm:top-3 sm:right-3 w-9 h-9 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-all touch-manipulation ${
                    favs.includes(item.id) ? "bg-red-500 text-white" : "bg-white text-gray-400 hover:text-red-400 shadow-sm"
                  }`}
                  aria-label={favs.includes(item.id) ? "Quitar de favoritos" : "Añadir a favoritos"}
                >
                  ♥
                </button>
                <span className={`absolute top-2 left-2 sm:top-3 sm:left-3 text-[10px] sm:text-xs font-bold px-2 py-1 rounded-full ${tagColor(item.tag)}`}>
                  {item.tag}
                </span>
              </div>

              <div className="p-3 sm:p-4 flex flex-col flex-1 min-h-0">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleCard(item.id)}
                  className="flex w-full items-start justify-between gap-2 text-left touch-manipulation rounded-xl -m-1 p-1 hover:bg-gray-50/80 transition-colors"
                >
                  <div className="min-w-0 flex-1">
                    <h3 className="font-black text-gray-900 text-base sm:text-lg leading-tight">{item.name}</h3>
                    <p className="text-lg sm:text-xl font-black text-gray-900 mt-0.5">{fmt(item.price)}</p>
                  </div>
                  <span
                    className={`mt-1 shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 text-gray-600 text-sm transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden
                  >
                    ▼
                  </span>
                </button>

                <div
                  className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
                    isOpen ? "grid-rows-[1fr] mt-3" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <p className="text-sm text-gray-500 leading-relaxed mb-3">{item.desc}</p>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-400 mb-4">
                      <span>⏱ {item.time}</span>
                      <span>{item.calories} kcal</span>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart(item);
                      }}
                      className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white font-bold px-4 py-3 rounded-xl transition-all active:scale-[0.98] text-sm flex items-center justify-center gap-1.5 touch-manipulation min-h-[44px]"
                    >
                      + Agregar al carrito
                    </button>
                  </div>
                </div>

                {!isOpen && (
                  <p className="text-xs text-gray-400 mt-2 line-clamp-2 sm:line-clamp-none sm:hidden">{item.desc}</p>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
