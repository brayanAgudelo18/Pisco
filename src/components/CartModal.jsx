import { fmt } from "../utils/format";

const SHIPPING_FREE_MIN = 40000;
const SHIPPING_COST = 5000;

export function CartModal({ open, onClose, cart, updateQty, removeFromCart, scrollToMenu, onCheckout, total }) {
  if (!open) return null;

  const shipping = total > SHIPPING_FREE_MIN ? 0 : SHIPPING_COST;
  const grandTotal = total + shipping;

  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-end md:justify-end">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} role="presentation" />
      <div className="relative bg-white w-full md:w-[420px] h-[90vh] md:h-full md:max-h-screen flex flex-col shadow-2xl rounded-t-3xl md:rounded-none overflow-hidden">
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <h2 className="text-xl font-black text-gray-900">
            🛒 Tu pedido{" "}
            <span className="text-orange-500 bg-orange-50 px-2 py-0.5 rounded-full text-sm ml-1">
              {cart.reduce((s, i) => s + i.qty, 0)}
            </span>
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 hover:bg-gray-200"
            aria-label="Cerrar"
          >
            ✕
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-5">
          {cart.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">🛒</div>
              <div className="font-bold text-gray-700 mb-2">Tu carrito está vacío</div>
              <div className="text-sm text-gray-400 mb-6">Agrega productos del menú para empezar</div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  scrollToMenu();
                }}
                className="bg-orange-500 text-white px-6 py-2.5 rounded-xl font-semibold text-sm"
              >
                Ver menú
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {cart.map((item) => (
                <div key={item.id} className="flex items-center gap-3 bg-gray-50 rounded-xl p-3">
                  <span className="text-4xl">{item.img}</span>
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-gray-900 text-sm truncate">{item.name}</div>
                    <div className="text-sm text-orange-500 font-bold">{fmt(item.price)}</div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => updateQty(item.id, -1)}
                      className="w-7 h-7 bg-white border border-gray-200 rounded-lg text-sm font-bold hover:border-orange-400"
                    >
                      −
                    </button>
                    <span className="w-6 text-center text-sm font-bold">{item.qty}</span>
                    <button
                      type="button"
                      onClick={() => updateQty(item.id, 1)}
                      className="w-7 h-7 bg-white border border-gray-200 rounded-lg text-sm font-bold hover:border-orange-400"
                    >
                      +
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    className="w-7 h-7 bg-red-50 text-red-400 rounded-lg text-sm hover:bg-red-100 flex items-center justify-center"
                    aria-label="Eliminar"
                  >
                    🗑
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
        {cart.length > 0 && (
          <div className="p-5 border-t border-gray-100">
            <div className="flex justify-between mb-2 text-sm text-gray-500">
              <span>Subtotal</span>
              <span>{fmt(total)}</span>
            </div>
            <div className="flex justify-between mb-2 text-sm text-gray-500">
              <span>Envío</span>
              <span className={shipping === 0 ? "text-green-600 font-medium" : ""}>
                {shipping === 0 ? "Gratis 🎉" : fmt(SHIPPING_COST)}
              </span>
            </div>
            <div className="flex justify-between font-black text-lg mb-4">
              <span>Total</span>
              <span>{fmt(grandTotal)}</span>
            </div>
            {total < SHIPPING_FREE_MIN && (
              <div className="bg-orange-50 text-orange-700 text-xs p-3 rounded-xl mb-4 text-center">
                Agrega {fmt(SHIPPING_FREE_MIN - total)} más y tu envío es <strong>gratis</strong>
              </div>
            )}
            <button
              type="button"
              onClick={() => {
                onClose();
                onCheckout();
              }}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white font-black py-4 rounded-xl transition-all active:scale-95 text-lg"
            >
              Continuar con el pedido →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
