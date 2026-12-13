import type { CSSProperties, ReactNode } from 'react'
import { useMessages } from '../i18n'
import { site } from '../site'
import { ExtLink, GitHubIcon, Section, Stack } from './ui'

function ProjectHead({ name, kind, period, repo }: { name: string; kind: string; period: string; repo?: string }) {
  const { m } = useMessages()
  return (
    <header className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
      <h3 className="display max-w-[16ch] text-[clamp(34px,4.8vw,68px)] text-fg">{name}</h3>
      <div className="flex flex-col items-start gap-2 pb-2 sm:items-end">
        <p className="font-mono text-[12px] leading-5 text-accent-ink">
          {kind}
          {period ? <span className="tnum">{`, ${period}`}</span> : null}
        </p>
        {repo ? (
          <ExtLink
            href={repo}
            className="inline-flex min-h-10 items-center gap-2 text-[14px] text-fg transition-colors duration-150 hover:text-accent-ink"
          >
            <GitHubIcon />
            <span className="link-line">{m.projects.labels.repo}</span>
          </ExtLink>
        ) : (
          <p className="text-[14px] leading-5 text-fg-2">{m.projects.labels.privateRepo}</p>
        )}
      </div>
    </header>
  )
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h4 className="font-mono text-[12px] leading-4 text-accent-ink">{title}</h4>
      <div className="mt-3">{children}</div>
    </div>
  )
}

function HowList({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-3">
      {items.map((t) => (
        <li key={t} className="grid grid-cols-[12px_1fr] gap-3 text-[15px] leading-[1.65] text-fg-2">
          <span aria-hidden="true" className="mt-[12px] h-px w-3 bg-line-strong" />
          {t}
        </li>
      ))}
    </ul>
  )
}

function SupportAgent() {
  const { m, lang } = useMessages()
  const p = m.projects.support
  const L = m.projects.labels
  return (
    <article aria-labelledby="p-support" data-tone="violet" className="grid gap-8">
      <div id="p-support">
        <ProjectHead name={p.name} kind={p.kind} period={p.period} repo={site.repos.support} />
      </div>
      <p className="max-w-[58ch] text-[clamp(17px,1.6vw,20px)] leading-[1.5] text-fg">{p.lead}</p>

      <img
        src="/projects/support-widget-390.webp"
        width={390}
        height={844}
        loading="lazy"
        decoding="async"
        alt={p.shots.mobile}
        data-reveal="shot"
        className="mx-auto w-[72%] max-w-[280px] rounded-[18px] border border-line-strong bg-surface md:hidden"
      />
      <div className="shot-group relative hidden md:block">
        <picture>
          <source type="image/webp" srcSet="/projects/support-chat-960.webp 960w, /projects/support-chat-1440.webp 1440w" sizes="(min-width: 1240px) 1176px, 100vw" />
          <img
            src="/projects/support-chat-1440.webp"
            width={1440}
            height={900}
            loading="lazy"
            decoding="async"
            alt={p.shots.desktop}
            data-reveal="shot"
            className="shot-main w-full rounded-xl border border-line-strong bg-surface md:w-[86%]"
          />
        </picture>
        <img
          src="/projects/support-widget-390.webp"
          width={390}
          height={844}
          loading="lazy"
          decoding="async"
          alt={p.shots.mobile}
          className="shot-phone absolute -bottom-10 right-0 hidden w-[22%] max-w-[260px] rounded-[18px] border border-line-strong bg-surface shadow-[0_24px_48px_-24px_rgb(0_0_0/0.45)] md:block"
        />
      </div>

      <div className="grid gap-8 pt-2 lg:grid-cols-12 lg:gap-10 md:pt-10">
        <div className="lg:col-span-5">
          <Block title={L.problem}>
            <p className="text-[15px] leading-[1.7] text-fg-2">{p.problem}</p>
          </Block>
        </div>
        <div className="lg:col-span-7">
          <Block title={L.how}>
            <HowList items={p.how} />
          </Block>
        </div>
      </div>

      <Block title={L.results}>
        <div className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
          <p className="max-w-[64ch] text-[15px] leading-6 text-fg-2">{p.evalIntro}</p>

          <div className="mt-8">
            <p className="text-[15px] leading-5 text-fg">{p.passLabel}</p>
            <div data-reveal="bars" className="mt-4 grid gap-3">
              {[
                { k: p.before, v: 45.2, accent: false },
                { k: p.after, v: 67.2, accent: true },
              ].map((r) => (
                <div key={r.k} className="grid grid-cols-[64px_1fr_72px] items-center gap-3 sm:grid-cols-[80px_1fr_88px]">
                  <span className="font-mono text-[12px] text-muted">{r.k}</span>
                  <span className="relative h-3 rounded-[3px] bg-raised" aria-hidden="true">
                    <span
                      className={`bar absolute inset-y-0 left-0 origin-left rounded-[3px] ${r.accent ? 'bg-accent [--i:1]' : 'bg-line-strong'}`}
                      style={{ width: `${r.v}%` }}
                    />
                  </span>
                  <span className={`tnum text-right text-[clamp(18px,1.9vw,22px)] leading-none ${r.accent ? 'text-fg' : 'text-fg-2'}`}>
                    {lang === 'fr' ? `${String(r.v).replace('.', ',')} %` : `${r.v}%`}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <dl className="mt-8 grid gap-5 border-t border-line pt-6 sm:grid-cols-3">
            {p.metrics.map((x) => (
              <div key={x.label} className="flex flex-col-reverse gap-1">
                <dt className="text-[14px] leading-5 text-fg-2">{x.label}</dt>
                <dd className="tnum text-[clamp(26px,2.6vw,34px)] leading-none font-[450] text-fg">{x.value}</dd>
              </div>
            ))}
          </dl>

          <dl className="mt-6 grid gap-2 border-t border-line pt-5">
            {p.ops.map((x) => (
              <div key={x.label} className="grid grid-cols-[88px_1fr] gap-4 text-[14px] leading-6 sm:grid-cols-[104px_1fr]">
                <dt className="tnum font-mono text-fg">{x.value}</dt>
                <dd className="text-fg-2">{x.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Block>

      <Stack label={L.stack} value={p.stack} />
    </article>
  )
}

const quoteNodes = ['load_memory', 'extract', 'retrieve', 'call_tools', 'price', 'draft', 'human_review', 'send']

function QuoteCopilot() {
  const { m } = useMessages()
  const p = m.projects.quote
  const L = m.projects.labels
  return (
    <article aria-labelledby="p-quote" data-tone="teal" className="grid gap-8">
      <div id="p-quote">
        <ProjectHead name={p.name} kind={p.kind} period={p.period} repo={site.repos.quote} />
      </div>
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        <p className="text-[clamp(17px,1.6vw,20px)] leading-[1.5] text-fg lg:col-span-7">{p.lead}</p>
        <p className="text-[15px] leading-[1.7] text-fg-2 lg:col-span-5">
          <span className="text-fg">{p.rule.split('. ')[0]}.</span> {p.rule.split('. ').slice(1).join('. ')}
        </p>
      </div>

      <figure className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
        <figcaption className="font-mono text-[12px] leading-4 text-accent-ink">{p.flowLabel}</figcaption>
        <ol data-reveal="seq" className="mt-5 flex flex-wrap items-center gap-y-3">
          {quoteNodes.map((n, i) => (
            <li key={n} className="flex items-center" style={{ '--i': i } as CSSProperties}>
              <code
                className={`rounded-md border px-3 py-2 font-mono text-[13px] leading-5 ${
                  n === 'human_review'
                    ? 'border-accent bg-accent text-on-accent'
                    : n === 'price'
                      ? 'border-fg text-fg'
                      : 'border-line-strong text-fg-2'
                }`}
              >
                {n}
              </code>
              {i < quoteNodes.length - 1 ? <span aria-hidden="true" className="mx-2 h-px w-4 bg-line-strong sm:w-6" /> : null}
            </li>
          ))}
        </ol>
      </figure>

      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <Block title={L.problem}>
            <p className="text-[15px] leading-[1.7] text-fg-2">{p.problem}</p>
          </Block>
        </div>
        <div className="lg:col-span-7">
          <Block title={L.how}>
            <HowList items={p.how} />
          </Block>
        </div>
      </div>
      <Stack label={L.stack} value={p.stack} />
    </article>
  )
}

function Crm() {
  const { m } = useMessages()
  const p = m.projects.crm
  const L = m.projects.labels
  return (
    <article aria-labelledby="p-crm" data-tone="blue" className="grid gap-8">
      <div id="p-crm">
        <ProjectHead name={p.name} kind={p.kind} period={p.period} />
      </div>
      <p className="max-w-[58ch] text-[clamp(17px,1.6vw,20px)] leading-[1.5] text-fg">{p.lead}</p>
      <figure>
        <figcaption className="font-mono text-[12px] leading-4 text-accent-ink">{p.flowLabel}</figcaption>
        <ol data-reveal="seq" className="mt-4 grid grid-cols-2 border-l border-t border-line sm:grid-cols-3 lg:grid-cols-6">
          {p.flow.map((s, i) => (
            <li
              key={s}
              style={{ '--i': i } as CSSProperties}
              className="flex min-h-20 items-end border-b border-r border-line px-4 py-4 hover:bg-raised"
            >
              <span className={`block text-[16px] leading-6 ${i === p.flow.length - 1 ? 'text-accent-ink' : 'text-fg'}`}>{s}</span>
            </li>
          ))}
        </ol>
      </figure>
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <Block title={L.problem}>
            <p className="text-[15px] leading-[1.7] text-fg-2">{p.problem}</p>
          </Block>
        </div>
        <div className="lg:col-span-7">
          <Block title={L.how}>
            <HowList items={p.how} />
          </Block>
        </div>
      </div>
      <Stack label={L.stack} value={p.stack} />
    </article>
  )
}

function LiquiStock() {
  const { m } = useMessages()
  const p = m.projects.liqui
  const L = m.projects.labels
  const bars = [
    { k: p.requestsBefore, v: 51, accent: false },
    { k: p.requestsAfter, v: 12, accent: true },
  ]
  return (
    <article aria-labelledby="p-liqui" data-tone="amber" className="grid gap-8">
      <div id="p-liqui">
        <ProjectHead name={p.name} kind={p.kind} period={p.period} />
      </div>
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="grid content-start gap-10 lg:col-span-7">
          <p className="text-[clamp(17px,1.6vw,20px)] leading-[1.5] text-fg">{p.lead}</p>
          <Block title={L.problem}>
            <p className="text-[15px] leading-[1.7] text-fg-2">{p.problem}</p>
          </Block>
          <Block title={L.how}>
            <HowList items={p.how} />
          </Block>
        </div>
        <figure className="content-start self-start rounded-2xl border border-line bg-surface p-5 sm:p-6 lg:col-span-5">
          <figcaption className="text-[15px] leading-5 text-fg">{p.requestsLabel}</figcaption>
          <div data-reveal="bars" className="mt-5 grid gap-4">
            {bars.map((b) => (
              <div key={b.k}>
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-[12px] text-muted">{b.k}</span>
                  <span className={`tnum text-[clamp(26px,2.6vw,34px)] leading-none font-[450] ${b.accent ? 'text-fg' : 'text-fg-2'}`}>
                    ~{b.v}
                  </span>
                </div>
                <span className="relative mt-3 block h-3 rounded-[3px] bg-raised" aria-hidden="true">
                  <span
                    className={`bar absolute inset-y-0 left-0 origin-left rounded-[3px] ${b.accent ? 'bg-accent [--i:1]' : 'bg-line-strong'}`}
                    style={{ width: `${(b.v / 51) * 100}%` }}
                  />
                </span>
              </div>
            ))}
          </div>
          <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-line pt-6">
            <div className="flex flex-col-reverse gap-1">
              <dt className="text-[13px] leading-5 text-fg-2">{p.catalogue}</dt>
              <dd className="tnum text-[24px] leading-none text-fg">{p.catalogueValue}</dd>
            </div>
            <div className="flex flex-col-reverse gap-1">
              <dt className="text-[13px] leading-5 text-fg-2">{p.reservation}</dt>
              <dd className="tnum text-[24px] leading-none text-fg">15 min</dd>
            </div>
          </dl>
        </figure>
      </div>
      <Stack label={L.stack} value={p.stack} />
    </article>
  )
}

export default function Projects() {
  const { m } = useMessages()
  return (
    <Section id="projects" title={m.projects.title}>
      <div className="grid gap-16 md:gap-24">
        <SupportAgent />
        <div className="border-t border-line pt-16 md:pt-24">
          <QuoteCopilot />
        </div>
        <div className="border-t border-line pt-16 md:pt-24">
          <Crm />
        </div>
        <div className="border-t border-line pt-16 md:pt-24">
          <LiquiStock />
        </div>
      </div>
    </Section>
  )
}
