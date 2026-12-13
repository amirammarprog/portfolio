import i18n from 'i18next'
import { initReactI18next, useTranslation } from 'react-i18next'
import en from './locales/en'
import fr from './locales/fr'

export type Lang = 'en' | 'fr'

export const langFromPath = (path: string): Lang => (path === '/fr' || path.startsWith('/fr/') ? 'fr' : 'en')

i18n.use(initReactI18next).init({
  resources: { en: { translation: en }, fr: { translation: fr } },
  lng: langFromPath(location.pathname),
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
  returnObjects: true,
})

/** Typed access to the whole message tree for the active language. */
export function useMessages() {
  const { i18n: inst } = useTranslation()
  const lang = (inst.resolvedLanguage ?? 'en') as Lang
  return { m: (lang === 'fr' ? fr : en) as typeof en, lang, i18n: inst }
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
  void i18n.changeLanguage(lang)
}

export default i18n
