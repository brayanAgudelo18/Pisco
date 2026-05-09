export function Notification({ message }) {
  if (!message) return null;
  return (
    <div className="fixed top-20 right-4 z-[999] bg-gray-900 text-white px-5 py-3 rounded-xl shadow-2xl text-sm font-medium animate-bounce">
      {message}
    </div>
  );
}
