const STEPS_CONTENT = [
  ["🍔", "Elige tu menú", "Explora más de 50 opciones y personaliza tu pedido"],
  ["📱", "Haz tu pedido", "Rápido y seguro desde la web o app"],
  ["💳", "Paga fácil", "Tarjeta, efectivo o pago digital"],
  ["🛵", "Recibe rápido", "Entrega en menos de 30 min"],
];

export function HowItWorks() {
  return (
    <section className="bg-gradient-to-br from-gray-900 to-gray-800 py-16 text-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-black mb-2">¿Cómo funciona?</h2>
          <p className="text-gray-400">Tu pedido en 4 simples pasos</p>
        </div>
        <div className="grid md:grid-cols-4 gap-6">
          {STEPS_CONTENT.map(([ic, tit, des], i) => (
            <div key={tit} className="text-center group">
              <div className="w-16 h-16 bg-orange-500 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4 group-hover:scale-110 transition-all">
                {ic}
              </div>
              <div className="text-xs font-bold text-orange-400 mb-1">PASO {i + 1}</div>
              <div className="font-bold text-white mb-2">{tit}</div>
              <div className="text-sm text-gray-400 leading-relaxed">{des}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
