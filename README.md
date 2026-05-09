# El Pisco

Sitio web de **comida rápida** (hamburguesas, acompañantes, bebidas y combos) hecho con **React** y **Vite**. Incluye carrito de compras simulado, favoritos, modales de pedido y seguimiento, y está preparado para publicarse en **GitHub Pages**.

**Repositorio:** [github.com/brayanAgudelo18/Pisco](https://github.com/brayanAgudelo18/Pisco)

**Sitio publicado (tras configurar Pages):** `https://brayanAgudelo18.github.io/Pisco/`

---

## Qué incluye la página

- **Inicio (hero)** con varias diapositivas, llamadas a la acción y acceso al menú y al rastreo de pedido.
- **Cinta de promociones** y bloque de **promociones del día**.
- **Estadísticas** resumidas (pedidos, rating, tiempos, etc.).
- **Menú por categorías**: hamburguesas, acompañantes, bebidas y combos; **búsqueda** de productos.
- **Tarjetas de producto expandibles**: toca el nombre/precio para **abrir o cerrar** detalles (descripción, tiempo, calorías) y **añadir al carrito**; corazón para **favoritos**.
- **Cómo funciona**, **reseñas de clientes**, bloque de **descarga de app** (UI), **contacto** con formulario simulado y **pie de página**.
- **Carrito lateral / móvil**, **checkout** (delivery o recoger, pago simulado) y **modal de seguimiento** de pedido (demo).

> Los pedidos y pagos son **solo de demostración**; no hay backend ni pasarela real.

---

## Requisitos

- [Node.js](https://nodejs.org/) **18 o superior** (recomendado: LTS).
- npm (viene con Node).

---

## Cómo correrlo en local

En la carpeta del proyecto (donde está este `README` y `package.json`):

```bash
npm install
npm run dev
```

Abre en el navegador la URL que muestre la terminal (por defecto suele ser `http://127.0.0.1:5173`).

### Scripts útiles

| Comando        | Descripción                                      |
|----------------|--------------------------------------------------|
| `npm run dev`  | Servidor de desarrollo con recarga en caliente   |
| `npm run build`| Compila para producción en la carpeta `dist`     |
| `npm run preview` | Sirve localmente el build de producción     |

En Windows también puedes usar el archivo **`iniciar-el-pisco.bat`** (doble clic): instala dependencias y ejecuta `npm run dev`.

---

## Estructura del proyecto (resumen)

```
├── public/              # Archivos estáticos
├── scripts/             # Post-build (p. ej. 404 para GitHub Pages)
├── src/
│   ├── components/      # UI por secciones y modales
│   ├── data/            # Menú, reseñas, promos, hero, categorías
│   ├── utils/           # Formato de precios, estilos de etiquetas
│   ├── App.jsx          # Estado global y composición
│   ├── main.jsx
│   └── index.css        # Tailwind + animaciones
├── index.html
├── vite.config.js
├── tailwind.config.js
└── package.json
```

---

## GitHub Pages

El repositorio incluye un workflow (`.github/workflows/deploy-pages.yml`) que, al hacer push a la rama `main` o `master`, construye el sitio y lo publica en GitHub Pages.

1. En GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. Haz push de los cambios a `main`; revisa la pestaña **Actions** hasta que el despliegue termine correctamente.
3. La URL será **`https://brayanAgudelo18.github.io/Pisco/`** (el prefijo `/Pisco/` lo aplica Vite automáticamente en el build dentro de Actions).

Si el sitio se ve sin estilos o sin JS, comprueba que la URL use la misma ruta base (`/Pisco/`) y que Pages esté usando el último despliegue de Actions.

---

## Licencia

Uso educativo / proyecto personal; ajusta la licencia si lo publicas de forma abierta.
