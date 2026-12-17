/**
 * Server-side `<head>` injection for the SPA fallback.
 *
 * ## Why the server, and not `Shell`
 *
 * The client already sets `document.lang` and `document.title` per route
 * (`src/App.tsx`), but a meta tag updated after hydration is invisible to the
 * consumers that matter: a crawler and a link-preview bot read the HTML the server
 * sends. This module rewrites that HTML per request, per locale, so every URL the
 * site serves carries its own title, description, canonical, `hreflang` alternates,
 * Open Graph / Twitter card and schema.org JSON-LD.
 *
 * ## One code path
 *
 * The fallback in `app.ts` is the *only* place a shell is sent (`express.static`
 * runs with `index: false`), so injecting here covers `/`, `/en` and every deep
 * link. Development is different — Vite serves the template directly on :5173 and
 * no injection runs there — which is accepted: crawlers see production.
 *
 * ## What the JSON-LD deliberately omits
 *
 * The `Organization` node carries no `vatID` and no `telephone`: both values in
 * `content/site.ts` are flagged placeholders, and JSON-LD is machine-readable —
 * a placeholder tax number there is not "obviously a placeholder" the way it is in
 * prose, it is a fact a crawler will happily index. The `Product` node carries no
 * `offers`: every price on this site is quote-only, and a structured-data price
 * would be a fabricated number attached to a machine-readable object.
 */

import { mcpUpstream } from '../content/mcp.ts'
import { site } from '../content/site.ts'
import { vlsiStudio } from '../content/vlsi-studio.ts'
import { localeBundle } from '../locales/index.ts'
import { absoluteUrl, headMeta, localeFromPathname, pagePath, type PageHead } from '../shared/page-meta.ts'
import type { Locale } from '../shared/i18n.ts'

/**
 * One page's meta, plus the node JSON-LD appends to the graph.
 *
 * The title and description come from the SHARED per-route table
 * (`shared/page-meta.ts`) — the same mapping the client's shell applies after
 * hydration, so a page's title cannot change between the served HTML and the
 * mounted document. This function exists for what the client does NOT know:
 * Open Graph type and the JSON-LD nodes.
 *
 * `null` for the slug lookups means "some other route" and the caller falls
 * back to site defaults — a deep link to a slug that was removed still gets a
 * correct (if generic) head rather than a broken shell.
 */
function pageMeta(
  pathname: string,
  locale: Locale,
): { title: string; description: string; ogType: 'website' | 'article'; jsonLd: Array<Record<string, unknown>> } {
  const strings = localeBundle(locale)
  const head: PageHead = headMeta(pathname, locale)
  const ogType: 'website' | 'article' = head.kind === 'mcp' || head.kind === 'article' ? 'article' : 'website'

  // The /mcp page: dedicated meta, SoftwareSourceCode + TechArticle JSON-LD,
  // and its own og card. The upstream project (vs34/EDA_MCP, MIT) is credited
  // on the page and in the structured data's authorship note — schema.org's
  // SoftwareSourceCode `author` would be the upstream maintainer, so the site
  // stays out of that field and links instead.
  if (head.kind === 'mcp') {
    const s = strings.mcp
    return {
      title: head.title,
      description: head.description,
      ogType,
      jsonLd: [
        {
          '@type': 'SoftwareSourceCode',
          name: mcpUpstream.name,
          url: mcpUpstream.repo,
          codeRepository: mcpUpstream.repo,
          license: 'https://opensource.org/licenses/MIT',
          programmingLanguage: 'Python',
        },
        {
          '@type': 'TechArticle',
          headline: s.metaTitle,
          description: s.metaDescription,
          inLanguage: locale,
          author: { '@type': 'Organization', name: site.name },
          publisher: { '@type': 'Organization', name: site.name },
        },
      ],
    }
  }

  // The one external, non-calculator entry under /hesaplayicilar. Meta comes
  // from the tool record; the WebApplication node stays factual — name and the
  // version observed on the tool's own page. No `url`: the app's origin is
  // engineering (the frame's src), not published metadata. No author, no
  // ratings, no offers: those would be claims this repo cannot source.
  if (head.kind === 'vlsi-studio') {
    return {
      title: head.title,
      description: head.description,
      ogType,
      jsonLd: [
        {
          '@type': 'WebApplication',
          name: vlsiStudio.name,
          applicationCategory: 'DesignApplication',
          operatingSystem: 'Web',
          softwareVersion: vlsiStudio.version,
        },
      ],
    }
  }

  // A slug whose record was removed falls through to the site defaults below:
  // coreFor returns null and every deep link still gets a correct head.
  if (head.kind === 'core' && head.core) {
    return {
      title: head.title,
      description: head.description,
      ogType,
      jsonLd: [
        {
          '@type': 'Product',
          name: head.core.name,
          description: head.description,
          category: head.core.family,
          manufacturer: { '@type': 'Organization', name: site.name },
          brand: { '@type': 'Organization', name: site.name },
        },
      ],
    }
  }

  if (head.kind === 'article' && head.article) {
    return {
      title: head.title,
      description: head.description,
      ogType,
      jsonLd: [
        {
          '@type': 'Article',
          headline: head.article.title[locale],
          description: head.article.standfirst[locale],
          datePublished: head.article.date,
          inLanguage: locale,
          author: { '@type': 'Organization', name: site.name },
          publisher: { '@type': 'Organization', name: site.name },
        },
      ],
    }
  }

  // The 'home' and 'site' kinds (and the not-found kind, which still serves
  // the shell with a 404 status): site-default meta, no JSON-LD nodes.
  return { title: head.title, description: head.description, ogType, jsonLd: [] }
}

function escapeAttr(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
}

/** JSON inside a `<script>` tag: JSON.stringify plus the `</script>` breakout guard. */
function jsonForScript(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c')
}

/**
 * The `@graph` every page gets. The Organization/WebSite nodes are stable site
 * facts; `pageMeta` may append a Product or Article node scoped to that page.
 */
function schemaGraph(locale: Locale, nodes: Array<Record<string, unknown>>) {
  const strings = localeBundle(locale)
  return [
    {
      '@type': 'Organization',
      '@id': `${site.url}/#organization`,
      name: site.name,
      legalName: site.legalName,
      url: site.url,
      foundingDate: String(site.founded),
      email: site.contact.email,
      address: { '@type': 'PostalAddress', addressCountry: 'TR' },
    },
    {
      '@type': 'WebSite',
      '@id': `${site.url}/#website`,
      url: site.url,
      name: `${strings.meta.siteName} — ${strings.meta.tagline}`,
      inLanguage: locale,
      publisher: { '@id': `${site.url}/#organization` },
    },
    ...nodes,
  ]
}

/**
 * Rewrites the built shell for one request.
 *
 * The template's `<title>`, description and `hreflang` links are the Turkish
 * defaults; every one is replaced, not appended to, so a crawler never sees two
 * competing claims about the same document. The OG/Twitter/JSON-LD block has no
 * template counterpart and is inserted before `</head>`.
 *
 * `css`, when given, is the built stylesheet's content: the fallback inlines it
 * over the `<link>` tag, so its bytes stop being the one render-blocking request
 * (see the notes in `app.ts`).
 */
export function renderHead(pathname: string, html: string, css: string | null = null): string {
  const locale = localeFromPathname(pathname)
  const strings = localeBundle(locale)
  const { title, description, ogType, jsonLd } = pageMeta(pathname, locale)
  const canonical = absoluteUrl(pathname)
  const p = pagePath(pathname)
  const trUrl = site.url + (/^\/$/.test(p) ? '/' : p)
  const enUrl = site.url + (/^\/$/.test(p) ? '/en/' : '/en' + p)
  // /mcp ships its own card; every other route shares the site's.
  const image = `${site.url}/og/${p === '/mcp' ? 'mcp-og.png' : 'ciptasarim-og.png'}`

  const alternates = [
    `<link rel="alternate" hreflang="tr" href="${trUrl}" />`,
    `<link rel="alternate" hreflang="en" href="${enUrl}" />`,
    `<link rel="alternate" hreflang="x-default" href="${trUrl}" />`,
  ].join('\n    ')

  const og = [
    `<meta property="og:site_name" content="${escapeAttr(site.name)}" />`,
    `<meta property="og:type" content="${ogType}" />`,
    `<meta property="og:title" content="${escapeAttr(title)}" />`,
    `<meta property="og:description" content="${escapeAttr(description)}" />`,
    `<meta property="og:url" content="${escapeAttr(canonical)}" />`,
    `<meta property="og:image" content="${escapeAttr(image)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${escapeAttr(site.name)} — ${escapeAttr(strings.meta.tagline)}" />`,
    `<meta property="og:locale" content="${locale === 'tr' ? 'tr_TR' : 'en_US'}" />`,
    `<meta property="og:locale:alternate" content="${locale === 'tr' ? 'en_US' : 'tr_TR'}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeAttr(title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(description)}" />`,
    `<meta name="twitter:image" content="${escapeAttr(image)}" />`,
  ].join('\n    ')

  const canonicalLink = `<link rel="canonical" href="${escapeAttr(canonical)}" />`
  const jsonLdScript = `<script type="application/ld+json">\n    ${jsonForScript({
    '@context': 'https://schema.org',
    '@graph': schemaGraph(locale, jsonLd),
  })}\n  </script>`

  const cssInline = css === null
    ? null
    : `<style>${css.replace(/<\/style/gi, '<\\/style')}</style>`

  let out = html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(title)}</title>`)
    // The template writes the description as a three-line tag (commented
    // meta, then name/content on their own lines); the historical one-line
    // regex never matched, so every page silently served the site-default
    // description. This pattern accepts layout whitespace, and the
    // function-form replacement keeps an author's `$&` from being read as a
    // regex-substitution token.
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
      () => `<meta name="description" content="${escapeAttr(description)}" />`,
    )
    .replace(
      /(?:[ \t]*<link rel="alternate" hreflang="[^"]*" href="[^"]*" \/>[ \t]*\n)+/,
      () => `    ${alternates}\n\n`,
    )
    // The hero's poster is the home page's LCP element and arrives only after
    // React mounts otherwise; a preload hint lets discovery start at parse time,
    // which is what the Lighthouse run showed as that element's Load Delay.
    .replace(
      '</head>',
      `  ${canonicalLink}\n${/^\/$/.test(p) ? '    <link rel="preload" as="image" href="/media/home/hero-poster.webp" fetchpriority="high" />\n' : ''}    ${og}\n    ${jsonLdScript}\n  </head>`,
    )
  if (cssInline !== null) {
    out = out.replace(/<link rel="stylesheet" crossorigin href="[^"]+\.css"[^>]*>/, () => cssInline)
  }
  return out
}
