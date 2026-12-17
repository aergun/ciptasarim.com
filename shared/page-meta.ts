/**
 * One route table for `<head>` facts: title, description (and kind, so the
 * server can attach its JSON-LD), served from both surfaces that care.
 *
 * ## Why a shared module, not two formulas
 *
 * The server already rewrote every page's `<head>` per route
 * (`server/head.ts`), but the React shell was *overwriting* that title on
 * every route render with the site default (`src/App.tsx`): the raw HTML was
 * right and the browser tab was wrong — tabs, bookmarks and Google's
 * rendered-JS index all ended on the same generic title. The client and the
 * server now read the SAME mapping, so a route's title cannot drift between
 * the HTML a crawler sees and the document a browser holds.
 *
 * The static pages' titles/descriptions reuse each page's own header copy
 * (`strings.<page>.title`/`subtitle`) rather than a second authored set — a
 * page's head and its PageHeader say the same thing. Legal-page titles mirror
 * `Legal.tsx`'s `HEADINGS` map by hand (that file cannot be imported here
 * without pulling its React components into the server); keep them in step.
 */

import { articleBySlug } from '../content/articles.ts'
import { coreFor } from '../content/cores.ts'
import { toolForSlug } from '../content/tools.ts'
import { site } from '../content/site.ts'
import { vlsiStudio } from '../content/vlsi-studio.ts'
import { localeBundle } from '../locales/index.ts'
import type { Article, Core, Tool } from './types.ts'
import type { Locale } from './i18n.ts'

export type HeadKind = 'home' | 'mcp' | 'vlsi-studio' | 'core' | 'article' | 'site' | 'not-found'

export type PageHead = {
  kind: HeadKind
  title: string
  description: string
  /** Set when `kind === 'core'` — the record the server's Product node is built from. */
  core?: Core
  /** Set when `kind === 'article'` — the record the server's Article node is built from. */
  article?: Article
  /** Set when `kind === 'vlsi-studio'` — the tool the server’s WebApplication node names. */
  tool?: Tool
}

/** `tr` unless the pathname is `/en` or starts with `/en/` — the router's own rule. */
export function localeFromPathname(pathname: string): Locale {
  return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'tr'
}

/** The pathname with the locale prefix stripped: `/en/cekirdekler` → `/cekirdekler`. */
export function pagePath(pathname: string): string {
  const locale = localeFromPathname(pathname)
  let p = locale === 'en' ? pathname.slice('/en'.length) : pathname
  if (!p.startsWith('/')) p = '/' + p
  return p
}

/** The page's locale-prefixed absolute URL — what a canonical is allowed to claim. */
export function absoluteUrl(pathname: string): string {
  const locale = localeFromPathname(pathname)
  const p = pagePath(pathname)
  const withPrefix = locale === 'en' ? (/^\/$/.test(p) ? '/en/' : '/en' + p) : p
  return site.url + withPrefix
}

/** The both-locale URLs of one page — the `hreflang` alternates' values. */
export function alternateUrls(p: string): { tr: string; en: string } {
  return { tr: site.url + (/^\/$/.test(p) ? '/' : p), en: site.url + (/^\/$/.test(p) ? '/en/' : '/en' + p) }
}

/**
 * Titles of the four legal routes. Mirrors `Legal.tsx`'s HEADINGS map —
 * that map lives beside the page's clause texts and must stay the authority;
 * this copy exists only so the shared head module can name those routes.
 */
const LEGAL_TITLES: Record<string, { tr: string; en: string }> = {
  '/gizlilik': { tr: 'Gizlilik', en: 'Privacy' },
  '/sartlar': { tr: 'Satış şartları', en: 'Terms of sale' },
  '/fikri-mulkiyet': { tr: 'Fikri mülkiyet', en: 'Intellectual property' },
  '/lisanslar/sartlar': { tr: 'Lisans şartları', en: 'Licence terms' },
}

/** A percent-decoded path segment; a malformed encoding is a miss, not a throw. */
function decode(segment: string): string | null {
  try {
    return decodeURIComponent(segment)
  } catch {
    return null
  }
}

export function headMeta(pathname: string, localeOverride?: Locale): PageHead {
  const locale = localeOverride ?? localeFromPathname(pathname)
  const strings = localeBundle(locale)
  const siteName = strings.meta.siteName
  const siteTitle = `${siteName} — ${strings.meta.tagline}`
  const siteDesc = strings.meta.description
  const p = pagePath(pathname)

  if (p === '/' || p === '') {
    return { kind: 'home', title: siteTitle, description: siteDesc }
  }

  if (p === '/mcp') {
    return { kind: 'mcp', title: `${strings.mcp.metaTitle} — ${siteName}`, description: strings.mcp.metaDescription }
  }

  if (p === '/hesaplayicilar/vlsi-studio') {
    const tool = toolForSlug('vlsi-studio')
    return {
      kind: 'vlsi-studio',
      title: `${vlsiStudio.meta.title[locale]} — ${siteName}`,
      description: vlsiStudio.meta.description[locale],
      tool: tool ?? undefined,
    }
  }

  const coreMatch = p.match(/^\/cekirdekler\/([^/]+)$/)
  if (coreMatch) {
    const record = coreFor(decode(coreMatch[1] ?? '') ?? '')
    if (record) {
      return { kind: 'core', core: record, title: `${record.name} — ${siteName}`, description: record.summary[locale] }
    }
  }

  const articleMatch = p.match(/^\/yazilar\/([^/]+)$/)
  if (articleMatch) {
    const record = articleBySlug(decode(articleMatch[1] ?? '') ?? '')
    if (record) {
      return {
        kind: 'article',
        article: record,
        title: `${record.title[locale]} — ${siteName}`,
        description: record.standfirst[locale],
      }
    }
  }

  /**
   * Static pages. Each title/description comes from the page's own header
   * strings, so the head and the PageHeader never disagree. Pages without a
   * lede of their own (the legal texts and account routes) carry the site
   * default description; they are utility pages, not crawl targets.
   */
  const staticMeta: Record<string, { title: string; description?: string }> = {
    '/cekirdekler': { title: strings.cores.title, description: strings.cores.subtitle },
    '/cekirdekler/karsilastir': { title: strings.cores.compare, description: strings.cores.compareHint },
    '/hesaplayicilar': { title: strings.tools.title, description: strings.tools.subtitle },
    '/teknoloji': { title: strings.home.processTitle, description: strings.home.processBody },
    '/lisanslar': { title: strings.licences.title, description: strings.licences.subtitle },
    '/fiyatlandirma': { title: strings.pricing.title, description: strings.pricing.subtitle },
    '/sss': { title: strings.faq.title, description: strings.faq.subtitle },
    '/yazilar': { title: strings.articles.title, description: strings.articles.subtitle },
    '/hakkimizda': { title: strings.about.title, description: strings.about.subtitle },
    '/iletisim': { title: strings.contact.title, description: strings.contact.subtitle },
    '/teklif': { title: strings.contact.quoteTitle, description: strings.contact.quoteSubtitle },
    '/hesap/giris': { title: strings.auth.signIn },
    '/hesap/kayit': { title: strings.auth.signUp },
    '/hesap/indirmeler': { title: strings.downloads.title },
    '/sepet': { title: strings.cart.title },
    '/sepet/odeme': { title: strings.checkout.title },
    '/hesap': { title: strings.meta.accountTitle },
  }
  const legal = LEGAL_TITLES[p]
  if (legal) staticMeta[p] = { title: legal[locale] }

  const entry = staticMeta[p]
  if (entry) {
    return {
      kind: 'site',
      title: `${entry.title} — ${siteName}`,
      description: entry.description ?? siteDesc,
    }
  }

  return { kind: 'not-found', title: `${strings.meta.notFoundTitle} — ${siteName}`, description: siteDesc }
}

/**
 * Whether the client router owns this path — the SPA fallback's permission to
 * return a 200. Every unknown path is a real HTTP 404 (it still serves the
 * shell, so a human visitor gets the styled NotFound page while a crawler gets
 * the correct status): an SPA that answers 200 for *anything* poisons the
 * crawl of its own 404s and can surface junk paths in the index.
 */
export function isSpaPath(pathname: string): boolean {
  return headMeta(pathname).kind !== 'not-found'
}
