/*
 * The home page, in three movements: the video hero (ported from the standalone
 * demo), then the site's argument — that every number here is labelled with
 * where it came from — shown as a legend, as featured cores whose figures wear
 * their badges, and as the calculators and process table that put the
 * discipline to work.
 *
 * All data comes from `content/` directly, as the reference home did: the home
 * page is the one place a compile-time read of the catalogue beats an API call,
 * because it must never flash a loading state on a first visit, and the data it
 * shows is the same array every other page reads.
 */

import { LocaleLink, useSite } from '../lib/site.tsx'
import { VideoHero } from '../components/VideoHero.tsx'
import { Reveal } from '../components/Reveal.tsx'
import { Architecture } from '../components/Architecture.tsx'
import { Demos } from '../components/Demos.tsx'
import { WaferScene } from '../components/WaferScene.tsx'
import { McpTeaser } from './McpPage.tsx'
import { Container, Eyebrow, Heading, Prose, Section, InvertedSection, Stat, ButtonLink, ExternalButtonLink } from '../components/ui.tsx'
import { vlsiStudio } from '../../content/vlsi-studio.ts'
import { foundryPartners } from '../../content/foundry.ts'
import { FigureBadge, figureColor, figureValue, FigureGap, BASIS_FIGURES } from '../components/figure.tsx'
import { CoreImage } from '../components/CoreImage.tsx'
import { cores } from '../../content/cores.ts'
import { tools } from '../../content/tools.ts'
import { processes } from '../../content/processes.ts'
import { faqs } from '../../content/faqs.ts'
import { entryPriceFrom } from '../../shared/pricing.ts'
import { formatCurrency } from '../../shared/i18n.ts'
import { CORE_KINDS, type Core } from '../../shared/types.ts'

const FEATURED_SLUGS = ['uart-fifo', 'sram-16x512', 'sd-adc-12'] as const

export function Home() {
  const { strings, locale, t } = useSite()
  const home = strings.home

  const featured = FEATURED_SLUGS.map((slug) => cores.find((core) => core.slug === slug)).filter(
    (core): core is Core => core != null,
  )

  const stats = [
    { value: String(cores.length), label: home.statsCores },
    { value: String(processes.length), label: home.statsNodes },
    { value: String(CORE_KINDS.length), label: home.statsKinds },
  ]

  const legend = [
    { key: 'measured' as const, body: strings.basis.measuredLong, tone: 'fig-measured' },
    { key: 'modelled' as const, body: strings.basis.modelledLong, tone: 'fig-modelled' },
    { key: 'uncharacterised' as const, body: strings.basis.uncharacterisedLong, tone: 'fig-uncharacterised' },
  ]

  /**
   * The legend badge, built per basis via `BASIS_FIGURES` — value-less figures
   * that exist to carry the badge the legend is explaining.
   */
  const badges = {
    measured: <FigureBadge figure={BASIS_FIGURES.measured} />,
    modelled: <FigureBadge figure={BASIS_FIGURES.modelled} />,
    uncharacterised: <FigureBadge figure={BASIS_FIGURES.uncharacterised} />,
  }

  return (
    <article>
      {/* The hero fills the first viewport; the rest of the page scrolls under it. */}
      <div className="relative h-dvh overflow-hidden bg-ink">
        <VideoHero
          title={home.heroTitle}
          body={home.heroBody}
          hint={home.heroHint}
          ctas={[
            { label: home.heroMcp, to: '/mcp' },
            { label: home.browseCores, to: '/cekirdekler' },
          ]}
        />
      </div>

      {/* The EDA_MCP teaser — the addendum's centerpiece claim, stated as its
          proof points and linked to the dedicated page; the catalogue follows. */}
      <McpTeaser />

      {/* Independent benchmark — one outward strip beside the agent story
          above (2026-12-17 owner request): a third-party leaderboard ranking
          AI agents on analog/mixed-signal design tasks. Plain external <a>
          with noreferrer; the board's live scores are deliberately NOT
          imported — the strip names and describes it, it never quotes a
          moving table this site cannot vouch for. The board name is an
          identifier and stays untranslated (same rule as VLSI Studio). */}
      <Section id="kiyas" className="pt-0 scroll-mt-16">
        <Container>
          <Reveal>
            <div className="flex flex-col gap-6 border border-line bg-paper p-6 md:flex-row md:items-center md:justify-between md:gap-8">
              <div className="max-w-[34rem]">
                <Eyebrow>{home.benchEyebrow}</Eyebrow>
                <p className="mt-3 font-mono text-[15px] font-semibold tracking-wide text-ink">
                  Analog Design Bench
                </p>
                <Prose className="mt-2 text-[14px]">{home.benchBody}</Prose>
                <p className="mt-2 font-mono text-[12px] text-mist">analog-design-bench.tokenzhang.com</p>
              </div>
              <div className="shrink-0 md:self-center">
                <ExternalButtonLink href="https://analog-design-bench.tokenzhang.com/" variant="secondary">
                  {home.benchVisit}
                </ExternalButtonLink>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* VLSI Studio — the one external tool, spotlighted beside the agent
          story. The capability list is the tool's own jargon as identifiers;
          it is never translated, the same rule the /mcp page's tool names
          follow. The intro copy lives HERE, not on the studio page, which the
          owner chose to keep silent (2026-11-27). */}
      <Section id="vlsi-studio" className="scroll-mt-16">
        <Container>
          <Reveal>
            <Eyebrow>{strings.tools.externalTool}</Eyebrow>
            <div className="mt-4 flex flex-col gap-8 lg:flex-row lg:items-start">
              <div className="max-w-[34rem]">
                <Heading as="h2">VLSI Studio</Heading>
                <Prose className="mt-4">{home.studioBody}</Prose>
                <div className="mt-6 flex flex-wrap gap-3">
                  <ButtonLink to="/hesaplayicilar/vlsi-studio">{strings.tools.viewStudio}</ButtonLink>
                </div>
              </div>
              <div className="min-w-0 flex-1 border border-line bg-paper p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-mist">
                  {strings.tools.embedded} · v{vlsiStudio.version}
                </p>
                <ul className="mt-3 divide-y divide-line">
                  {['CMOS Layout', 'Schematic', 'RTL→GDS', 'DRC / Sign-off', 'LVS', 'SPICE'].map((capability) => (
                    <li key={capability} className="py-3 font-mono text-[13px] uppercase tracking-[0.14em] text-ink">
                      {capability}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* A strip of the three counts that describe the catalogue. */}
      <Container className="py-16 md:py-20">
        <div className="grid gap-10 border-y border-line py-10 sm:grid-cols-3">
          {stats.map((stat) => (
            <Stat key={stat.label} value={stat.value} label={stat.label} />
          ))}
        </div>
      </Container>

      {/* Vision: the reference's manifesto-plus-principles block, paired
          with the interactive die scene, all resting on the provenance
          discipline rather than an agent story. */}
      <Section id="vizyon" className="scroll-mt-16">
        <Container>
          <div className="grid items-start gap-14 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <div>
                <Eyebrow>{home.visionEyebrow}</Eyebrow>
                <p className="mt-6 text-[clamp(1.7rem,3.4vw,2.6rem)] font-light leading-[1.22] tracking-[-0.01em] text-ink">
                  {home.visionStatement}
                </p>
                <p className="mt-4 text-[clamp(1.7rem,3.4vw,2.6rem)] font-light leading-[1.22] tracking-[-0.01em] text-mist">
                  {home.visionClause}
                </p>

                {/* The four principles, numbered like the reference's cards;
                    the reveal staggers one row behind the last. */}
                <div className="mt-12">
                  {[
                    home.principles.source,
                    home.principles.gap,
                    home.principles.pdk,
                    home.principles.price,
                  ].map((principle, index) => (
                    <Reveal key={principle.title} delay={index * 90}>
                      <div className="border-t border-line pt-5 pb-7">
                        <p aria-hidden className="font-mono text-[12px] text-gold">
                          {String(index + 1).padStart(2, '0')}
                        </p>
                        <p className="mt-2 text-[17px] font-medium leading-snug text-ink">{principle.title}</p>
                        <Prose className="mt-2 text-[13px] leading-[1.7]">{principle.body}</Prose>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* The interactive die. Pointer motion only — a keyboard reader
                is not penalised for skipping decorative movement. */}
            <Reveal delay={150}>
              <WaferScene />
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* The provenance legend: the site's central discipline, stated once. */}
      <Section className="bg-stage">
        <Container width="narrow">
          <Eyebrow>{strings.basis.legendTitle}</Eyebrow>
          <Heading className="mt-4">{home.provenanceTitle}</Heading>
          <Prose className="mt-6">{home.provenanceBody}</Prose>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {legend.map((entry) => (
              <div key={entry.key} className="border border-line bg-paper p-6">
                {badges[entry.key]}
                <p className={`mt-4 font-mono text-[13px] leading-relaxed text-pretty ${entry.tone}`}>{entry.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Architecture: the spec-to-delivery line the reference site draws for
          its agent stack, redrawn for the chain a buy travels here. */}
      <Section id="mimari" className="scroll-mt-16">
        <Reveal>
          <Container>
            <Eyebrow>{home.archEyebrow}</Eyebrow>
            <Heading className="mt-4">{home.archTitle}</Heading>
            <Prose className="mt-6">{home.archBody}</Prose>
            <div className="mt-14">
              <Architecture />
            </div>
          </Container>
        </Reveal>
      </Section>

      {/* Featured cores — one per kind, each led by its first authored figure. */}
      <Section>
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>{strings.nav.cores}</Eyebrow>
              <Heading className="mt-4">{home.featuredTitle}</Heading>
              <Prose className="mt-4">{home.featuredBody}</Prose>
            </div>
            <ButtonLink to="/cekirdekler" variant="secondary">
              {strings.common.viewAll}
            </ButtonLink>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {featured.map((core) => (
              <FeaturedCard key={core.slug} core={core} />
            ))}
          </div>
        </Container>
      </Section>

      {/* Demos: the reference site's "one flow, four runs" rail, replaying
          this site's own flows instead of footage it does not have. */}
      <Section id="tur" className="bg-stage scroll-mt-16">
        <Reveal>
          <Container>
            <Demos />
          </Container>
        </Reveal>
      </Section>

      {/* The calculators, listed so a design engineer can judge the models first. */}
      <InvertedSection>
        <Container>
          <Eyebrow>{strings.nav.tools}</Eyebrow>
          <Heading className="mt-4">{home.toolsTitle}</Heading>
          <Prose className="mt-6 text-paper/80">{home.toolsBody}</Prose>
          <div className="mt-12 grid gap-px bg-paper/10 md:grid-cols-2">
            {tools.map((tool) => (
              <LocaleLink
                key={tool.id}
                to={`/hesaplayicilar/${tool.slug}`}
                className="group bg-ink p-6 transition-colors hover:bg-ink-soft"
              >
                <p className="font-mono text-[13px] tracking-wide text-paper">{t(tool.title)}</p>
                <p className="mt-2 max-w-[60ch] text-pretty text-[13px] leading-relaxed text-paper/75">{t(tool.summary)}</p>
              </LocaleLink>
            ))}
          </div>
        </Container>
      </InvertedSection>

      {/* The process table, teasered with three nodes including at least one gap. */}
      <Section>
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>{strings.nav.process}</Eyebrow>
              <Heading className="mt-4">{home.processTitle}</Heading>
              <Prose className="mt-4">{home.processBody}</Prose>
            </div>
            <ButtonLink to="/teknoloji" variant="secondary">
              {strings.common.viewAll}
            </ButtonLink>
          </div>

          <dl className="mt-12 divide-y divide-line border-y border-line">
            {processes.slice(0, 4).map((process) => (
              <div key={process.node} className="flex items-baseline justify-between gap-6 py-4">
                <dt className="font-mono text-[13px] text-ink tabular">{strings.processNodes[process.node]}</dt>
                <dd>
                  {process.cellArea.basis === 'uncharacterised' ? (
                    <FigureGap figure={process.cellArea} />
                  ) : (
                    <span className={`font-mono text-[13px] tabular ${figureColor(process.cellArea)}`}>
                      {figureValue(process.cellArea, locale)}
                    </span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </Section>

      {/* Foundry partners — the delivery path's ecosystem, each partner a
          plain outward link with its own logo plate. The names are
          identifiers, never translated (content/foundry.ts). */}
      <Section id="ortaklar" className="scroll-mt-16">
        <Container>
          <Reveal>
            <Eyebrow>{home.foundryEyebrow}</Eyebrow>
            <Heading className="mt-4">{home.foundryTitle}</Heading>
            <Prose className="mt-6">{home.foundryBody}</Prose>
            <div className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
              {foundryPartners.map((partner) => (
                <a
                  key={partner.name}
                  href={partner.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-col bg-paper transition-colors hover:bg-stage"
                >
                  <div className="flex h-28 items-center justify-center bg-white p-6">
                    <img
                      src={partner.logo}
                      alt={t(partner.alt)}
                      className="max-h-full w-auto object-contain"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex flex-1 items-center justify-between gap-4 p-5">
                    <div>
                      <p className="font-mono text-[14px] font-semibold tracking-wide text-ink">{partner.name}</p>
                      <p className="mt-1 text-[12px] text-mist">{new URL(partner.url).hostname}</p>
                    </div>
                    <span
                      aria-hidden
                      className="text-[14px] text-gold transition-transform duration-200 group-hover:translate-x-0.5"
                    >
                      ↗
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* FAQ teaser. */}
      <Section className="bg-stage">
        <Container width="narrow">
          <Eyebrow>{strings.nav.faq}</Eyebrow>
          <Heading className="mt-4">{home.faqTitle}</Heading>
          <div className="mt-10 divide-y divide-line border-y border-line">
            {faqs.slice(0, 4).map((faq) => (
              <details key={faq.question.tr} className="group py-4">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-[15px] font-medium text-ink marker:hidden">
                  {t(faq.question)}
                  <span aria-hidden className="mt-1 shrink-0 text-gold transition-transform duration-200 group-open:rotate-90">
                    ›
                  </span>
                </summary>
                <Prose className="mt-3">{t(faq.answer)}</Prose>
              </details>
            ))}
          </div>
          <div className="mt-8">
            <ButtonLink to="/sss" variant="secondary">
              {strings.common.viewAll}
            </ButtonLink>
          </div>
        </Container>
      </Section>
    </article>
  )
}

/** One featured core card: image slot, kind, summary and lead figure. */
function FeaturedCard({ core }: { core: Core }) {
  const { strings, t, locale } = useSite()
  const kinds = strings.coreKinds
  const price = entryPriceFrom([core])

  return (
    <LocaleLink to={`/cekirdekler/${core.slug}`} className="group block border border-line bg-paper transition-colors hover:border-gold/50">
      <div className="aspect-[16/9] overflow-hidden border-b border-line bg-stage">
        <CoreImage core={core} className="h-full w-full object-cover" />
      </div>
      <div className="p-6">
        <p className="eyebrow">{kinds[core.kind]}</p>
        <p className="mt-3 font-mono text-[15px] font-semibold text-ink">{core.name}</p>
        <Prose className="mt-3 text-[14px]">{t(core.summary)}</Prose>
        <div className="mt-5 flex items-center justify-between gap-4">
          {price !== null ? (
            <span className="font-mono text-[13px] tabular text-ink">{formatCurrency(price, locale)}</span>
          ) : (
            <span className="text-[12px] text-mist">{strings.licences.quoteOnly}</span>
          )}
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-flare">
            {strings.common.learnMore}
          </span>
        </div>
      </div>
    </LocaleLink>
  )
}