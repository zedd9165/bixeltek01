import type { PageData } from './types'
import guerrAppHeroImg from '@/assets/mobile-app/guerr-app-hero.jpg'
import guerrCaseStudyImg from '@/assets/guerr-case-study.jpeg'
import mumbaiMapImg from '@/assets/mobile-app/mumbai-map-ui.jpg'

/**
 * Mumbai x Mobile App Development.
 * Same PageData structure as the Hyderabad, Dammam, Jeddah, Vancouver, Toronto,
 * Mississauga and Chennai pages, including trust, why.localities, supportingLine,
 * trustLine and finalCta.footerLine.
 *
 * LOCAL ANGLE USED ON THIS PAGE (from research, December 2026):
 * - Mumbai is a money and trade city, so the lead app types are finance and trade apps,
 *   not plant apps like Chennai's. Mumbai is the headquarters city for most of India's
 *   public-sector banks and insurers (JLL), is home to the Mumbai Fintech Hub (est. 2018,
 *   Government of Maharashtra), and MMRDA allocated a BKC plot to NPCI for its global
 *   headquarters (Free Press Journal). Inc42 (2026) says Mumbai startups raised $3.7 Bn
 *   across 175 deals in 2024. No funding figure is printed on the page.
 * - Jawaharlal Nehru Port (Nhava Sheva, Navi Mumbai) handled a record 102 million tonnes
 *   and 8.17 million TEUs in FY 2025-26 (Indian Infrastructure, April 2026). That is the one
 *   figure printed on the page (appTypes.intro), with its year.
 * - Mumbai runs on its suburban trains. Roughly 93 lakh people ride them on a working day
 *   (The Week, March 2026). So the offline / patchy-signal angle is the commute and the
 *   crowded platform, not a factory floor. The page says "millions" and prints no count.
 * - Real estate is huge here and MahaRERA rules matter: a registration number and QR code
 *   must appear in project advertising (April 2025 notification). The real-estate card
 *   says "RERA details" and leaves the rule to the client's legal adviser.
 * - Language: Marathi, Hindi, English and Gujarati are the working languages of the city.
 *   Marathi and Hindi use Devanagari. There is no right-to-left work on this page.
 * - Privacy: India's DPDP Act, 2023. DPDP Rules notified 14 November 2025 (PIB). Consent
 *   managers after 12 months, most operational duties after 18 months. The page says
 *   "18 months" and prints no exact date. Banks, NBFCs, insurers and brokers may also
 *   have sector rules (RBI, IRDAI, SEBI); the copy only says to ask their compliance team.
 * - Time: Mumbai and Hyderabad are both IST, so there is NO time-zone paragraph.
 * - Mumbai is the most crowded app-studio market on the list (Clutch lists 500+ Mumbai
 *   app companies). The copy answers that directly and claims no local office.
 * Not used, on purpose: Metro line status and the Navi Mumbai airport. Both were still
 * changing when researched and neither changes what an app must do.
 *
 * KEYWORD NOTE: no search-volume tool was available. "mobile app development company in
 * Mumbai" is the dominant phrase on the first page of results, with "app developers in
 * Mumbai", "iOS and Android app development Mumbai" and industry variants (fintech,
 * healthcare, real estate) repeated. Run the primary and secondary keywords through
 * Search Console, Ahrefs or Semrush before publishing.
 * Primary keyword placements: meta.title, meta.description, hero.title, why.intro, FAQ
 * (choosing a company) and finalCta.body. Secondary keywords are spread through the body.
 *
 * CONFIRM BEFORE PUBLISHING:
 * 1. Bixeltek delivers Marathi, Hindi and Gujarati (Devanagari and Gujarati script)
 *    interfaces, tested on Android and iOS (hero.supportingLine, appTypes, timing, route,
 *    why.pillars, FAQ). Confirm each language, or cut the ones you cannot support.
 * 2. Bixeltek can deliver offline sync, QR / barcode scanning, GPS, camera capture, ERP and
 *    Tally integrations, UPI and Razorpay, and biometric / OTP sign-in (services chips).
 * 3. Bixeltek can build apps for banks, NBFCs or insurers. If it has not, soften
 *    appTypes.items[0] to "finance teams and fintech startups". Nothing on the page claims
 *    RBI, SEBI or IRDAI compliance, and nothing should.
 * 4. The area names in why.localities (BKC and Bandra, Andheri and SEEPZ, Lower Parel and
 *    Worli, Navi Mumbai and Vashi, Thane) are the ones you want to feature. They are real
 *    parts of the Mumbai region; none is a claim of a local office or client.
 * 5. No Mumbai office, local team, site visits, Mumbai phone number, or bank, fintech,
 *    port, real-estate or retail client experience is claimed.
 * 6. Guerr is not presented as a Mumbai client. Confirm the client approved the quote.
 * 7. Add the map image asset: @/assets/mobile-app/mumbai-map-ui.jpg
 * 8. URL pattern: this file uses /india/mumbai/ (same assumption as the Chennai file).
 *    Confirm the pattern, and confirm that the pages linked from breadcrumb,
 *    why.localities.link and connected.cards (/mumbai/web-design, /mumbai/google-ads,
 *    /mumbai/seo-services) exist before publishing. Decide how this page and the Mumbai
 *    Meta Ads page link to each other.
 * 9. The "Trusted by businesses across India, North America and Saudi Arabia" claim
 *    (trust.heading) is backed by real clients in all three regions.
 * 10. Code, design file and store account ownership terms in the FAQ match Bixeltek's
 *     standard contract.
 * 11. The Apple and Google Play wording in the launch section is still current.
 * 12. The privacy wording in the launch section and FAQ has had a light legal read. In
 *     particular, check the DPDP phasing dates against MeitY's notification. The copy
 *     says which law applies, gives no compliance conclusion and recommends legal advice.
 * 13. The only case study is Guerr, a commerce app. A fintech, logistics or real-estate
 *     project would be a much stronger proof point for this page.
 * 14. Bixeltek holds fixed walkthrough calls with Mumbai teams and shares recorded
 *     walkthroughs between them (process.footnote, why.pillars, FAQ).
 * 15. services.footnote links to /services/custom-app-development/mobile-application,
 *     while the technology links use /services/custom-app-development/mobile-app-development/.
 *     Confirm both resolve.
 * 16. launch.items[0] says an organisation needs a D-U-N-S number to enrol with Apple.
 *     Recheck on Apple's enrolment page.
 * 17. appTypes.intro prints the JNPA FY 2025-26 figure (102 million tonnes, 8.17 million
 *     TEUs). Recheck against JNPA before publishing, or remove it.
 */

const data: PageData = {
  meta: {
    slug: '/india/mumbai/mobile-app-development',
    title: 'Mobile App Development Company in Mumbai | Bixeltek',
    description: 'Mobile app development company in Mumbai for finance, trade, real estate and retail teams: Android and iOS apps with secure sign-in, Marathi, Hindi and English screens, UPI and ERP links, built remotely.',
    primaryKeyword: 'mobile app development company in Mumbai',
    canonical: 'https://bixeltek.com/india/mumbai/mobile-app-development',
    secondaryKeywords: [
      'mobile app development Mumbai',
      'app development company in Mumbai',
      'app developers in Mumbai',
      'Android app development Mumbai',
      'iOS app development Mumbai',
      'fintech app development Mumbai',
      'real estate app development Mumbai',
      'logistics app development Mumbai',
      'healthcare app development Mumbai',
    ],
    supportingTerms: [
      'offline-first app',
      'secure sign-in',
      'OTP and biometric login',
      'KYC document capture',
      'QR and barcode scanning',
      'GPS tracking',
      'proof of delivery',
      'field sales app',
      'Marathi and Hindi localisation',
      'UPI',
      'Razorpay',
      'ERP',
      'Tally',
      'DPDP Act',
      'App Store release',
      'Google Play release',
      'post-launch support',
    ],
  },

  service: {
    name: 'Mobile App Development',
    city: 'Mumbai',
    region: 'Maharashtra',
    country: 'IN',
  },

  contact: {
    phoneDisplay: '+91 91000 32301',
    phoneTel: 'tel:+919100032301',
    whatsapp: 'https://wa.me/919100032301',
    email: 'hello@bixeltek.com',
  },

  breadcrumb: [
    {
      label: 'Home',
      href: '/',
    },
    {
      label: 'Mumbai',
      href: '/india/mumbai',
    },
    {
      label: 'Mobile App Development',
      href: '/india/mumbai/mobile-app-development',
    },
  ],

  hero: {
    eyebrow: {
      icon: 'smartphone',
      label: 'Mobile App Development · Mumbai',
    },
    title: {
      rest: 'Mobile app development company in',
      highlight: 'Mumbai',
    },
    intro:
      'We design and build Android and iOS apps for Mumbai businesses where work is done on the move: between meetings in BKC, on a train, at a port gate, on a building site or across a shop counter. Tell us which approval, document or order still travels by WhatsApp and phone call, and we will help you shape an app your team can use in a few taps.',
    supportingLine:
      'Finance and trade apps · Secure sign-in · Offline use · Marathi, Hindi and English · UPI and ERP links',
    trustLine:
      'Delivered remotely from Hyderabad for teams in Mumbai',
    primary: {
      label: 'Discuss Your App Idea',
      kind: 'book',
      source: 'hero-primary',
    },
    chips: ['Android', 'iOS', 'Flutter', 'React Native'],
    visual: {
      placeholder: false,
      appIcon: 'smartphone',
      screenImage: guerrAppHeroImg.src,
      screenAlt: 'Guerr mobile commerce app built by Bixeltek',
      leftCard: {
        icon: 'layers',
        title: 'Guerr app modules',
        tabs: [
          {
            label: 'Storefront',
            rows: [
              { label: 'New arrivals & drops', value: 'Live', tone: 'up' },
              { label: 'Catalog & product detail', value: 'Synced', tone: 'up' },
            ],
          },
          {
            label: 'Shopping',
            rows: [
              { label: 'Wishlist & bag', value: 'Saved', tone: 'up' },
              { label: 'Checkout & payments', value: 'Connected', tone: 'up' },
            ],
          },
          {
            label: 'Backend',
            rows: [
              { label: 'Customer accounts', value: 'Active', tone: 'up' },
              { label: 'Order & inventory API', value: 'Synced', tone: 'up' },
            ],
          },
        ],
      },
      rightCard: {
        icon: 'rocket',
        title: 'Guerr mobile app',
        value: 'Production',
        progressLabel: 'Core release scope',
        progress: 100,
        checks: [
          'Android & iOS shopping flow',
          'Bag, wishlist & order tracking',
        ],
      },
    },
  },

  trust: {
    heading: 'Trusted by businesses across India, North America and Saudi Arabia',
    stats: [],
    badges: [],
  },

  appTypes: {
    eyebrow: {
      icon: 'grid-2x2',
      label: 'Applications We Build',
    },
    title: 'Apps for Mumbai’s Finance, Trade, Property and Retail Teams',
    intro: 'Mumbai is where most of India’s public-sector banks and insurers are headquartered, where fintech startups cluster around BKC, and where Jawaharlal Nehru Port handled a record 102 million tonnes and 8.17 million containers (TEUs) in 2025–26. Millions of people cross the city by suburban train every working day, so an app here is often used standing up, in a crowd, on a patchy signal, in Marathi, Hindi or English. These are the kinds we build.',
    items: [
      {
        icon: 'lock',
        title: 'Finance, Fintech & Secure Customer Apps',
        body: 'OTP and biometric sign-in, KYC document and selfie capture, account and request tracking, and payment links, for lenders, advisers, insurance distributors and fintech startups.',
        audience: 'NBFCs · Advisers and distributors · Fintech startups',
        visual: 'operations',
      },
      {
        icon: 'truck',
        title: 'Port, Trade & Logistics Apps',
        body: 'Container and consignment status, driver check-in, document photos, gate and warehouse scanning and proof of delivery, for the exporters, forwarders and transporters that move cargo through Nhava Sheva.',
        audience: 'Exporters · Freight forwarders · Transporters',
        visual: 'delivery',
      },
      {
        icon: 'clipboard-check',
        title: 'Real Estate & Site Apps',
        body: 'Project and unit browsing, site-visit booking, lead follow-up for sales teams, snag lists and progress photos for site engineers, with project registration details kept in view.',
        audience: 'Developers · Brokers · Contractors',
        visual: 'operations',
      },
      {
        icon: 'calendar-check',
        title: 'Clinic, Diagnostic & Wellness Apps',
        body: 'Appointment booking, reminders, report sharing and follow-up requests for clinics, labs and wellness brands serving a city that never has a free hour.',
        audience: 'Clinics · Diagnostic labs · Pharmacies',
        visual: 'booking',
      },
      {
        icon: 'shopping-bag',
        title: 'D2C, Jewellery & Wholesale Ordering Apps',
        body: 'Catalogues, repeat orders, dealer-specific pricing, UPI and cash-on-delivery handling, and order tracking for brands and traders who sell through a network.',
        audience: 'D2C brands · Jewellery · Traders and wholesalers',
        visual: 'ecommerce',
      },
      {
        icon: 'store',
        title: 'Field Sales & Service Team Apps',
        body: 'Visit plans, order capture, collections, expense claims and service tickets for teams who spend their day between customers and need the app to keep working underground or in a train.',
        audience: 'Distributors · FMCG · Service companies',
        visual: 'marketplace',
      },
    ],
    closing: {
      title: 'Still Approving Things Over WhatsApp and Phone Calls?',
      body: 'Send us a screenshot of the approval chat, order sheet or onboarding checklist your team uses today. It is a practical starting point for the first screens.',
      link: { label: 'Explore AI & workflow automation', href: '/services/automation/ai-automation' },
    },
    cta: {
      label: 'Show Us Your Workflow',
      kind: 'book',
      source: 'app-types',
    },
    transition: 'Once the job is clear, the next step is deciding what the app, the back office and your existing systems must handle.',
  },

  services: {
    eyebrow: {
      icon: 'layers',
      label: 'What a project includes',
    },
    title: 'App Development Scope for Offices, Ports and Sites',
    intro: 'A Mumbai finance, trade or field app depends on more than screens. Your project can draw on the following:',
    items: [
      {
        icon: 'compass',
        title: 'Workflow mapping',
        body: 'We document who approves, records or pays at each step, including the exceptions that make people fall back on calls and chats.',
        visual: 'roles',
      },
      {
        icon: 'layout',
        title: 'One-handed UI/UX',
        body: 'We design for quick use on a crowded commute, with short flows, large touch targets and clear status, in English, Marathi, Hindi or Gujarati as your users need.',
        visual: 'wireframe',
      },
      {
        icon: 'smartphone',
        title: 'Android and iPhone builds',
        body: 'We choose platforms from the phones your customers and staff actually use, which in Mumbai is often both, so we confirm early where each matters.',
        visual: 'platforms',
      },
      {
        icon: 'server',
        title: 'Backend and admin panel',
        body: 'We build a web panel where managers handle users, roles, approvals, files and reports, with an audit trail for sensitive actions.',
        visual: 'server',
      },
      {
        icon: 'plug',
        title: 'Devices and integrations',
        body: 'We connect the camera, GPS and code scanning, and link the app to ERP, accounting, CRM or payment systems where access allows.',
        chips: [
          'OTP / biometric sign-in',
          'KYC capture',
          'QR / barcode',
          'Offline sync',
          'UPI',
          'Razorpay',
          'ERP / Tally',
          'Maps',
        ],
        visual: 'chips',
      },
      {
        icon: 'rocket',
        title: 'Pilot and release',
        body: 'We run trials with one team, branch or route, fix what real conditions expose, and prepare store assets and submissions, or private distribution for staff-only apps.',
        visual: 'release',
      },
    ],
    footnote: {
      before: 'Need a broader scope? See our ',
      link: {
        label: 'custom mobile application services',
        href: '/services/custom-app-development/mobile-application',
      },
      after: '.',
    },
    cta: {
      label: 'Request a Mumbai App Estimate',
      kind: 'book',
      source: 'services',
    },
  },

  route: {
    eyebrow: {
      icon: 'code',
      label: 'Choosing the technology',
    },
    title: 'Choose Technology Around Your Users and Your Security Needs',
    intro: 'Before naming a framework, we need to know whether your users are customers or staff, how sensitive the data is, which phones are in use and whether the app must work on a weak connection. Security, performance, integrations and long-term maintenance then narrow the choice.',
    options: [
      {
        situation: 'You need one polished interface in English, Marathi and Hindi across both phone platforms, with a small team to maintain it',
        route: 'Flutter',
        tradeoff: 'Devanagari text and device plugins need checking on your users’ phones, and Dart is less widely known than JavaScript.',
        link: {
          label: 'Flutter app development',
          href: '/services/custom-app-development/mobile-app-development/flutter',
        },
      },
      {
        situation: 'Your team already writes JavaScript or React, and the app is mostly forms, lists, payments and standard device features',
        route: 'React Native',
        tradeoff: 'Heavy background tracking, and some biometric or scanner SDKs, may need native code.',
        link: {
          label: 'React Native app development',
          href: '/services/custom-app-development/mobile-app-development/react-native',
        },
      },
      {
        situation: 'You depend on strict device-level security, Bluetooth hardware or background location on long routes',
        route: 'Native (Kotlin and Swift)',
        tradeoff: 'Supporting both platforms means two codebases.',
      },
    ],
    closing: 'If a bank, partner or customer site sets security rules for apps, share them early so we can plan around them.',
  },

  timing: {
    eyebrow: {
      icon: 'clock',
      label: 'When to build',
    },
    title: 'When Does a Mumbai Business Need Its Own App?',
    items: [
      {
        icon: 'file-check',
        lead: 'Documents and approvals pile up in chats and inboxes.',
        body: 'Structured forms with required fields, timestamps and photo capture put every request in one place, with a clear status.',
      },
      {
        icon: 'truck',
        lead: 'Customers and branches keep phoning to ask where something is.',
        body: 'Staff update status once, and the customer, the branch and the back office see the same record.',
      },
      {
        icon: 'wifi-off',
        lead: 'Your team works in trains, tunnels, lifts and basements.',
        body: 'An offline-capable app stores entries, then syncs when a connection returns, so a dropped signal does not mean lost work.',
      },
      {
        icon: 'message',
        lead: 'Customers and crew read Marathi, Hindi or Gujarati more comfortably than English.',
        body: 'Instructions, forms and alerts in the language people read fastest cut mistakes and repeat calls.',
      },
      {
        icon: 'repeat',
        lead: 'The same figures are typed into Tally, a CRM or a spreadsheet twice.',
        body: 'Connecting the app to your accounting, CRM or ERP system can remove re-entry and its errors.',
      },
    ],
  },

  process: {
    eyebrow: {
      icon: 'workflow',
      label: 'How we work',
    },
    title: 'From Daily Workflow to Rollout',
    stages: [
      {
        name: 'Discover',
        happens: 'We walk through the current job with your managers and users on video calls, including what happens when a deadline or a day’s volume spikes.',
        decide: 'Which task the first release replaces.',
      },
      {
        name: 'Plan',
        happens: 'We define roles, sign-in and approval rules, offline behaviour, languages, devices and integrations.',
        decide: 'Scope, platforms and the access you must provide.',
      },
      {
        name: 'Design',
        happens: 'We prototype the key screens for quick, one-handed use, in the languages your users read.',
        decide: 'Approve flows after real users have tried them.',
      },
      {
        name: 'Build and integrate',
        happens: 'We develop the app, admin panel and system connections.',
        decide: 'Review working builds and set priorities.',
      },
      {
        name: 'Pilot',
        happens: 'We release test builds to one team, branch or route.',
        decide: 'What to fix before wider rollout.',
      },
      {
        name: 'Launch and improve',
        happens: 'We support the rollout and review feedback with you.',
        decide: 'Which teams or features come next.',
      },
    ],
    footnote: 'Your team does the on-site testing with our remote support. Mumbai and Hyderabad share the same time zone, so calls fall inside your normal working day, and we share written updates and recorded walkthroughs in between.',
    cta: {
      label: 'Share Your Current Process',
      kind: 'book',
      source: 'process-timeline',
    },
  },

  launch: {
    eyebrow: {
      icon: 'shield',
      label: 'Launch readiness',
    },
    title: 'Plan Accounts, Distribution and Data Before Rollout',
    items: [
      {
        icon: 'apple',
        tag: 'App Store',
        title: 'Apple developer account',
        body:
          'Decide whether the iPhone app is for the public or only your staff and partners, because that affects how it is distributed. An organisation enrolling needs a D-U-N-S number registered to its legal entity, which can take several business days to arrive, so start before your rollout date. Enrol under the owning company.',
        facts: [
          { k: 'Plan early', v: 'D-U-N-S number' },
          { k: 'Confirm', v: 'Enrolment requirements' },
          { k: 'Access', v: 'Account ownership' },
        ],
        source: {
          label: 'Apple: enrollment help',
          href: 'https://developer.apple.com/support/enrollment/',
        },
      },
      {
        icon: 'play',
        tag: 'Google Play',
        title: 'Google Play developer account',
        body:
          'Choose public or private distribution for Android users, and check any testing requirements for your account type before you set a rollout date.',
        facts: [
          { k: 'Plan early', v: 'Account setup' },
          { k: 'Check', v: 'Testing requirements' },
          { k: 'Prepare', v: 'Store listing assets' },
        ],
        source: {
          label: 'Google Play Console Help',
          href: 'https://support.google.com/googleplay/android-developer/answer/14151465?hl=en',
        },
      },
      {
        icon: 'lock',
        tag: 'Privacy',
        title: 'India’s data protection law',
        body:
          'KYC documents, selfies, location, payment details and staff records can be personal data. India’s Digital Personal Data Protection Act, 2023 applies, and its Rules were notified on 14 November 2025, with duties such as notices, security safeguards and breach reporting phasing in over 18 months. Banks, lenders, insurers and brokers may also face rules from their own regulators. Review consent notices, retention and hosting with your legal and compliance advisers, including how employee data is handled.',
        facts: [
          { k: 'Review', v: 'Data collected' },
          { k: 'Ask', v: 'Sector regulator rules' },
          { k: 'Prepare', v: 'Breach process' },
        ],
        source: {
          label: 'PIB: DPDP Rules, 2025 notified',
          href: 'https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf',
        },
      },
    ],
    recheck:
      'Banks, partners and customer sites may restrict how data is stored or which phones can be used. Confirm those rules, and recheck store requirements and the DPDP dates, before rollout.',
    tagline: 'Prepare · Test · Release',
    featuredIndex: 1,
  },

  why: {
    eyebrow: {
      icon: 'sparkles',
      label: 'Why Bixeltek',
    },
    title: 'Why Bring Your Mumbai App Project to Bixeltek?',
    intro:
      'Mumbai has hundreds of app studios, and many will show you a polished demo within a week. If you are comparing every mobile app development company in Mumbai, the harder test is who asks how your approvals, payments and exceptions really work before drawing a screen. We start from the task your team and customers perform today, then settle sign-in, offline rules, languages, devices and integrations while they are still cheap to change. Because we work remotely from Hyderabad, you get video walkthroughs, shared prototypes and test builds to review at each stage.',
    pillars: [
      {
        lead: 'The job comes first.',
        body: 'We study how the task is done today, including the chats, calls and spreadsheets around it, before suggesting screens or technology, so the app fits the work and not the other way round.',
      },
      {
        lead: 'Security and languages planned from the start.',
        body: 'Sign-in, document handling, English, Marathi, Hindi, Gujarati and any other language your users read are discussed during planning, when they are cheaper to add and test on real devices.',
      },
      {
        lead: 'One scope for app, panel and systems.',
        body: 'The mobile app, admin view and links to your ERP, Tally, CRM or payment system are planned together, so nothing is left to the end.',
      },
      {
        lead: 'Same time zone, clear remote communication.',
        body: 'Based in Hyderabad, India, we work with Mumbai teams inside your working day, with shared designs, regular test builds and written updates between calls.',
      },
    ],
    localities: {
      heading: 'We work remotely with businesses across',
      city: 'Mumbai',
      areas: [
        'BKC and Bandra',
        'Andheri and SEEPZ',
        'Lower Parel and Worli',
        'Navi Mumbai and Vashi',
        'Thane',
      ],
      link: {
        label: 'our Mumbai services',
        href: '/india/mumbai',
      },
      mapImage: mumbaiMapImg.src,
    },
    cta: {
      label: 'Talk Through Your Operation',
      kind: 'book',
      source: 'why-pillars',
    },
  },

  proof: {
    eyebrow: {
      icon: 'star',
      label: 'App work and client feedback',
    },
    title: 'From Our App Work: Guerr',
    hold: false,
    caseStudy: {
      placeholder: false,
      client: 'Guerr (guerrclo.com)',
      context:
        'Guerr needed a custom direct-to-consumer commerce platform and a mobile shopping experience with secure checkout and an admin sales dashboard.',
      built:
        'We delivered Android and iOS apps on a custom Medusa commerce backend: a mobile storefront with new arrivals, wishlist and bag, OTP-secured checkout with Razorpay payments, abandoned-cart recovery, and affiliate workflows managed from a custom admin panel.',
      platforms: ['Android', 'iOS', 'Medusa Backend'],
      outcome: [
        { value: 'OTP', label: 'Secured checkout flow' },
        { value: 'Razorpay', label: 'Integrated payments' },
        { value: 'Custom', label: 'Admin & affiliate panel' },
      ],
      quote:
        'Bixeltek engineered our custom Medusa commerce platform, checkout security, and mobile shopping experience under one roof.',
      link: {
        label: 'Read the Guerr case study',
        href: '/case-studies/guerr-clothing-case-study',
      },
      media: {
        image: guerrCaseStudyImg.src,
        appScreen: guerrAppHeroImg.src,
        alt: 'Guerr mobile commerce app and custom Medusa storefront built by Bixeltek',
      },
    },
    testimonials: [],
  },

  connected: {
    eyebrow: {
      icon: 'plug',
      label: 'Related services',
    },
    title: 'Mumbai Services to Pair With Your App',
    intro: 'Your app may need a back office, a website and a way to reach buyers and customers. These services cover each.',
    cards: [
      {
        title: 'Web Design & Development in Mumbai',
        description: 'Present your services and explain who the app is for.',
        linkText: 'Explore Web Design in Mumbai',
        destination: '/mumbai/web-design',
      },
      {
        title: 'Google Ads Management in Mumbai',
        description: 'Reach people actively looking for your service.',
        linkText: 'Explore Google Ads in Mumbai',
        destination: '/mumbai/google-ads',
      },
      {
        title: 'Meta Ads Management in Mumbai',
        description: 'Keep customers informed about your service and app on Facebook and Instagram.',
        linkText: 'Explore Meta Ads in Mumbai',
        destination: '/services/meta-ads',
      },
      {
        title: 'SEO Services in Mumbai',
        description: 'Help buyers find your business through search.',
        linkText: 'Explore SEO in Mumbai',
        destination: '/mumbai/seo-services',
      },
      {
        title: 'Ecommerce Development',
        description: 'Connect your mobile app with a fast online storefront and UPI-ready checkout.',
        linkText: 'Explore Ecommerce Development',
        destination: '/services/ecommerce-development',
      },
    ],
  },

  faq: {
    eyebrow: {
      icon: 'message',
      label: 'FAQs',
    },
    title: 'Mumbai App Development Questions',
    items: [
      {
        q: 'What affects the cost of a Mumbai finance, trade or field-sales app?',
        a: 'Sign-in and security rules, offline behaviour, user roles, integrations and reporting have a large effect. We estimate against a defined first release, so the figure is tied to a written scope.',
      },
      {
        q: 'Can the app work on a weak signal, in a train or a basement?',
        a: 'It can be designed to save selected tasks on the device and sync later. We agree which functions work offline and how conflicting updates are handled. Actions that must be confirmed live, such as a payment, are handled differently.',
      },
      {
        q: 'Do we need both Android and iOS?',
        a: 'Not always. Your customers and staff decide it, and starting on one platform can shorten the first release. We check this before recommending either.',
      },
      {
        q: 'Can it connect to Tally, our ERP, CRM or payment gateway?',
        a: 'Often, if the system provides an API or another supported connection. We check access and documentation before including it in scope, and tell you early if a link is not practical.',
      },
      {
        q: 'Can the app support Marathi, Hindi and Gujarati as well as English?',
        a: 'Yes. English, Marathi, Hindi and Gujarati can be planned from the start, as the users of your app need. Each script needs testing on the devices people actually carry, and each language adds content, so we suggest agreeing early who approves the wording.',
      },
      {
        q: 'How should we choose a mobile app development company in Mumbai?',
        a: 'Ask each company how it will learn your workflow before it quotes, how it handles sign-in, data and sensitive documents, which devices and languages it will test on, who owns the code and store accounts, and what happens after launch. Ask to see a working build, not only screens. We answer those questions in writing as part of a scoped estimate.',
      },
      {
        q: 'Do you have an office in Mumbai, and how do you work with us?',
        a: 'No. Our team is based in Hyderabad, India, and works with Mumbai clients remotely. We share the same time zone, so calls fall inside your working day, and we send written updates, designs and test builds in between.',
      },
      {
        q: 'Which privacy and data rules apply to our app?',
        a: 'India’s Digital Personal Data Protection Act, 2023 and its Rules, notified in November 2025, are the starting point, with most operating duties phasing in over 18 months. If you are a bank, lender, insurer or broker, your own regulator may add rules. We raise hosting location and data access during planning, including who on our team can reach production data, and we recommend taking legal advice alongside the technical plan.',
      },
      {
        q: 'Who owns the code and the store accounts, and do you support the app after rollout?',
        a: 'We recommend registering the Apple and Google accounts under your company from the start. Ownership of source code and design files is agreed in writing before work begins. After rollout, support can cover fixes, operating-system updates and new features, with terms agreed for each project.',
      },
    ],
    helpTitle: 'Not sure what to automate first?',
    helpBody: 'Tell us which task causes the most delay or rework, and we will start there.',
    helpCta: {
      label: 'Talk to a Specialist',
      kind: 'book',
      source: 'faq-help',
    },
  },

  finalCta: {
    eyebrow: {
      icon: 'rocket',
      label: 'Start your project',
    },
    title: 'Which Mumbai Workflow Should Your App Fix First?',
    body: 'If you are shortlisting a mobile app development company in Mumbai, tell us who does the task, where they do it, what devices they use and which system needs the result. We will discuss a first release and what an estimate requires.',
    primary: {
      label: 'Plan Your Mumbai App',
      kind: 'book',
      source: 'final-cta',
    },
    footerLine: 'Bixeltek · Hyderabad, India · Android and iOS app development',
  },
}

export default data