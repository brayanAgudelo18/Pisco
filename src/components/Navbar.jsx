import { NAV_SECTIONS } from "../data/categories";

function navLabel(s) {
  if (s === "home") return "Inicio";
  if (s === "menu") return "Menú";
  if (s === "promos") return "Promos";
  if (s === "reviews") return "Reseñas";
  return "Contacto";
}

export function Navbar({
  search,
  setSearch,
  cartCount,
  onCartClick,
  activeSection,
  setActiveSection,
  scrollToMenu,
  mobileMenu,
  setMobileMenu,
}) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur border-b border-gray-200 shadow-sm safe-top">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 min-h-14 sm:min-h-16 py-2 sm:py-0 flex items-center justify-between gap-2 sm:gap-4">
        <div
          className="flex items-center gap-1.5 sm:gap-2 cursor-pointer min-w-0"
          onClick={() => setActiveSection("home")}
          role="presentation"
        >
          <span className="text-2xl sm:text-3xl shrink-0">🔥</span>
          <span className="text-base sm:text-xl font-black tracking-tight text-gray-900 truncate">
            El <span className="text-orange-500">Pisco</span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-1 bg-gray-100 rounded-full px-1 py-1">
          {NAV_SECTIONS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => {
                setActiveSection(s);
                if (s === "menu") scrollToMenu();
              }}
              className={`px-4 py-1.5 rounded-full text-sm font-medium capitalize transition-all ${
                activeSection === s ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-900"
              }`}
            >
              {navLabel(s)}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-2 bg-gray-100 rounded-full px-3 py-2">
            <span className="text-gray-400 text-sm">🔍</span>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar..."
              className="bg-transparent text-sm outline-none w-28 text-gray-700"
              onClick={scrollToMenu}
            />
          </div>
          <button
            type="button"
            onClick={onCartClick}
            className="relative flex items-center gap-1.5 sm:gap-2 bg-orange-500 hover:bg-orange-600 text-white px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all active:scale-95 touch-manipulation shrink-0 min-h-[40px]"
          >
            🛒 <span className="hidden sm:inline">Carrito</span>
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </button>
          <button type="button" className="md:hidden p-2" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Menú">
            <div className="w-5 h-0.5 bg-gray-700 mb-1 rounded" />
            <div className="w-5 h-0.5 bg-gray-700 mb-1 rounded" />
            <div className="w-5 h-0.5 bg-gray-700 rounded" />
          </button>
        </div>
      </div>

      {mobileMenu && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 pb-4 pt-2 flex flex-col gap-1">
          {NAV_SECTIONS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => {
                setActiveSection(s);
                setMobileMenu(false);
                if (s === "menu") scrollToMenu();
              }}
              className="text-left px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 capitalize"
            >
              {navLabel(s)}
            </button>
          ))}
          <div className="flex items-center gap-2 bg-gray-100 rounded-full px-3 py-2 mt-2">
            <span className="text-gray-400 text-sm">🔍</span>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar..."
              className="bg-transparent text-sm outline-none flex-1 text-gray-700"
            />
          </div>
        </div>
      )}
    </nav>
  );
}
