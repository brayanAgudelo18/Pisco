const CONTACT_ITEMS = [
  ["📞", "Teléfono", "(+57) 310 555 0100", "Lun-Dom 10am - 11pm"],
  ["📧", "Email", "hola@elpisco.co", "Respondemos en < 1 hora"],
  ["📍", "Dirección", "Calle 15 #34-22, El Centro", "Envío a toda la ciudad"],
  ["🕐", "Horario", "10:00 am - 11:00 pm", "Todos los días del año"],
];

export function ContactSection({ onNotify }) {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <div className="grid md:grid-cols-2 gap-10">
        <div>
          <h2 className="text-3xl font-black text-gray-900 mb-2">Contáctanos</h2>
          <p className="text-gray-500 mb-8">Estamos aquí para ayudarte con tu pedido o cualquier consulta.</p>
          <div className="flex flex-col gap-4">
            {CONTACT_ITEMS.map(([ic, tit, val, sub]) => (
              <div key={tit} className="flex items-start gap-4 bg-white rounded-2xl p-4 border border-gray-100">
                <div className="w-11 h-11 bg-orange-100 rounded-xl flex items-center justify-center text-xl flex-shrink-0">{ic}</div>
                <div>
                  <div className="text-xs text-gray-400 font-medium uppercase tracking-wide">{tit}</div>
                  <div className="font-bold text-gray-900">{val}</div>
                  <div className="text-sm text-gray-500">{sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
          <h3 className="font-black text-xl text-gray-900 mb-6">Envíanos un mensaje</h3>
          <div className="flex flex-col gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Nombre</label>
              <input
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all"
                placeholder="Tu nombre"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Email</label>
              <input
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all"
                placeholder="tu@email.com"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Asunto</label>
              <select className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-orange-400 bg-white text-gray-700">
                <option>Consulta sobre pedido</option>
                <option>Problema con entrega</option>
                <option>Sugerencia</option>
                <option>Trabajo con nosotros</option>
                <option>Otro</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Mensaje</label>
              <textarea
                rows={4}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all resize-none"
                placeholder="Cuéntanos en qué podemos ayudarte..."
              />
            </div>
            <button
              type="button"
              onClick={() => onNotify("¡Mensaje enviado con éxito! Te contactamos pronto 🎉")}
              className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-xl transition-all active:scale-95"
            >
              Enviar mensaje →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
