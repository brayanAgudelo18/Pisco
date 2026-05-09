import { STEPS } from "../data/categories";

export function TrackModal({
  open,
  onClose,
  orderPlaced,
  orderStep,
  orderNumber,
  onTrackSubmit,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div
        className="absolute inset-0 bg-black/50"
        onClick={() => {
          if (!orderPlaced) onClose();
        }}
        role="presentation"
      />
      <div className="relative bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden">
        <div className="bg-gradient-to-br from-orange-500 to-red-600 p-6 text-white text-center">
          {orderPlaced ? (
            <>
              <div className="text-6xl mb-3 animate-bounce">{STEPS[orderStep]?.icon}</div>
              <div className="text-xl font-black">{STEPS[orderStep]?.label}</div>
              <div className="text-white/80 text-sm mt-1">Pedido #{orderNumber}</div>
            </>
          ) : (
            <>
              <div className="text-6xl mb-3">📍</div>
              <div className="text-xl font-black">Rastrear pedido</div>
            </>
          )}
        </div>
        <div className="p-6">
          {orderPlaced ? (
            <>
              <div className="flex flex-col gap-3 mb-6">
                {STEPS.map((s, i) => (
                  <div key={s.label} className={`flex items-center gap-3 transition-all ${i <= orderStep ? "opacity-100" : "opacity-30"}`}>
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-sm flex-shrink-0 ${
                        i <= orderStep ? "bg-orange-500 text-white" : "bg-gray-200"
                      }`}
                    >
                      {i < orderStep ? "✓" : s.icon}
                    </div>
                    <div>
                      <div className={`text-sm font-bold ${i === orderStep ? "text-orange-500" : "text-gray-700"}`}>{s.label}</div>
                      {i === orderStep && <div className="text-xs text-gray-400 animate-pulse">En proceso...</div>}
                    </div>
                  </div>
                ))}
              </div>
              {orderStep === 4 && (
                <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-center mb-4">
                  <div className="text-2xl mb-1">🎉</div>
                  <div className="font-bold text-green-700">¡Tu pedido ha llegado!</div>
                  <div className="text-sm text-green-600">¡Buen provecho! No olvides dejarnos una reseña.</div>
                </div>
              )}
              <button
                type="button"
                onClick={onClose}
                className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-3 rounded-xl transition-all"
              >
                Cerrar
              </button>
            </>
          ) : (
            <div className="text-center py-6">
              <div className="text-gray-400 mb-4">Ingresa tu número de pedido para rastrearlo</div>
              <input
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-orange-400 mb-3 text-center font-bold"
                placeholder="#1234"
              />
              <button type="button" onClick={onTrackSubmit} className="w-full bg-orange-500 text-white font-bold py-3 rounded-xl mb-3">
                Rastrear
              </button>
              <button type="button" onClick={onClose} className="w-full bg-gray-100 text-gray-700 font-bold py-3 rounded-xl">
                Cancelar
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
