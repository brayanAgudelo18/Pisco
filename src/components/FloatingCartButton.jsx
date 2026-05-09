import { fmt } from "../utils/format";

export function FloatingCartButton({ cartCount, total, onClick, visible }) {
  if (!visible) return null;
  return (
    <button
      type="button"
      onClick={onClick}
      className="fixed z-40 bg-orange-500 hover:bg-orange-600 text-white font-bold transition-all active:scale-[0.98] shadow-2xl touch-manipulation left-3 right-3 bottom-[max(12px,env(safe-area-inset-bottom,0px))] sm:left-auto sm:right-6 sm:bottom-6 rounded-2xl px-4 py-3.5 sm:px-6 sm:py-4 flex items-center justify-center gap-2 sm:gap-3 text-sm sm:text-base max-w-lg sm:max-w-none mx-auto sm:mx-0 min-h-[48px]"
    >
      <span className="truncate">
        🛒 {cartCount} ítem{cartCount > 1 ? "s" : ""} · {fmt(total)}
      </span>
    </button>
  );
}
