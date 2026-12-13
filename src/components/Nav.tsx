import { Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { applyLanguage, useMessages, type Lang } from '../i18n'
import { Container } from './ui'

const ids = ['home', 'about', 'experience', 'projects', 'skills', 'contact'] as const

function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme ?? 'dark')
  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    document.body.classList.add('theme-anim')
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem('theme', next)
    } catch {
      /* storage unavailable */
    }
    setTheme(next)
    window.setTimeout(() => document.body.classList.remove('theme-anim'), 260)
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
          className={`h-11 min-w-11 px-2 uppercase transition-colors duration-150 ${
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
      className="grid size-11 place-items-center rounded-[10px] text-fg-2 transition-colors duration-150 hover:bg-raised hover:text-fg"
    >
      {theme === 'dark' ? <Sun size={18} strokeWidth={1.5} /> : <Moon size={18} strokeWidth={1.5} />}
    </button>
  )

  return (
    <>
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-md">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-md focus:bg-fg focus:px-3 focus:py-2 focus:text-bg"
      >
        {m.a11y.skip}
      </a>
      <Container className="flex h-16 items-center justify-between gap-4">
        <a href="#home" aria-label={m.a11y.home} className="display text-[22px] leading-none tracking-normal text-fg">
          Amir Ammar
        </a>

        <nav aria-label={m.a11y.mainNav} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {ids.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? 'location' : undefined}
                  className={`relative block px-3 py-2 text-[14px] transition-colors duration-150 ${
                    active === id ? 'text-fg' : 'text-fg-2 hover:text-fg'
                  }`}
                >
                  {m.nav[id]}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-3 -bottom-px h-px origin-left bg-accent transition-transform duration-200 ease-out ${
                      active === id ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <LangSwitch className="hidden sm:flex" />
          <ThemeButton />
          <button
            type="button"
            className="grid size-11 place-items-center rounded-[10px] text-fg hover:bg-raised lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? m.a11y.closeMenu : m.a11y.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
          </button>
        </div>
      </Container>
    </header>

      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto border-t border-line bg-bg lg:hidden"
      >
        <Container className="flex min-h-full flex-col justify-between py-8">
          <nav aria-label={m.a11y.mainNav}>
            <ul>
              {ids.map((id, i) => (
                <li key={id} className="step-in border-b border-line" style={{ animationDelay: `${i * 40}ms` }}>
                  <a
                    href={`#${id}`}
                    onClick={() => setOpen(false)}
                    className={`display block py-4 text-[44px] ${active === id ? 'text-accent-ink' : 'text-fg'}`}
                  >
                    {m.nav[id]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <LangSwitch className="mt-8 -ml-2 text-[15px]" />
        </Container>
      </div>
    </>
  )
}
