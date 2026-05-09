const FOOTER_COLS = [
  ["Menú", ["Hamburguesas", "Acompañantes", "Bebidas", "Combos", "Postres"]],
  ["Empresa", ["Sobre nosotros", "Trabaja con nosotros", "Franquicias", "Blog", "Prensa"]],
  ["Soporte", ["FAQ", "Rastrear pedido", "Política de reembolso", "Términos", "Privacidad"]],
];

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 pb-10 border-b border-gray-800">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-3xl">🔥</span>
              <span className="text-xl font-black">
                El <span className="text-orange-500">Pisco</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Hamburguesas artesanales, ingredientes frescos y entrega expres. Porque la vida es muy corta para comer mal.
            </p>
            <div className="flex gap-3 mt-5">
              {["📘", "📸", "🐦", "📺"].map((ic, i) => (
                <div
                  key={i}
                  className="w-9 h-9 bg-gray-800 hover:bg-orange-500 rounded-xl flex items-center justify-center cursor-pointer transition-all"
                >
                  {ic}
                </div>
              ))}
            </div>
          </div>
          {FOOTER_COLS.map(([tit, links]) => (
            <div key={tit}>
              <div className="font-bold text-sm uppercase tracking-wider text-gray-400 mb-4">{tit}</div>
              <ul className="flex flex-col gap-2.5">
                {links.map((l) => (
                  <li key={l}>
                    <a href="#top" className="text-gray-400 hover:text-white text-sm transition-colors">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-6 text-sm text-gray-500">
          <div>© 2026 El Pisco. Todos los derechos reservados.</div>
          <div className="flex gap-2 items-center">
            <span className="bg-green-900 text-green-400 px-3 py-1 rounded-full text-xs font-medium">🟢 Servicio activo</span>
            <span>Hecho con 🔥 en Colombia</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
