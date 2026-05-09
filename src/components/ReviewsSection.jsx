import { REVIEWS } from "../data/reviews";

export function ReviewsSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-black text-gray-900">Lo que dicen nuestros clientes</h2>
          <p className="text-gray-500 mt-1">+2,400 reseñas verificadas</p>
        </div>
        <div className="hidden md:flex items-center gap-2 bg-orange-50 border border-orange-200 rounded-2xl px-5 py-3">
          <span className="text-3xl font-black text-orange-500">4.9</span>
          <div>
            <div className="text-yellow-400 text-lg">★★★★★</div>
            <div className="text-xs text-gray-500">Promedio general</div>
          </div>
        </div>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {REVIEWS.map((r, i) => (
          <div key={i} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                {r.avatar}
              </div>
              <div>
                <div className="font-bold text-gray-900 text-sm">{r.name}</div>
                <div className="text-xs text-gray-400">{r.date}</div>
              </div>
              <div className="ml-auto text-yellow-400 text-sm">{"★".repeat(r.rating)}</div>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">&quot;{r.text}&quot;</p>
          </div>
        ))}
      </div>
    </section>
  );
}
