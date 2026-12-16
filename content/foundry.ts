/**
 * The foundry-partner strip on the home page (between the process-node table
 * teaser and the FAQ). Three partners of the open-silicon ecosystem this
 * catalogue's delivery path runs against, each linked to its own site.
 *
 * ## Provenance
 *
 * The set of partners, their names and their URLs were supplied by the owner
 * on 2026-12-16 together with the logo image the assets in `public/foundry/`
 * were cropped from — except TSMC, whose owner-given URL resolved to
 * https://www.tsmc.com/, whose official logo was fetched from the site's own
 * `/themes/custom/bootstrap_sass/images/logo.png` that day (transparent PNG,
 * dark-red wordmark over the wafer map). The logos live in
 * `public/foundry/*.png` (white-plate crops, served through Vite's public-dir
 * copy — no new build step, so the Dockerfile COPY set is unaffected). Like
 * VLSI Studio's, the partner names are identifiers: they are never translated.
 *
 * What this section does NOT claim: no PDK name is attached to any core here,
 * no shuttle/node commitment is stated, and no partner relationship is
 * described beyond the section's own body copy. Provenance discipline is the
 * provenance layer's job (`shared/types.ts`): a core's foundry/PDK reference
 * stays `null` until it confirms out at quote time.
 */

import type { T } from '../shared/types.ts'

export type FoundryPartner = {
  /** Identifier, never translated. */
  name: string
  /** The partner's own site — the strip's outward link. */
  url: string
  /** The cropped logo in `public/foundry/`. */
  logo: string
  /** Alt text, both languages required (same rule as `uncharacterised.reason`). */
  alt: T
}

export const foundryPartners: FoundryPartner[] = [
  {
    name: 'IHP Microelectronics',
    url: 'https://www.ihp-microelectronics.com/',
    logo: '/foundry/ihp.png',
    alt: { tr: 'IHP Mikroelektronik logosu', en: 'IHP Microelectronics logo' },
  },
  {
    name: 'TinyTapeout',
    url: 'https://tinytapeout.com/',
    logo: '/foundry/tinytapeout.png',
    alt: { tr: 'TinyTapeout logosu', en: 'TinyTapeout logo' },
  },
  {
    name: 'TSMC',
    url: 'https://www.tsmc.com/',
    logo: '/foundry/tsmc.png',
    alt: { tr: 'TSMC logosu', en: 'TSMC logo' },
  },
  {
    name: 'ChipFoundry',
    url: 'https://chipfoundry.io/',
    logo: '/foundry/chipfoundry.png',
    alt: { tr: 'ChipFoundry logosu', en: 'ChipFoundry logo' },
  },
]
