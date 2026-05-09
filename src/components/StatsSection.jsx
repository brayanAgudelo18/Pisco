export function StatsSection() {
  const stats = [
    ["30K+", "Pedidos al mes", "🛵"],
    ["4.9★", "Rating promedio", "⭐"],
    ["< 30", "Minutos de entrega", "⚡"],
    ["50+", "Productos únicos", "🍽️"],
  ];
  return (
    <section className="max-w-7xl mx-auto px-4 py-14">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map(([val, lab, ic]) => (
          <div
            key={lab}
            className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100 hover:shadow-md transition-all"
          >
            <div className="text-3xl mb-2">{ic}</div>
            <div className="text-3xl font-black text-gray-900">{val}</div>
            <div className="text-sm text-gray-500 mt-1">{lab}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
