/** localStorage key for an explicit light/dark choice (empty = follow system). */
export const PORTFOLIO_THEME_STORAGE_KEY = 'portfolio-color-mode';

/**
 * Runs before paint so `data-theme` matches stored or `prefers-color-scheme`.
 * @returns Minified IIFE string for a blocking `<script>` in `layout.tsx`.
 */
export function getThemeInlineScript() {
  const key = JSON.stringify(PORTFOLIO_THEME_STORAGE_KEY);
  return `!function(){try{var k=${key},v=localStorage.getItem(k),d=window.matchMedia("(prefers-color-scheme: dark)").matches,t=v==="light"||v==="dark"?v:d?"dark":"light";document.documentElement.dataset.theme=t,document.documentElement.style.colorScheme="dark"===t?"dark":"light"}catch(e){}}();`;
}
