import i18n from 'i18next'
import { useSyncExternalStore } from 'react'
import en from './locales/en'
import fr from './locales/fr'

export type Lang = 'en' | 'fr'

export const langFromPath = (path: string): Lang => (path === '/fr' || path.startsWith('/fr/') ? 'fr' : 'en')

void i18n.init({
  resources: { en: { translation: en }, fr: { translation: fr } },
  lng: langFromPath(location.pathname),
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
  returnObjects: true,
  initAsync: false,
})

const subscribe = (cb: () => void) => {
  i18n.on('languageChanged', cb)
  return () => i18n.off('languageChanged', cb)
}
const getLang = () => (i18n.resolvedLanguage ?? i18n.language ?? 'en') as Lang

/** Typed access to the whole message tree for the active language. */
export function useMessages() {
  const lang = useSyncExternalStore(subscribe, getLang)
  return { m: (lang === 'fr' ? fr : en) as typeof en, lang, t: i18n.t }
}

export function applyLanguage(lang: Lang, push = true) {
  const m = lang === 'fr' ? fr : en
  const url = (lang === 'fr' ? '/fr/' : '/') + location.hash
  if (push && location.pathname !== url.split('#')[0]) history.pushState({ lang }, '', url)
  try {
    localStorage.setItem('lang', lang)
  } catch {
    /* storage unavailable */
  }
  document.documentElement.lang = lang
  document.title = m.meta.title
  document.querySelector('meta[name="description"]')?.setAttribute('content', m.meta.description)
  // Cross-fade the old and new text. The callback waits one task so Preact has re-rendered.
  const swap = async () => {
    await i18n.changeLanguage(lang)
    await new Promise((r) => setTimeout(r, 0))
  }
  const motionOk = !matchMedia('(prefers-reduced-motion: reduce)').matches
  if (push && motionOk && 'startViewTransition' in document) document.startViewTransition(swap).ready.catch(() => {})
  else void swap()
}

export default i18n
