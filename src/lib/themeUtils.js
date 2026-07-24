export const THEME_CYCLE = ['light', 'dark', 'night'];
export const DEFAULT_THEME = 'dark';

export function getInitialTheme() {
  try {
    const raw = document.cookie
      .split('; ')
      .find(r => r.startsWith('pf_theme='))
      ?.split('=')[1];
    if (raw === 'light' || raw === 'dark' || raw === 'night') return raw;
  } catch (_) {}
  return DEFAULT_THEME;
}

export function persistTheme(theme) {
  try {
    const d = new Date();
    d.setFullYear(d.getFullYear() + 1);
    document.cookie = `pf_theme=${theme}; expires=${d.toUTCString()}; path=/; SameSite=Lax`;
  } catch (_) {}
}

export function nextTheme(current) {
  const idx = THEME_CYCLE.indexOf(current);
  return THEME_CYCLE[(idx + 1) % THEME_CYCLE.length];
}
