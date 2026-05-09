import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/** GitHub Pages: el workflow define VITE_BASE_PATH (p. ej. /el-pisco/). Repos usuario.github.io usan "/" */
function productionBase() {
  const raw = process.env.VITE_BASE_PATH?.trim();
  if (!raw || raw === "/") return "/";
  return raw.endsWith("/") ? raw : `${raw}/`;
}

export default defineConfig(({ command }) => ({
  base: command === "serve" ? "/" : productionBase(),
  plugins: [react()],
}));
