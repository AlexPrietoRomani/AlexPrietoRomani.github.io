import { atom } from 'nanostores';

type Lang = 'es' | 'en';

// ?lang=en permite compartir un enlace directo en inglés; si no, se recuerda la última elección.
function initialLang(): Lang {
  if (typeof window === 'undefined') return 'es';
  let saved: string | null = null;
  try { saved = localStorage.getItem('lang'); } catch { /* almacenamiento bloqueado */ }
  return (new URLSearchParams(location.search).get('lang') ?? saved) === 'en' ? 'en' : 'es';
}

export const $lang = atom<Lang>(initialLang());

export function toggleLang() {
  const next = $lang.get() === 'es' ? 'en' : 'es';
  $lang.set(next);
  try { localStorage.setItem('lang', next); } catch { /* almacenamiento bloqueado */ }
}
