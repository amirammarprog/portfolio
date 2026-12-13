import { Check, Copy, Download } from 'lucide-react'
import { useState } from 'react'
import { useMessages } from '../i18n'
import { site } from '../site'
import { btn, Container, ExtLink, GitHubIcon, LinkedInIcon, Section, Stack } from './ui'

const SKILL_INK = ['text-violet-ink', 'text-teal-ink', 'text-blue-ink', 'text-amber-ink', 'text-rose-ink']

export function About() {
  const { m } = useMessages()
  const a = m.about
  const facts = [
    [a.facts.based, a.facts.basedValue],
    [a.facts.degree, a.facts.degreeValue],
    [a.facts.languages, a.facts.languagesValue],
  ]
  return (
    <Section id="about" title={a.title} tone="teal" wash>
      <p className="ink max-w-[42ch] text-[clamp(22px,2.7vw,34px)] leading-[1.24] font-[430] text-fg">{a.statement}</p>

      <div className="mt-10 grid gap-10 md:mt-14 lg:grid-cols-12 lg:gap-10">
        <dl className="grid content-start gap-4 lg:col-span-4">
          {facts.map(([k, v]) => (
            <div key={k}>
              <dt className="font-mono text-[12px] leading-4 text-accent-ink">{k}</dt>
              <dd className="mt-1 text-[15px] leading-6 text-fg">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="lg:col-span-8">
          <h3 className="text-[17px] leading-7 font-medium text-fg">{a.approachTitle}</h3>
          <ul className="mt-4 border-t border-line">
            {a.approach.map((p) => (
              <li key={p} className="border-b border-line py-4 text-[15px] leading-[1.7] text-fg-2">
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}

export function Experience() {
  const { m } = useMessages()
  return (
    <Section id="experience" title={m.experience.title} tone="blue">
      <div className="grid gap-14">
        {m.experience.jobs.map((job) => (
          <article key={job.company} className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <header className="lg:col-span-4">
              <div className="lg:sticky lg:top-20">
                <h3 className="display text-[clamp(36px,4.4vw,56px)] text-fg">{job.company}</h3>
                <p className="mt-2 text-[16px] leading-6 font-medium text-fg">{job.role}</p>
                <p className="mt-1 font-mono text-[12px] leading-5 text-accent-ink">
                  <span className="tnum">{job.period}</span>
                  <br />
                  {job.place}
                </p>
              </div>
            </header>
            <div className="lg:col-span-8">
              {job.summary ? <p className="mb-4 max-w-[60ch] text-[16px] leading-[1.65] text-fg-2">{job.summary}</p> : null}
              <ul className="border-t border-line">
                {job.items.map((it) => (
                  <li key={it.name} className="grid gap-2 border-b border-line py-5 md:grid-cols-[180px_1fr] md:gap-8">
                    <h4 className="text-[16px] leading-6 font-medium text-fg">{it.name}</h4>
                    <div className="grid gap-2">
                      <p className="text-[15px] leading-[1.65] text-fg-2">{it.text}</p>
                      <Stack label={m.projects.labels.stack} value={it.stack} />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}

export function Skills() {
  const { m } = useMessages()
  return (
    <Section id="skills" title={m.skills.title} tone="amber" wash>
      <div className="border-t border-line">
        {m.skills.groups.map((g, i) => (
          <div key={g.name} className="grid gap-2 border-b border-line py-4 md:grid-cols-12 md:gap-10 md:py-5">
            <h3 className={`text-[16px] leading-7 font-medium md:col-span-4 ${SKILL_INK[i % SKILL_INK.length]}`}>{g.name}</h3>
            <ul className="columns-2 gap-6 text-[15px] leading-7 text-fg-2 sm:columns-3 md:col-span-8">
              {g.items.map((s) => (
                <li key={s} className="break-inside-avoid">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}

export function Education() {
  const { m } = useMessages()
  return (
    <section aria-labelledby="education-title" className="pb-16 md:pb-24">
      <Container>
        <h2 id="education-title" className="mb-5 text-[clamp(22px,2.4vw,28px)] leading-[1.2] font-[450] text-fg">
          {m.education.title}
        </h2>
        <ul className="border-t border-line">
          {m.education.items.map((e) => (
            <li key={e.name} className="grid gap-1 border-b border-line py-4 md:grid-cols-12 md:gap-10">
              <p className="text-[15px] leading-6 text-fg md:col-span-7">{e.name}</p>
              <p className="text-[14px] leading-6 text-fg-2 md:col-span-3">{e.org}</p>
              <p className="tnum font-mono text-[12px] leading-6 text-muted md:col-span-2 md:text-right">{e.date}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

export function Contact() {
  const { m } = useMessages()
  const c = m.contact
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${site.email}`
    }
  }
  return (
    <Section id="contact" title={c.title} tone="rose" wash>
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-8">
          <p className="max-w-[48ch] text-[17px] leading-[1.65] text-fg-2">{c.text}</p>
          <a
            href={`mailto:${site.email}`}
            className="mt-5 inline-block text-[clamp(20px,2.8vw,34px)] leading-[1.1] font-[450] break-all text-fg transition-colors duration-150 hover:text-accent-ink sm:break-normal"
          >
            <span className="link-line">{site.email}</span>
          </a>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href={`mailto:${site.email}`} className={`${btn.base} ${btn.primary}`}>
              {c.write}
            </a>
            <button type="button" onClick={copy} className={`${btn.base} ${btn.secondary}`}>
              {copied ? <Check size={16} strokeWidth={1.5} aria-hidden="true" /> : <Copy size={16} strokeWidth={1.5} aria-hidden="true" />}
              <span aria-live="polite">{copied ? c.copied : c.copy}</span>
            </button>
          </div>
        </div>

        <div className="grid content-start gap-8 lg:col-span-4">
          <ul className="border-t border-line text-[16px]">
            <li className="border-b border-line">
              <ExtLink href={site.linkedin} className="flex min-h-12 items-center gap-3 text-[15px] text-fg transition-colors duration-150 hover:text-accent-ink">
                <LinkedInIcon className="text-muted" />
                LinkedIn
                <span className="ml-auto font-mono text-[12px] text-muted">mohammedamir-ammar</span>
              </ExtLink>
            </li>
            <li className="border-b border-line">
              <ExtLink href={site.github} className="flex min-h-12 items-center gap-3 text-[15px] text-fg transition-colors duration-150 hover:text-accent-ink">
                <GitHubIcon className="text-muted" />
                GitHub
                <span className="ml-auto font-mono text-[12px] text-muted">amirammarprog</span>
              </ExtLink>
            </li>
            <li className="border-b border-line">
              <a href={site.phoneHref} className="flex min-h-12 items-center gap-3 text-[15px] text-fg transition-colors duration-150 hover:text-accent-ink">
                <span className="w-4" aria-hidden="true" />
                {c.phone}
                <span className="tnum ml-auto font-mono text-[12px] text-muted">{site.phone}</span>
              </a>
            </li>
          </ul>
          <div>
            <h3 className="font-mono text-[12px] leading-4 text-accent-ink">{c.cvTitle}</h3>
            <div className="mt-3 grid gap-2">
              <a href={site.cv.en} download lang="en" className={`${btn.base} ${btn.secondary} justify-start`}>
                <Download size={16} strokeWidth={1.5} aria-hidden="true" />
                {c.cvEn}
              </a>
              <a href={site.cv.fr} download lang="fr" className={`${btn.base} ${btn.secondary} justify-start`}>
                <Download size={16} strokeWidth={1.5} aria-hidden="true" />
                {c.cvFr}
              </a>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}

export function Footer() {
  const { m } = useMessages()
  return (
    <footer className="border-t border-line py-6">
      <Container className="flex flex-wrap items-center justify-between gap-4 text-[13px] leading-5 text-muted">
        <p>
          © 2026 {site.name}. {m.footer.built}
        </p>
        <a href="#home" className="link-line inline-flex min-h-11 items-center text-fg-2 hover:text-fg">
          {m.footer.top}
        </a>
      </Container>
    </footer>
  )
}
