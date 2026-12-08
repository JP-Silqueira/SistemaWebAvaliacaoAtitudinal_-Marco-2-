export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "eduatitude-theme";

/**
 * Script sincrono executado no <head> antes da primeira pintura para evitar FOUC
 * ao restaurar a preferencia de tema claro/escuro (Cap. 5, secao 5.7.8).
 */
export const ANTI_FOUC_SCRIPT = `
(function() {
  try {
    var stored = window.localStorage.getItem("${THEME_STORAGE_KEY}");
    var theme = (stored === "light" || stored === "dark")
      ? stored
      : (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", theme);
  } catch (e) {
    document.documentElement.setAttribute("data-theme", "light");
  }
})();
`;
