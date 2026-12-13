import { Download, RotateCcw } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useMessages } from '../i18n'
import { site } from '../site'
import { btn, Container, ExtLink, GitHubIcon, LinkedInIcon } from './ui'

type Agent = 'support' | 'quote'

function AgentTrace() {
  const { m } = useMessages()
  const [agent, setAgent] = useState<Agent>('support')
  const [shown, setShown] = useState(0)
  const [run, setRun] = useState(0)
  const steps = m.trace[agent]
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setShown(steps.length)
      return
    }
    setShown(0)
    let i = 0
    const tick = () => {
      i += 1
      setShown(i)
      if (i < steps.length) timer.current = window.setTimeout(tick, 520)
    }
    timer.current = window.setTimeout(tick, 400)
    return () => window.clearTimeout(timer.current)
  }, [agent, run, steps.length])

  const tabs: Agent[] = ['support', 'quote']

  return (
    <figure className="rounded-2xl border border-line-strong bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3 sm:px-5">
        <div role="tablist" aria-label={m.trace.title} className="flex gap-1 rounded-[10px] bg-raised p-1">
          {tabs.map((t) => (
            <button
              key={t}
              role="tab"
              type="button"
              id={`tab-${t}`}
              aria-selected={agent === t}
              aria-controls="trace-panel"
              onClick={() => setAgent(t)}
              className={`h-9 rounded-md px-3 text-[13px] transition-colors duration-150 ${
                agent === t ? 'bg-surface text-fg shadow-[0_1px_0_var(--line-strong)]' : 'text-fg-2 hover:text-fg'
              }`}
            >
              {m.trace.tabs[t]}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setRun((r) => r + 1)}
          className="inline-flex h-9 items-center gap-2 rounded-md px-2 text-[13px] text-fg-2 transition-colors duration-150 hover:bg-raised hover:text-fg"
        >
          <RotateCcw size={14} strokeWidth={1.5} aria-hidden="true" />
          {m.trace.replay}
        </button>
      </div>

      <div id="trace-panel" role="tabpanel" aria-labelledby={`tab-${agent}`}>
      <ol className="relative px-4 py-5 sm:px-5">
        {steps.map((s, i) => {
          const last = i === steps.length - 1
          const visible = i < shown
          return (
            <li
              key={`${agent}-${run}-${i}`}
              className={`relative grid grid-cols-[88px_1fr] gap-x-4 pb-4 last:pb-0 sm:grid-cols-[104px_1fr] ${
                visible ? 'step-in' : 'invisible'
              }`}
            >
              <span className="flex items-start gap-2 pt-[3px] font-mono text-[12px] leading-5 text-muted">
                <span
                  aria-hidden="true"
                  className={`mt-[6px] size-[7px] shrink-0 rounded-[2px] ${last ? 'bg-accent' : 'bg-line-strong'}`}
                />
                {s.node}
              </span>
              <span className="min-w-0">
                <span className={`block break-words text-[15px] leading-6 ${last ? 'text-fg' : 'text-fg'} ${i === 0 ? 'font-mono text-[14px]' : ''}`}>
                  {s.text}
                </span>
                {'note' in s && s.note ? <span className="block text-[13px] leading-5 text-muted">{s.note}</span> : null}
              </span>
            </li>
          )
        })}
      </ol>
      </div>
      <figcaption className="border-t border-line px-4 py-3 text-[12px] leading-4 text-muted sm:px-5">{m.trace.caption}</figcaption>
    </figure>
  )
}

export default function Hero() {
  const { m, lang } = useMessages()
  return (
    <section id="home" aria-labelledby="home-title" className="pb-20 pt-28 md:pb-28 md:pt-36">
      <Container>
        <h1 id="home-title" className="rise">
          <span className="display block text-[clamp(60px,13.4vw,196px)] text-fg">Mohamed Amir</span>{' '}
          <span className="flex flex-wrap items-end gap-x-8 gap-y-3">
            <span className="display block text-[clamp(60px,13.4vw,196px)] text-fg">Ammar</span>
            <span className="mb-[0.6em] block font-mono text-[13px] leading-5 text-fg-2 md:text-[14px]">
              <span className="sr-only">, </span>
              <span className="block text-fg">{m.hero.role}</span>
              <span className="sr-only">, </span>
              <span className="block text-muted">{m.hero.location}</span>
            </span>
          </span>
        </h1>

        <div className="mt-12 grid gap-12 md:mt-16 lg:grid-cols-12 lg:gap-10">
          <div className="rise lg:col-span-5" style={{ animationDelay: '80ms' }}>
            <p className="text-[clamp(24px,2.6vw,32px)] leading-[1.2] font-[450] text-fg">{m.hero.headline}</p>
            <p className="mt-6 max-w-[36rem] text-[17px] leading-7 text-fg-2">{m.hero.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contact" className={`${btn.base} ${btn.primary}`}>
                {m.hero.contact}
              </a>
              <a href={lang === 'fr' ? site.cv.fr : site.cv.en} download className={`${btn.base} ${btn.secondary}`}>
                <Download size={16} strokeWidth={1.5} aria-hidden="true" />
                {m.hero.cv}
              </a>
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
              <li>
                <ExtLink href={site.github} className="inline-flex min-h-11 items-center gap-2 text-fg-2 hover:text-fg">
                  <GitHubIcon />
                  <span className="link-line">GitHub</span>
                </ExtLink>
              </li>
              <li>
                <ExtLink href={site.linkedin} className="inline-flex min-h-11 items-center gap-2 text-fg-2 hover:text-fg">
                  <LinkedInIcon />
                  <span className="link-line">LinkedIn</span>
                </ExtLink>
              </li>
            </ul>
          </div>
          <div className="rise lg:col-span-7" style={{ animationDelay: '160ms' }}>
            <AgentTrace />
          </div>
        </div>
      </Container>
    </section>
  )
}
