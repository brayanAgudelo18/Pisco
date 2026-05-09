const TAG_MAP = {
  "Más vendido": "bg-amber-100 text-amber-800",
  Picante: "bg-red-100 text-red-800",
  Popular: "bg-orange-100 text-orange-800",
  Premium: "bg-violet-100 text-violet-800",
  Nuevo: "bg-blue-100 text-blue-800",
  Vegano: "bg-green-100 text-green-800",
  Clásico: "bg-gray-100 text-gray-700",
  Favorito: "bg-pink-100 text-pink-800",
  Familiar: "bg-indigo-100 text-indigo-800",
  Comfort: "bg-yellow-100 text-yellow-800",
  Imperdible: "bg-red-100 text-red-800",
  Refrescante: "bg-cyan-100 text-cyan-800",
  Saludable: "bg-green-100 text-green-800",
  Artesanal: "bg-amber-100 text-amber-800",
  Bestseller: "bg-red-100 text-red-800",
  "Ahorro 20%": "bg-emerald-100 text-emerald-800",
};

export const tagColor = (tag) => TAG_MAP[tag] || "bg-gray-100 text-gray-700";
