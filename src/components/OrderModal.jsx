import { fmt } from "../utils/format";

const SHIPPING_FREE_MIN = 40000;
const SHIPPING_COST = 5000;

export function OrderModal({ open, onClose, form, setForm, cart, total, onPlaceOrder }) {
  if (!open) return null;

  const shipping = total > SHIPPING_FREE_MIN ? 0 : SHIPPING_COST;
  const grandTotal = total + shipping;

  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center px-0 md:px-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} role="presentation" />
      <div className="relative bg-white w-full md:max-w-lg rounded-t-3xl md:rounded-3xl shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between p-5 border-b">
          <h2 className="text-xl font-black">📋 Finalizar pedido</h2>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-500"
            aria-label="Cerrar"
          >
            ✕
          </button>
        </div>
        <div className="p-5 overflow-y-auto max-h-[70vh]">
          <div className="flex gap-2 mb-6 bg-gray-100 rounded-xl p-1">
            {[
              ["delivery", "🛵 Delivery"],
              ["pickup", "🏪 Recoger"],
            ].map(([v, l]) => (
              <button
                key={v}
                type="button"
                onClick={() => setForm((f) => ({ ...f, method: v }))}
                className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all ${
                  form.method === v ? "bg-white shadow text-gray-900" : "text-gray-500"
                }`}
              >
                {l}
              </button>
            ))}
          </div>
          <div className="flex flex-col gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Nombre completo *</label>
              <input
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                placeholder="Tu nombre"
              />
            </div>
            {form.method === "delivery" && (
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">Dirección de entrega *</label>
                <input
                  value={form.address}
                  onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  placeholder="Calle, número, apto..."
                />
              </div>
            )}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Teléfono *</label>
              <input
                value={form.phone}
                onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                placeholder="+57 310 555 0100"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">Método de pago</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  ["card", "💳 Tarjeta"],
                  ["cash", "💵 Efectivo"],
                  ["digital", "📱 Digital"],
                ].map(([v, l]) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, payment: v }))}
                    className={`py-3 rounded-xl text-xs font-bold border-2 transition-all ${
                      form.payment === v
                        ? "border-orange-400 bg-orange-50 text-orange-700"
                        : "border-gray-200 text-gray-600 hover:border-gray-300"
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 mt-2">
              <div className="font-bold text-gray-800 mb-2 text-sm">Resumen</div>
              {cart.map((i) => (
                <div key={i.id} className="flex justify-between text-sm text-gray-600 mb-1">
                  <span>
                    {i.name} x{i.qty}
                  </span>
                  <span>{fmt(i.price * i.qty)}</span>
                </div>
              ))}
              <div className="border-t border-gray-200 mt-2 pt-2 flex justify-between font-black">
                <span>Total</span>
                <span className="text-orange-500">{fmt(grandTotal)}</span>
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onPlaceOrder}
            className="w-full mt-5 bg-orange-500 hover:bg-orange-600 text-white font-black py-4 rounded-xl transition-all active:scale-95 text-lg"
          >
            🚀 Confirmar pedido
          </button>
        </div>
      </div>
    </div>
  );
}
