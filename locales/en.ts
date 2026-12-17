/**
 * English — the mirror of `tr.ts`, and a compile error if it drifts.
 *
 * `Mirror<TrShape>` does two jobs. A key here with no counterpart in `tr` is an
 * excess-property error; a key in `tr` with no counterpart here is a missing-property
 * error. The site cannot ship half translated in either direction, and it cannot ship
 * with a Turkish label rendered in English or the reverse.
 *
 * Note the "direction" of authority: `tr` is the source and `en` is derived from it.
 * That is the opposite of the usual pattern and it is deliberate — Turkish is the
 * primary market here, so Turkish is what gets written first and English is what has
 * to keep up. A translation workflow that requires the secondary language to be
 * authored first inverts the actual priority.
 */

import type { Mirror } from '../shared/i18n.ts'
import type { TrShape } from './tr.ts'

export const en: Mirror<TrShape> = {
  /* ---------------------------------------------------------------- meta */
  meta: {
    siteName: 'Çip Tasarım',
    legalName: 'Çip Tasarım Semiconductor IP',
    tagline: 'Characterised semiconductor IP cores',
    description:
      'RTL, standard-cell macros, analog and mixed-signal solutions, and verification collateral. Licensing, delivery bundles and engineering calculators.',
    /* Mirrors tr.ts — head-module titles for the routes without page copy. */
    notFoundTitle: 'Page not found',
    accountTitle: 'My account',
  },

  /* ----------------------------------------------------------------- nav */
  nav: {
    home: 'Home',
    mcp: 'EDA MCP',
    cores: 'Cores',
    core: 'Core',
    tools: 'Calculators',
    process: 'Process',
    licences: 'Licences',
    pricing: 'Pricing',
    faq: 'FAQ',
    articles: 'Technical notes',
    about: 'About',
    contact: 'Contact',
    request: 'Request a quote',
    account: 'Account',
    cart: 'Cart',
    menu: 'Menu',
    close: 'Close',
    skipToContent: 'Skip to content',
    breadcrumb: 'Breadcrumb',
  },

  /* ------------------------------------------------------------- common */
  common: {
    readMore: 'Read more',
    learnMore: 'Learn more',
    viewAll: 'View all',
    back: 'Back',
    next: 'Next',
    previous: 'Previous',
    loading: 'Loading',
    error: 'Error',
    retry: 'Try again',
    save: 'Save',
    cancel: 'Cancel order',
    cancelAction: 'Cancel',
    confirm: 'Confirm',
    delete: 'Delete',
    edit: 'Edit',
    download: 'Download',
    copy: 'Copy',
    copied: 'Copied',
    share: 'Share',
    search: 'Search',
    searchPlaceholder: 'Search core, family or tag',
    noResults: 'No results found',
    noResultsHint: 'Try a different term, or clear the filters.',
    clearFilters: 'Clear filters',
    filter: 'Filter',
    filters: 'Filters',
    sort: 'Sort',
    showing: 'Showing',
    of: 'of',
    results: 'results',
    all: 'All',
    none: 'None',
    optional: 'optional',
    required: 'required',
    yes: 'Yes',
    no: 'No',
    unknown: 'Unknown',
    from: 'From',
    to: 'To',
    email: 'Email',
    name: 'Name',
    company: 'Company',
    phone: 'Phone',
    message: 'Message',
    submit: 'Submit',
    submitted: 'Submitted',
    close: 'Close',
  },

  /* --------------------------------------------------------------- home */
  home: {
    /*
     * Hero, EDA_MCP-first (addendum). Faithfully derived from the Turkish
     * hero in the tr bundle — see that comment for the confirm-flagged
     * tie-in this copy deliberately avoids.
     */
    heroTitle: 'Agents drive real EDA tools; the *engineer opens* the gates',
    heroBody:
      'EDA_MCP connects local AI IDEs to Cadence Virtuoso, Siemens Eldo and Calibre on a remote Linux cluster. Every step from schematic through DRC, LVS and PEX produces evidence; the critical decisions pass through engineer-approved gates.',
    heroHint: 'Move your cursor',
    heroMcp: 'Explore EDA MCP',
    browseCores: 'Browse cores',
    statsCores: 'Cores',
    statsNodes: 'Process nodes',
    statsKinds: 'IP kinds',
    provenanceTitle: 'Every number carries its provenance',
    provenanceBody:
      'Whether a figure is measured, modelled or uncharacterised is as visible as the figure itself. An unverifiable value is never rounded into place.',
    featuredTitle: 'Featured cores',
    featuredBody: 'The families and cores most often evaluated.',
    toolsTitle: 'Engineering calculators',
    toolsBody: 'Delay, power, area, yield and cost models. The assumptions are written out for each one.',
    processTitle: 'Process node table',
    processBody:
      'A broad range of nodes. Cells that are not characterised are not left blank — they are listed with the reason.',
    /* Mirrors tr.ts — programmes, not agreements. */
    foundryEyebrow: 'Ecosystem',
    foundryTitle: 'Target foundry programmes',
    foundryBody:
      'The foundry programmes the catalogue’s cores target. Each programme keeps its process, PDK and shuttle details current on its own site.',
    /* ---- Independent benchmark strip (third-party). Sourced verbatim from `tr.ts`. */
    benchEyebrow: 'Independent benchmark',
    benchBody:
      'Analog Design Bench is an independent leaderboard ranking AI agents on hours-long analog and mixed-signal circuit-design tasks by Pass@1. The scores are measured on the board’s own terms and must not be mixed with any figure in this catalogue.',
    benchVisit: 'Open the leaderboard',
    faqTitle: 'Frequently asked questions',

    /* ---- Architecture: the spec-to-delivery flow diagram. --------------*/
    archEyebrow: 'Architecture',
    archTitle: 'Spec to delivery',
    archBody:
      'The site’s flow travels one line: your spec lands on a core in the catalogue, the calculators and the characterisation record check every figure against its basis, and the quote and delivery package close the chain. A broken line is the absence of a measurement that has not settled yet — it renders its reason, and is never filled with a guess.',
    archNodes: {
      you: { label: 'You', caption: 'Your spec and inputs' },
      catalogue: { label: 'The catalogue', caption: 'Cores with basis badges' },
      calculators: { label: 'The calculators', caption: 'Eight models, written assumptions' },
      quote: { label: 'Quote', caption: 'Priced by node, tier and package' },
      delivery: { label: 'Delivery', caption: 'Netlist, GDSII, UVM — by package' },
    },
    archRecord: {
      title: 'The characterisation record',
      caption: 'The basis behind every figure.',
    },
    archTable: {
      title: 'The process-node table',
      caption: 'Nodes from 180 nm down to 2 nm; empty cells listed with their reasons.',
    },
    archFoundry: {
      title: 'Foundry + PDK',
      caption: 'A confirmed PDK reference attaches only at quote time.',
    },
    archLoops: {
      audit: {
        title: 'The audit loop',
        caption: 'Before anything ships, every figure’s basis is verified twice: by the scripts and by the compiler.',
      },
      measure: {
        title: 'The measurement loop',
        caption: 'Every quote returns a new measurement into the table; empty cells settle over time.',
      },
    },

    /* ---- Demos: the tabbed run players. -------------------------------*/
    demosEyebrow: 'Demos',
    demosTitle: 'One flow, four runs',
    demosBody:
      'The site’s flow, replayed as four runs: the record, the calculator, the gap and the delivery. Each run pauses at the gate where a decision is needed — approve and continue.',
    demosReplay: 'Replay',
    demosLive: 'Illustrative',

    /* ---- Vision: the manifesto, the principles and the wafer scene. ----*/
    visionEyebrow: 'Vision',
    visionStatement:
      'Semiconductor IP is not sold on guesses. In this catalogue every figure appears with its source: measured, modelled or uncharacterised.',
    visionClause: 'An empty cell is not concealment — it is a statement. Make your decision on your own data.',
    principles: {
      source: {
        title: 'The source is written',
        body: 'Beside every figure sits its basis: measured, modelled or uncharacterised. Two figures with different bases never look the same.',
      },
      gap: {
        title: 'A gap is not a guess',
        body: 'An uncharacterised value is never invented and is never rendered as a blank; the cell writes its reason instead, in both languages. Never 0, never a dash.',
      },
      pdk: {
        title: 'PDKs stay null until confirmed',
        body: 'An unconfirmed foundry or PDK reference is never presented as confirmed; the source field stays null.',
      },
      price: {
        title: 'A price is a decision',
        body: 'A price is written at quote time, per foundry and package. There is no published estimate of one on this site.',
      },
    },
    waferHint: 'Drag to turn',
    waferLegend: { pads: 'Pad ring', rows: 'Standard-cell rows', macro: 'Macro regions', core: 'Core region' },
    waferCaption: 'Not a scaled placement — regions only.',

    /* ---- VLSI Studio teaser: the one external tool, on the home page. ---*/
    studioBody:
      'A browser-based VLSI design studio published by its developer: CMOS IC layout, a schematic composer, the RTL→GDS flow, DRC/sign-off, LVS and SPICE. On this site it runs embedded on its own page, exactly as it is served there.',
  },

  /* -------------------------------------------------------------- cores */
  cores: {
    title: 'Cores',
    subtitle: 'Four kinds of IP, four incompatible specification models.',
    // Mirrors tr.ts cores.pendingNotice — keep the two in lockstep.
    pendingNotice:
      'Every core in this catalogue is still in characterisation: any value without a published measurement is listed as a gap badge that carries its own reason.',
    kind: 'Kind',
    family: 'Family',
    node: 'Process node',
    interface: 'Interface',
    licence: 'Licence',
    count: 'cores',
    compare: 'Compare',
    compareHint: 'Comparison is only meaningful within one kind.',
    compareRequiresKind: 'Select cores of the same kind to compare.',
    compareClear: 'Clear comparison',
    selectForComparison: 'Add to comparison',
    removeFromComparison: 'Remove from comparison',
    maxCompare: 'Up to four cores can be compared.',
    noCores: 'No cores match these filters.',
    ports: 'Ports',
    portCount: 'ports',
    deliverables: 'Delivered files',
    documents: 'Files',
    spec: 'Specifications',
    specByNode: 'By node',
    relatedNodes: 'Other nodes',
    pdk: 'PDK reference',
    pdkUnconfirmed: 'PDK revision unconfirmed',
    standard: 'Standard',
    notOfferedAtNode: 'Not offered at this node',
    noDocuments: 'No files are delivered under this licence.',
    licenceIncludes: 'Included in the licence',
    licenceExcludes: 'Not included in the licence',
    requestQuote: 'Request a quote for this core',
    enquiry: 'Enquiry',
  },

  /* -------------------------------------------------------- spec fields */
  /** See the comment on `specFields` in `locales/tr.ts`. */
  specFields: {
    gateEquivalents: 'Gate equivalents',
    maxFrequency: 'Max. frequency',
    power: 'Power',
    density: 'Density',
    macroArea: 'Macro area',
    enob: 'ENOB',
    sndr: 'SNDR',
    sampleRate: 'Sample rate',
    assertions: 'Assertions',
    coverage: 'Coverage',
    inputRange: 'Input range',
  },

  /* ------------------------------------------------- process columns */
  /** See the comment on `processColumns` in `locales/tr.ts`. */
  processColumns: {
    cellArea: 'Cell area (µm²/GE)',
    defectDensity: 'Defect density (cm⁻²)',
    metalLayers: 'Metal layers',
    vdd: 'Nominal supply',
    leakage: 'Leakage / µm',
    bondPitch: 'Bond pitch',
    source: 'Source',
  },

  /* -------------------------------------------------------------- basis */
  basis: {
    measured: 'Measured',
    modelled: 'Modelled',
    uncharacterised: 'Not characterised',
    measuredLong: 'Measured on characterised silicon',
    modelledLong: 'Computed from the stated model',
    uncharacterisedLong: 'Not characterised — not estimated',
    source: 'Source',
    noSource: 'No source',
    conditions: 'Conditions',
    model: 'Model',
    reason: 'Reason',
    conditionsUnknown: 'No conditions stated',
    legendTitle: 'Where these numbers come from',
    legendBody:
      'Every engineering figure on this site is in one of three states, and the state is written next to the number.',
    basisNote: 'Colour coding is a secondary cue only; every figure states its state in text.',
  },

  /* ----------------------------------------------------------- licences */
  licences: {
    title: 'Licence tiers',
    subtitle: 'Delivery scope, usage rights and restrictions.',
    includes: 'Included',
    excludes: 'Not included',
    rights: 'Rights',
    restrictions: 'Restrictions',
    seats: 'Concurrent seats',
    unlimited: 'Unlimited',
    tapeouts: 'Tapeout rights',
    tapeoutUnlimited: 'Unlimited tapeouts',
    perCore: 'per core',
    tier: 'Tier',
    buyNow: 'Buy now',
    getQuote: 'Get a quote',
    quoteOnly: 'On quote',
    taxNotice:
      'Prices exclude VAT. The VAT treatment of an exported licence cannot be expressed as a standard table, because Türkiye is in the EU customs union but is not an EU VAT member.',
    taxNoticeShort: 'Excl. VAT',
    compareTiers: 'Compare the tiers',
  },

  /* ----------------------------------------------------------- pricing */
  /** See the comment on `pricing` in `locales/tr.ts`. */
  pricing: {
    title: 'Pricing',
    subtitle: 'The tier and bundle structure is defined; core prices are on quote.',
    intro:
      'On this site a price is a written commercial decision, not a number anyone derived. That is why no core carries a pre-written price: the price is fixed at quote time, against the foundry and PDK revision, and the delivery bundle.',
    tableNote:
      'The core price table is not published yet. Until it is, every core is on quote, at every tier and bundle — not zero, on quote.',
    multiplierNote:
      'The tier multipliers are defined: evaluation ×0.08, production ×1, multi-use ×2.6. The multipliers apply to the table when it is published.',
    core: 'Core',
  },

  /* -------------------------------------------------------------- cart */
  cart: {
    title: 'Cart',
    empty: 'Your cart is empty.',
    emptyHint: 'Choose a core and you will see its licences here.',
    add: 'Add to cart',
    added: 'Added to cart.',
    viewCart: 'Go to cart',
    item: 'Item',
    licence: 'Licence tier',
    unitPrice: 'Unit price',
    subtotal: 'Subtotal',
    total: 'Total',
    remove: 'Remove from cart',
    checkout: 'Checkout',
    continueShopping: 'Continue browsing',
    coreIncludedIn: 'Included in the delivery bundle',
    quantityNote: 'Licences are sold per core; the quantity cannot be changed.',
    emptyCannotCheckout: 'Checkout cannot start while the cart is empty.',
  },

  /* ----------------------------------------------------------- checkout */
  checkout: {
    title: 'Checkout',
    orderSummary: 'Order summary',
    details: 'Contact details',
    account: 'Your account',
    createAccount: 'Create an account',
    haveAccount: 'I have an account',
    guest: 'Continue as a guest',
    mockNotice:
      'This is a test payment provider. No real card details are requested and nothing is charged.',
    payNow: 'Start payment',
    redirecting: 'Redirecting you to the payment provider',
    backToCart: 'Back to cart',
    awaitingPayment: 'Awaiting payment',
    awaitingPaymentBody:
      'Your order has been created. B2B orders are settled by bank transfer against a proforma invoice.',
    paymentConfirmed: 'Payment confirmed',
    paymentConfirmedBody: 'Your order is complete and the delivery files are ready.',
    orderNumber: 'Order no.',
    failed: 'Payment failed',
    failedBody: 'The payment provider declined the transaction. Card details are not stored on this site.',
    tryAgain: 'Try again',
    cancelled: 'Cancelled',
    cancelConfirm:
      'Withdraw this unpaid order? An order that has not been paid cannot be restored.',
    cancelBlocked: 'A paid order cannot be withdrawn here. Contact us to arrange a refund.',
  },

  /* -------------------------------------------------------------- auth */
  auth: {
    signIn: 'Sign in',
    signOut: 'Sign out',
    signUp: 'Create an account',
    email: 'Email',
    password: 'Password',
    passwordHint: 'At least 10 characters.',
    confirmPassword: 'Confirm password',
    passwordMismatch: 'The passwords do not match.',
    invalidCredentials: 'Email or password is incorrect.',
    emailTaken: 'An account with that email already exists.',
    noAccount: 'No account yet?',
    hasAccount: 'Already have an account?',
    welcomeBack: 'Welcome back',
    createAccountIntro: 'Track your orders and delivery files from your account.',
    signInIntro: 'View your orders and download history.',
    orContinueWith: 'or',
  },

  /* ---------------------------------------------------------- downloads */
  downloads: {
    title: 'Downloads',
    empty: 'Nothing to download yet.',
    emptyHint: 'Buy a core licence and its delivery files appear here.',
    order: 'Order',
    date: 'Date',
    files: 'Files',
    downloadAll: 'Download all',
    downloadFile: 'Download',
    downloadMissing: 'This file is not available right now.',
    downloadUnauthorised: 'You are not entitled to this file.',
    notFound: 'File not found.',
    expiresNote: 'Download links do not expire; you keep access for as long as the licence runs.',
  },

  /* ------------------------------------------------------------ contact */
  contact: {
    title: 'Contact',
    subtitle: 'Technical questions, licensing and quote requests.',
    /* Mirrors tr.ts — the /teklif route's own heading and lede. */
    quoteTitle: 'Request a quote',
    quoteSubtitle: 'Name the core, the process node and the delivery bundle; we will reply with a worked quote.',
    intro:
      'Please use the form for licensing and delivery enquiries. The email address is a forwarding address only and receives no automatic reply.',
    requestType: 'Enquiry type',
    requestTypes: {
      quote: 'Quote request',
      licence: 'Licensing question',
      technical: 'Technical question',
      custom: 'Custom core',
      other: 'Other',
    },
    coreOfInterest: 'Core of interest',
    processNode: 'Process node',
    messageLabel: 'Your message',
    messageHint: 'What are you designing, at which node, and by when do you need it?',
    send: 'Send enquiry',
    success: 'Your enquiry has been received.',
    successBody: 'Your reference is below. A technical reply usually takes two working days.',
    reference: 'Reference',
    invalidEmail: 'Enter a valid email address.',
    requiredFields: 'Please fill in the required fields.',
    rateLimited: 'Too many requests. Please wait a moment.',
  },

  /* ------------------------------------------------------------- tools */
  tools: {
    title: 'Engineering calculators',
    subtitle: 'Every model states its assumptions and its limits.',
    selectPrompt: 'Select a model',
    inputs: 'Inputs',
    results: 'Results',
    shareLink: 'Share this link',
    shareCopied: 'Link copied.',
    reset: 'Reset',
    engineeringNotice:
      'These results are computed from a model and are not measurements. Do not base a design decision on them; base a production decision on characterised silicon data.',
    openTool: 'Open calculator',
    invalidInput: 'Inputs are outside the valid range.',
    resultNote: 'Note',
    methodology: 'Method',
    methodologyBody:
      'The model, its sources and the range over which it holds are given below. Change an assumption and the result changes with it.',
    byNode: 'Results by node',
    /* The one external, non-calculator entry under /hesaplayicilar. */
    externalTool: 'External tool',
    embedded: 'Embedded application',
    viewStudio: 'Open the studio page',
    scopeNote: 'Scope',
  },

  /* ------------------------------------------------------------- about */
  about: {
    title: 'About',
    subtitle: 'How are these cores verified?',
    methodTitle: 'Our method',
    methodBody:
      'We say which of three states every number is in: measured, modelled, or not characterised. The third is the most common and is not hidden.',
    noFabrication:
      'A value we have not measured is not invented. The reason is written instead. A customer cannot tell an uncharacterised figure from a zero, which is exactly why it is safer to say so than to guess.',
    calibrationTitle: 'Calibration',
    calibrationBody:
      'The models on this site cannot be checked against characterised silicon of our own. Every cell in the process node table is listed without a source until it has been confirmed.',
    trustTitle: 'Why is so much marked “no data”?',
    trustBody:
      'An IP vendor does not have to fill in every cell to sell. The empty cells exist so a customer can make the buying decision against their own data.',
  },

  /* --------------------------------------------------------------- faq */
  faq: {
    title: 'Frequently asked questions',
    subtitle: 'Licensing, delivery and technical verification.',
    stillHaveQuestions: 'Still have a question?',
    contactUs: 'Get in touch',
    /** Filter-chip labels for the categories in `content/faqs.ts`. */
    categoryNames: {
      licenses: 'Licensing',
      delivery: 'Delivery',
      data: 'Data and provenance',
      payment: 'Payment',
      custom: 'Custom work',
    },
  },

  /* --------------------------------------------------------- goal (panel) */
  goal: {
    eyebrow: 'GOAL layout automation, V2',
    intro:
      'Below, the announcement in full: 34 cells of analog layout, their schematics and half-cell highlights, and the 8-bit SAR ADC plate. The figures the panel shows are the announcement’s own values; our note carries the evaluation.',
    noteLink: 'Read our note for an evaluation',
  },

  /* ----------------------------------------------------------- articles */
  articles: {
    title: 'Technical notes',
    subtitle: 'Notes for design engineers.',
    readTime: 'min read',
    published: 'Published',
    related: 'Related notes',
    back: 'Back to notes',
  },

  /* ------------------------------------------------------------ errors */
  errors: {
    notFound: 'Page not found',
    notFoundBody: 'The page you asked for may have moved, or may never have existed.',
    goHome: 'Back to the home page',
    serverError: 'Server error',
    serverErrorBody: 'Something went wrong. Please try again.',
    unauthorised: 'Not signed in',
    unauthorisedBody: 'You need to sign in to view this content.',
    forbidden: 'Access denied',
  },

  /* ------------------------------------------------------------ footer */
  footer: {
    rights: 'All rights reserved.',
    company: 'Company',
    resources: 'Resources',
    legal: 'Legal',
    privacy: 'Privacy',
    terms: 'Terms',
    licenceTerms: 'Licence terms',
    /** Mirrors tr.ts — was the two-word 'Intellectual property', which read
        as an internal note, not a description. */
    tagline: 'Semiconductor IP cores and EDA automation',
    contactEmail: 'Email',
    madeIn: 'Designed in Türkiye',
  },

  /* ------------------------------------------------------------------- mcp */
  /*
   * The /mcp page's and the home teaser's chrome in English, faithfully
   * derived from the Turkish section in the tr bundle (which holds the
   * confirm-flagged tie-in comment). Key-for-key identical.
   */
  mcp: {
    /* Home teaser */
    teaserEyebrow: 'EDA MCP',
    teaserTitle: 'From schematic to PEX, with evidence for every step',
    teaserBody:
      'EDA_MCP connects local agents — Claude Code, Cursor and the like — to Cadence Virtuoso, Siemens Eldo and Calibre on your remote Linux cluster. It builds the schematic, sizes the devices, exports the netlist, simulates and files the evidence of every verification step. Critical steps pass through engineer-approved gates.',
    teaserCta: 'Open the EDA MCP page',
    proofTitle: 'Proof points',
    proofConditionsLabel: 'Conditions',
    proofSourceLabel: 'Source',

    /* Page lead — section (a) */
    pageEyebrow: 'EDA MCP',
    pageTitle: 'Real EDA tools, engineer-approved gates — EDA_MCP',
    pageLead:
      'EDA_MCP is an open-source control plane that connects local agents speaking the Model Context Protocol (Claude Code, Claude Desktop, Cursor, Windsurf, Antigravity) to Cadence Virtuoso, Siemens Eldo and Siemens Calibre on your remote Linux cluster. The agent drives the closed-loop flow from schematic capture and PDK sizing through Layout XL generation, Calibre DRC/LVS/xRC PEX and post-layout Eldo simulation; every step files its evidence and passes through engineer-approved gates.',
    installLabel: 'Install — one line',
    installNote:
      'Clone the repo, run `pip3 install -r requirements.txt`, and fill the `config/*.template` files with your own SSH sessions. Then:',

    /* Pipeline — section (b) */
    pipelineEyebrow: 'Flow',
    pipelineTitle: 'Closed loop: schematic to post-layout',
    pipelineBody:
      'Six boxes, six tools: each stage produces the evidence the next one consumes. There are no skipped targets — LVS will not run before DRC is clean, and PEX will not run before LVS matches.',

    /* Architecture — section (c) */
    archEyebrow: 'Architecture',
    archTitle: 'Local agent, SSH tunnel, remote cluster',
    archBody:
      'The agent on the local side talks to the FastMCP server; the server drives the remote cluster’s tools over persistent OpenSSH ControlMaster sockets and streamed file transfer. Five modules work over isolated per-tool sessions: workboard mirrors the files into local Git; virtuoso writes SKILL into the `MCP.command` FIFO of an open GUI session; eldo runs the `.cir` decks on an interactive REPL; remote_control serves a persistent csh subshell under `/cadence/cshrc`; report_issue opens the bug reports on GitHub.',
    archLocalTitle: 'Local — developer + AI agent',
    archLocalNote: 'Claude Code, Claude Desktop, Cursor, Windsurf, Antigravity',
    archServerTitle: 'EDA_MCP — FastMCP server',
    archServerNote: 'server.py + 5 modules',
    archSshTitle: 'OpenSSH ControlMaster',
    archSshNote: 'persistent socket, streamed transfer',
    archRemoteTitle: 'Remote Linux cluster',
    archRemoteNote: 'Cadence Virtuoso · Siemens Eldo · Siemens Calibre · PDK',
    archTools: {
      virtuoso: 'Cadence Virtuoso — SKILL FIFO (MCP.command)',
      eldo: 'Siemens Eldo — `eldo -inter` REPL',
      calibre: 'Siemens Calibre — DRC / LVS / xRC PEX',
      pdk: 'Process PDK (README example: cmos065)',
      git: 'Git workspace — WorkBoard sync',
    },

    /* Tool matrix — section (d) */
    matrixEyebrow: 'Tools',
    matrixTitle: 'The capabilities matrix of the five modules',
    matrixBody:
      'Module names and action lists are copied in full from the upstream README; the use-case column is authored in both languages.',
    matrixModuleCol: 'Module',
    matrixActionsCol: 'Actions',
    matrixDescCol: 'What it does',

    /* Guard rails — section (e) */
    guardsEyebrow: 'Guard rails',
    guardsTitle: 'A fast flow is trustworthy because it is auditable',
    guardsBody:
      'The upstream README and dual-track specs put four safety properties beside the speed: write after diff, intent before track, human before merge, guard before run.',

    /* Replay — section (f) */
    replayEyebrow: 'Session replay',
    replayTitle: 'One session; one paused step',
    replayBody:
      'Watch the flow: tool call, evidence, result. The single gate sits at the DRC record — the flow pauses and waits for your call. If you close the gate the agent moves on; both options are legitimate, and none of them is the dishonest one.',
    illustrative: 'ILLUSTRATIVE',
    illustrativeNote:
      'This session is illustrative — written to show how an EDA_MCP session behaves; it is not a real session log from the upstream repo.',

    /* Demo video — section (g) */
    demoEyebrow: 'Demo',
    demoTitle: 'Depletion-load inverter — live run',
    demoBody:
      'The upstream demo record: an agent schematics, sizes and CDL-netlists a depletion-load inverter and simulates it in Eldo — live, inside Cadence Virtuoso and Siemens Eldo sessions.',
    demoSourceLabel: 'Record source',
    demoSource: 'EDA_MCP repo, `doc/media/demo.mp4` (MIT)',
    demoVideoLabel: 'EDA_MCP demo video: depletion-load inverter simulation',

    /* Get started — section (h) */
    getStartedEyebrow: 'Get started',
    getStartedTitle: 'Requirements and client configuration',
    getStartedBody:
      'On the local side, Python 3.10+ and OpenSSH; on the remote side, a Linux cluster with Cadence Virtuoso, Siemens Eldo and Siemens Calibre installed. The PDK comes from your cluster’s licensed installation; the configuration templates are filled for your own cluster.',
    requirementsTitle: 'Requirements',
    requirements: {
      python: 'Python 3.10+',
      ssh: 'OpenSSH client — on the local system',
      cluster: 'A remote Linux with Cadence Virtuoso, Siemens Eldo and Calibre',
    },
    snippetsTitle: 'Client configuration snippets',

    /* CTAs — section (i) */
    githubCta: 'View on GitHub',
    docsCta: 'Read the README',
    talkCta: 'Talk to us',

    /* Trust */
    licenceLabel: 'MIT License',
    upstreamTitle: 'The upstream project',
    noticeTrademarkTitle: 'Trademarks',
    noticePdkTitle: 'PDK data',

    /* The page's own meta, so head.ts never duplicates the strings. */
    metaTitle: 'EDA_MCP — an MCP server for Virtuoso and Eldo',
    metaDescription:
      'An open-source MCP server connecting local AI agents to Cadence Virtuoso, Siemens Eldo and Calibre: a closed-loop flow from schematic through DRC, LVS and PEX, engineer-approved gates, evidence at every step. Search phrases: MCP server for EDA, Virtuoso MCP, Eldo MCP, AI agent analog chip design.',
  },
}

export type EnShape = typeof en

/* -------------------------------------------------------------------------- */
/* Taxonomies                                                                  */
/* -------------------------------------------------------------------------- */

export const coreKinds = {
  'soft-rtl': 'Soft RTL',
  'hard-macro': 'Hard macro',
  analog: 'Analog / mixed-signal',
  verification: 'Verification collateral',
} as const

export const coreKindDescriptions = {
  'soft-rtl': {
    tr: 'Sentezlenebilir RTL kaynağı, zamanlama kısıtlamaları ve doğrulama ortamı. Alan ve frekans, hedef kütüphaneye göre değişir.',
    en: 'Synthesisable RTL source with timing constraints and a verification environment. Area and frequency depend on the target library.',
  },
  'hard-macro': {
    tr: 'Fiziksel olarak karakterize edilmiş, PDK’ya bağlı standart hücre. Alan ve frekans silikondan gelir; taşınabilir bir kapı sayısı yoktur.',
    en: 'Physically characterised, PDK-bound standard cell. Area and frequency come from the silicon; there is no portable gate count.',
  },
  analog: {
    tr: 'Karma sinyal çözüm. Alan ve frekans yerine ENOB, SNDR ve örnekleme hızı karakterize edilir.',
    en: 'Mixed-signal solution. ENOB, SNDR and sample rate are characterised instead of area and frequency.',
  },
  verification: {
    tr: 'Doğrulama ortamı, assertion ve kapsam kolateralı. Fiziksel hiçbir ölçüsü yoktur ve karşılaştırılamaz.',
    en: 'Verification environment, assertions and coverage collateral. It has no physical figures at all and is not comparable.',
  },
} as const

export const licenseTiers = {
  evaluation: 'Evaluation',
  production: 'Production',
  'multi-use': 'Multi-use',
} as const

/** Digits stay ASCII in English too: `7nm`, matching the Turkish. */
export const processNodes = {
  '180nm': '180 nm',
  '130nm': '130 nm',
  '90nm': '90 nm',
  '65nm': '65 nm',
  '40nm': '40 nm',
  '28nm': '28 nm',
  '22nm': '22 nm',
  '16nm': '16 nm',
  '14nm': '14 nm',
  '12nm': '12 nm',
  '7nm': '7 nm',
  '5nm': '5 nm',
  '3nm': '3 nm',
  '2nm': '2 nm',
} as const

export const bundleKinds = {
  rtl: 'RTL + constraints + UVM',
  layout: 'Physical design (GDSII / OASIS)',
  netlist: 'Gate-level netlist + SDF + Liberty',
  porting: 'Porting kit',
} as const

export const toolIds = {
  'critical-path': 'Critical-path delay',
  'dynamic-power': 'Dynamic power',
  leakage: 'Leakage current',
  area: 'Die area',
  yield: 'Yield',
  'cost-per-die': 'Cost per good die',
  slack: 'Setup and hold slack',
  'licence-economics': 'Licence economics',
} as const

export const portDirections = {
  in: 'input',
  out: 'output',
  inout: 'in/out',
} as const

export const portKinds = {
  clock: 'clock',
  reset: 'reset',
  data: 'data',
  control: 'control',
  power: 'power',
  analog: 'analog',
  debug: 'debug',
} as const

export const figureUnits = {
  GE: 'GE',
  um2: 'µm²',
  'um2/bit': 'µm²/bit',
  MHz: 'MHz',
  GHz: 'GHz',
  uW: 'µW',
  mW: 'mW',
  W: 'W',
  mA: 'mA',
  pJ: 'pJ',
  fF: 'fF',
  V: 'V',
  nA: 'nA',
  ns: 'ns',
  bit: 'bit',
  dB: 'dB',
  LSB: 'LSB',
  percent: '%',
  ratio: '×',
  perCm2: 'cm⁻²',
  ohm: 'Ω',
  celsius: '°C',
  nm: 'nm',
  um: 'µm',
  mm: 'mm',
  ps: 'ps',
  count: 'count',
  USD: '$',
} as const

export const documentFormats = {
  verilog: 'Verilog',
  systemverilog: 'SystemVerilog',
  vhdl: 'VHDL',
  sdc: 'SDC',
  sva: 'SVA',
  uvm: 'UVM',
  tcl: 'Tcl',
  gds: 'GDSII',
  oas: 'OASIS',
  lef: 'LEF',
  def: 'DEF',
  lib: 'Liberty',
  netlist: 'Netlist',
  sdf: 'SDF',
  spef: 'SPEF',
  view: 'View',
  pdf: 'PDF',
  xlsx: 'Excel',
  zip: 'ZIP',
  tgz: 'TGZ',
} as const

export default en
