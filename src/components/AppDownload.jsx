export function AppDownload() {
  return (
    <section className="bg-gradient-to-br from-orange-500 to-red-600 text-white py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <div className="inline-block bg-white/20 rounded-full px-4 py-2 text-sm font-medium mb-4">📱 App disponible</div>
            <h2 className="text-4xl font-black mb-4">Descarga nuestra app y recibe descuentos exclusivos</h2>
            <p className="text-white/80 mb-8 text-lg">
              Pedidos más rápidos, seguimiento en tiempo real, y ofertas solo para usuarios de la app.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                className="bg-gray-900 text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-3 hover:bg-gray-800 transition-all"
              >
                <span className="text-2xl">🍎</span>
                <div className="text-left">
                  <div className="text-xs text-gray-400">Disponible en</div>
                  <div className="font-bold">App Store</div>
                </div>
              </button>
              <button
                type="button"
                className="bg-gray-900 text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-3 hover:bg-gray-800 transition-all"
              >
                <span className="text-2xl">🤖</span>
                <div className="text-left">
                  <div className="text-xs text-gray-400">Disponible en</div>
                  <div className="font-bold">Google Play</div>
                </div>
              </button>
            </div>
          </div>
          <div className="flex justify-center">
            <div className="bg-white/10 backdrop-blur rounded-3xl p-8 text-center">
              <div className="text-8xl mb-4">📱</div>
              <div className="text-xl font-bold">El Pisco App</div>
              <div className="text-white/70 text-sm mt-1">Versión 3.2.1 · ⭐ 4.9 (12K reseñas)</div>
              <div className="mt-4 flex gap-2 justify-center flex-wrap">
                <span className="bg-white/20 rounded-full px-3 py-1 text-xs">Seguimiento live</span>
                <span className="bg-white/20 rounded-full px-3 py-1 text-xs">Favoritos</span>
                <span className="bg-white/20 rounded-full px-3 py-1 text-xs">Historial</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
