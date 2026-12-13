import { Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { applyLanguage, useMessages, type Lang } from '../i18n'
import { Container } from './ui'

const ids = ['home', 'about', 'experience', 'projects', 'skills', 'contact'] as const

const motionOk = () => !matchMedia('(prefers-reduced-motion: reduce)').matches

/** Hides the bar while reading downwards, brings it back on the first scroll up. */
function useHideOnScroll() {
  const [hidden, setHidden] = useState(false)
  useEffect(() => {
    let last = scrollY
    const on = () => {
      const y = scrollY
      if (Math.abs(y - last) < 6) return
      setHidden(y > last && y > 360)
      last = y
    }
    addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [])
  return hidden
}

function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme ?? 'dark')
  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    const apply = () => {
      document.documentElement.dataset.theme = next
      try {
        localStorage.setItem('theme', next)
      } catch {
        /* storage unavailable */
      }
      setTheme(next)
    }
    if (motionOk() && 'startViewTransition' in document) {
      document.startViewTransition(apply).ready.catch(() => {})
    } else {
      document.body.classList.add('theme-anim')
      apply()
      window.setTimeout(() => document.body.classList.remove('theme-anim'), 260)
    }
  }
  return { theme, toggle }
}

function useActiveSection() {
  const [active, setActive] = useState<string>('home')
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    const onScroll = () => {
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) setActive('contact')
    }
    addEventListener('scroll', onScroll, { passive: true })
    return () => {
      io.disconnect()
      removeEventListener('scroll', onScroll)
    }
  }, [])
  return active
}

export default function Nav() {
  const { m, lang } = useMessages()
  const { theme, toggle } = useTheme()
  const active = useActiveSection()
  const [open, setOpen] = useState(false)
  const hidden = useHideOnScroll() && !open

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  const LangSwitch = ({ className = '' }: { className?: string }) => (
    <div role="group" aria-label={m.a11y.language} className={`flex items-center font-mono text-[13px] ${className}`}>
      {(['en', 'fr'] as Lang[]).map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          aria-label={l === 'en' ? 'English' : 'Français'}
          aria-pressed={lang === l}
          onClick={() => lang !== l && applyLanguage(l)}
          className={`h-10 min-w-10 px-2 uppercase transition-colors duration-150 ${
            lang === l ? 'text-fg' : 'text-muted hover:text-fg'
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  )

  const ThemeButton = () => (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === 'dark' ? m.a11y.toLight : m.a11y.toDark}
      className="grid size-10 place-items-center rounded-[9px] text-fg-2 transition-[background-color,color,transform] duration-150 hover:bg-raised hover:text-fg active:scale-95"
    >
      <span key={theme} className="step-in">
        {theme === 'dark' ? <Sun size={17} strokeWidth={1.5} /> : <Moon size={17} strokeWidth={1.5} />}
      </span>
    </button>
  )

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b border-line bg-bg/90 backdrop-blur-md transition-transform duration-300 ease-out focus-within:translate-y-0 ${
        hidden ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-md focus:bg-fg focus:px-3 focus:py-2 focus:text-bg"
      >
        {m.a11y.skip}
      </a>
      <Container className="flex h-14 items-center justify-between gap-4">
        <a href="#home" aria-label={m.a11y.home} className="display text-[20px] leading-none tracking-normal text-fg transition-colors duration-150 hover:text-accent-ink">
          Amir Ammar
        </a>

        <nav aria-label={m.a11y.mainNav} className="hidden lg:block">
          <ul className="flex items-center gap-0.5">
            {ids.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? 'location' : undefined}
                  className={`relative block px-2.5 py-1.5 text-[14px] transition-colors duration-150 ${
                    active === id ? 'text-fg' : 'text-fg-2 hover:text-fg'
                  }`}
                >
                  {m.nav[id]}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-2.5 -bottom-px h-px origin-left bg-accent transition-transform duration-300 ease-out ${
                      active === id ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          {LangSwitch({ className: 'hidden sm:flex' })}
          {ThemeButton()}
          <button
            type="button"
            className="grid size-10 place-items-center rounded-[9px] text-fg transition-colors duration-150 hover:bg-raised lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? m.a11y.closeMenu : m.a11y.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            <span key={String(open)} className="step-in">
              {open ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
            </span>
          </button>
        </div>
      </Container>
    </header>

      <div
        id="mobile-menu"
        inert={!open}
        aria-hidden={!open}
        className={`fixed inset-x-0 bottom-0 top-14 z-40 overflow-y-auto border-t border-line bg-bg transition-[opacity,transform,visibility] duration-200 ease-out lg:hidden ${
          open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'
        }`}
      >
        <Container className="flex min-h-full flex-col justify-between py-6">
          <nav aria-label={m.a11y.mainNav}>
            <ul key={String(open)}>
              {ids.map((id, i) => (
                <li key={id} className="step-in border-b border-line" style={{ animationDelay: `${i * 40}ms` }}>
                  <a
                    href={`#${id}`}
                    onClick={() => setOpen(false)}
                    className={`display block py-3 text-[38px] transition-colors duration-150 ${active === id ? 'text-accent-ink' : 'text-fg'}`}
                  >
                    {m.nav[id]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          {LangSwitch({ className: 'mt-6 -ml-2 text-[14px]' })}
        </Container>
      </div>
    </>
  )
}
