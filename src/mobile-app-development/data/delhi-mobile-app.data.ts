import type { PageData } from './types'
import guerrAppHeroImg from '@/assets/mobile-app/guerr-app-hero.jpg'
import guerrCaseStudyImg from '@/assets/guerr-case-study.jpeg'
import delhiMapImg from '@/assets/mobile-app/delhi-map-ui.jpg'

/**
 * Delhi x Mobile App Development.
 * Same PageData structure as the Hyderabad, Dammam, Jeddah, Vancouver, Toronto,
 * Mississauga, Chennai and Mumbai pages, including trust, why.localities, supportingLine,
 * trustLine and finalCta.footerLine.
 *
 * LOCAL ANGLE USED ON THIS PAGE (from research, December 2026):
 * - Delhi's defining work-pattern fact is the annual winter pollution plan. Delhi has
 *   issued orders for government and private offices to run at 50% attendance with the
 *   rest working from home (GRAP Stage III orders in November 2025; a July 2026
 *   notification of an annual winter framework, reported by Business Today and People
 *   Matters). So the lead card is a hybrid-team / field-operations app, and the "when to
 *   build" list opens with split home-and-office teams. Sources disagree on the end date
 *   (31 January vs 28 February), so the page says "every winter" and prints no dates.
 * - Delhi NCR is one labour and customer market spread across Delhi, Gurugram, Noida,
 *   Ghaziabad and Faridabad. Tracxn (reported May 2026): NCR tech startups raised
 *   $1.7 Bn across 110 rounds in Q1 2026, Gurugram 52%, Noida 27%, Delhi 20%. Inc42 calls
 *   Delhi NCR India's second-largest fintech hub (about $5.3 Bn since 2014). No funding
 *   figure is printed on the page.
 * - Noida and Greater Noida are a centre of mobile-phone and electronics manufacturing
 *   (Uttar Pradesh government claims about 65% of India's mobile phones; this is a state
 *   government figure, so it is not printed). Noida International Airport (Jewar) Phase I
 *   was inaugurated on 28 March 2026 (PM India / AIR).
 * - The Delhi Metro averages about 64 lakh passenger journeys a day (DMRC, 2026 reports),
 *   with a record 82.45 lakh on 17 September 2026. That is the one figure printed, in
 *   appTypes.intro, as "about 64 lakh". Metro tunnels and basements drive the offline
 *   angle.
 * - Language: Hindi and English are the working languages, with Punjabi widely spoken.
 *   Hindi uses Devanagari. No right-to-left work is claimed (Urdu is not claimed).
 * - Privacy: India's DPDP Act, 2023. DPDP Rules notified 14 November 2025 (PIB). Consent
 *   managers after 12 months, most operational duties after 18 months. The page says
 *   "18 months" and prints no exact date. Banks, lenders, insurers and brokers may also
 *   have sector rules (RBI, IRDAI, SEBI); the copy only tells them to ask compliance.
 * - Time: Delhi and Hyderabad are both IST, so there is NO time-zone paragraph.
 * - Delhi is the most crowded market on the list (GoodFirms lists 685 Delhi app
 *   companies as of July 2026; Clutch lists about 1,760 Delhi app and software companies).
 *   Neither count is printed. The copy answers the crowding directly and claims no
 *   local office.
 * Not used, on purpose: air-quality numbers or health claims, and the Delhi Metro's
 * punctuality record. They do not change what an app must do.
 *
 * KEYWORD NOTE: no search-volume tool was available. "mobile app development company in
 * Delhi" is the dominant phrase on the first page of results, with "mobile application
 * development Delhi", "iOS app development company Delhi", "hybrid and native" and
 * "Delhi NCR" variants repeated. Run the primary and secondary keywords through Search
 * Console, Ahrefs or Semrush before publishing. Also compare "Delhi" and "Delhi NCR"
 * volumes, because the second is in secondaryKeywords and may deserve its own page.
 * Primary keyword placements: meta.title, meta.description, hero.title, why.intro, FAQ
 * (choosing a company) and finalCta.body. Secondary keywords are spread through the body.
 *
 * CONFIRM BEFORE PUBLISHING:
 * 1. Bixeltek delivers Hindi (Devanagari) and Punjabi (Gurmukhi) interfaces, tested on
 *    Android and iOS (hero.supportingLine, appTypes, timing, route, why.pillars, FAQ).
 *    Confirm each language, or cut Punjabi.
 * 2. Bixeltek can deliver offline sync, QR / barcode scanning, GPS, camera capture, ERP and
 *    Tally integrations, UPI and Razorpay, geofenced attendance and OTP / biometric
 *    sign-in (services chips).
 * 3. Bixeltek can build apps for banks, NBFCs or insurers. If it has not, soften
 *    appTypes.items[1] to "finance teams and fintech startups". Nothing on the page claims
 *    RBI, SEBI or IRDAI compliance, and nothing should.
 * 4. The area names in why.localities (Connaught Place, Nehru Place and Okhla, Dwarka,
 *    Gurugram, Noida and Greater Noida) are the ones you want to feature. They are real
 *    parts of Delhi NCR; none is a claim of a local office or client.
 * 5. No Delhi office, local team, site visits, Delhi phone number, or fintech, electronics,
 *    wholesale, education or society-management client experience is claimed.
 * 6. Guerr is not presented as a Delhi client. Confirm the client approved the quote.
 * 7. Add the map image asset: @/assets/mobile-app/delhi-map-ui.jpg
 * 8. URL pattern: this file uses /india/delhi/ (same assumption as the Chennai and Mumbai
 *    files). Confirm the pattern, and confirm that the pages linked from breadcrumb,
 *    why.localities.link and connected.cards (/delhi/web-design, /delhi/google-ads,
 *    /delhi/seo-services) exist before publishing. Decide whether a separate Gurugram or
 *    Noida page is planned, so they do not compete for the same searches.
 * 9. The "Trusted by businesses across India, North America and Saudi Arabia" claim
 *    (trust.heading) is backed by real clients in all three regions.
 * 10. Code, design file and store account ownership terms in the FAQ match Bixeltek's
 *     standard contract.
 * 11. The Apple and Google Play wording in the launch section is still current.
 * 12. The privacy wording in the launch section and FAQ has had a light legal read. In
 *     particular, check the DPDP phasing dates against MeitY's notification. The copy
 *     says which law applies, gives no compliance conclusion and recommends legal advice.
 * 13. timing.items[0] and appTypes.intro describe Delhi's winter work-from-home orders
 *     only in general terms ("every winter", "half strength"). Recheck the current order
 *     and its dates before publishing, because they change by year and by GRAP stage.
 * 14. The only case study is Guerr, a commerce app. A fintech, field-ops or distribution
 *     project would be a much stronger proof point for this page.
 * 15. Bixeltek holds fixed walkthrough calls with Delhi teams and shares recorded
 *     walkthroughs between them (process.footnote, why.pillars, FAQ).
 * 16. services.footnote links to /services/custom-app-development/mobile-application,
 *     while the technology links use /services/custom-app-development/mobile-app-development/.
 *     Confirm both resolve.
 * 17. launch.items[0] says an organisation needs a D-U-N-S number to enrol with Apple.
 *     Recheck on Apple's enrolment page.
 * 18. appTypes.intro prints "about 64 lakh" daily Delhi Metro journeys (DMRC, 2026).
 *     Recheck against DMRC before publishing, or remove it.
 */

const data: PageData = {
  meta: {
    slug: '/india/delhi/mobile-app-development',
    title: 'Mobile App Development Company in Delhi | Bixeltek',
    description: 'Mobile app development company in Delhi NCR for hybrid teams, fintech, distributors and service businesses: Android and iOS apps with offline use, Hindi and English screens, UPI and ERP links, built remotely.',
    primaryKeyword: 'mobile app development company in Delhi',
    canonical: 'https://bixeltek.com/india/delhi/mobile-app-development',
    secondaryKeywords: [
      'mobile app development Delhi',
      'mobile app development company in Delhi NCR',
      'app development company in Delhi',
      'app developers in Delhi',
      'Android app development Delhi',
      'iOS app development Delhi',
      'Flutter app development Delhi',
      'fintech app development Delhi',
      'ecommerce app development Delhi',
    ],
    supportingTerms: [
      'offline-first app',
      'hybrid work app',
      'geofenced attendance',
      'field sales app',
      'OTP and biometric login',
      'KYC document capture',
      'QR and barcode scanning',
      'GPS tracking',
      'dealer ordering app',
      'Hindi localisation',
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
    city: 'Delhi',
    region: 'Delhi',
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
      label: 'Delhi',
      href: '/india/delhi',
    },
    {
      label: 'Mobile App Development',
      href: '/india/delhi/mobile-app-development',
    },
  ],

  hero: {
    eyebrow: {
      icon: 'smartphone',
      label: 'Mobile App Development · Delhi',
    },
    title: {
      rest: 'Mobile app development company in',
      highlight: 'Delhi',
    },
    intro:
      'We design and build Android and iOS apps for Delhi NCR businesses whose people are never all in one place: half at home during the winter smog orders, half on the road between Gurugram, Noida and the city, and the rest on a Metro platform. Tell us which approval, attendance record or order still runs through WhatsApp groups and phone calls, and we will help you shape an app your team can use from wherever they are.',
    supportingLine:
      'Hybrid-team and field apps · Fintech and trade apps · Offline use · Hindi and English · UPI and ERP links',
    trustLine:
      'Delivered remotely from Hyderabad for teams in Delhi',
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
    title: 'Apps for Delhi NCR’s Hybrid Teams, Fintech, Trade and Service Businesses',
    intro: 'Delhi NCR is one market spread over several cities. The Metro alone carries about 64 lakh journeys a day, startups cluster in Gurugram, Noida and the capital, and Noida and Greater Noida are a centre of mobile-phone and electronics manufacturing. Every winter the city’s pollution plan also asks private offices to run at half strength with the rest working from home. Apps built here have to work for people who split their week between a desk, a sofa and the road, in Hindi and English, often underground. These are the kinds we build.',
    items: [
      {
        icon: 'workflow',
        title: 'Hybrid Team & Field Operations Apps',
        body: 'Task assignment, approvals, geofenced attendance, site and client check-ins and daily reports, so a split team shares one record instead of a dozen chat threads.',
        audience: 'Service firms · Agencies · Facility and site teams',
        visual: 'operations',
      },
      {
        icon: 'lock',
        title: 'Fintech, Lending & Secure Customer Apps',
        body: 'OTP and biometric sign-in, KYC document and selfie capture, application tracking, repayment reminders and payment links, for lenders, advisers and fintech startups.',
        audience: 'NBFCs · Advisers · Fintech startups',
        visual: 'booking',
      },
      {
        icon: 'clipboard-check',
        title: 'Electronics, Manufacturing & Distribution Apps',
        body: 'Supplier receipts, line and quality checks, dealer stock and order capture, and service-ticket tracking for makers and distributors working out of the NCR belt.',
        audience: 'Electronics · Component suppliers · Distributors',
        visual: 'operations',
      },
      {
        icon: 'shopping-bag',
        title: 'Wholesale, Trade & D2C Ordering Apps',
        body: 'Catalogues, repeat orders, buyer-wise pricing, credit and payment reminders, and order tracking, for traders and brands that sell through markets, dealers and online.',
        audience: 'Wholesalers · Brands · Retail chains',
        visual: 'ecommerce',
      },
      {
        icon: 'graduation-cap',
        title: 'Education, Coaching & Clinic Apps',
        body: 'Batch schedules, attendance, test results and fee reminders for coaching and training providers, and appointment booking and report sharing for clinics and labs.',
        audience: 'Coaching institutes · Training providers · Clinics',
        visual: 'education',
      },
      {
        icon: 'store',
        title: 'Society, Facility & Local Service Apps',
        body: 'Visitor approval, complaint tracking, maintenance dues and notices for housing societies, plus bookings and orders for home-service and neighbourhood businesses.',
        audience: 'Residential societies · Facility managers · Home services',
        visual: 'marketplace',
      },
    ],
    closing: {
      title: 'Still Running Attendance and Approvals Through WhatsApp Groups?',
      body: 'Send us a screenshot of the group chat, order sheet or attendance sheet your team uses today. It is a practical starting point for the first screens.',
      link: { label: 'Explore AI & workflow automation', href: '/services/automation/ai-automation' },
    },
    cta: {
      label: 'Show Us Your Workflow',
      kind: 'book',
      source: 'app-types',
    },
    transition: 'Once the job is clear, the next step is deciding what the app, the manager’s view and your existing systems must handle.',
  },

  services: {
    eyebrow: {
      icon: 'layers',
      label: 'What a project includes',
    },
    title: 'App Development Scope for Split Teams, Shop Floors and Storefronts',
    intro: 'A Delhi NCR hybrid, trade or fintech app depends on more than screens. Your project can draw on the following:',
    items: [
      {
        icon: 'compass',
        title: 'Workflow mapping',
        body: 'We document who approves, records or pays at each step, and what changes when half the team is remote, so the app removes the chasing instead of moving it.',
        visual: 'roles',
      },
      {
        icon: 'layout',
        title: 'Short-session UI/UX',
        body: 'We design for quick use between meetings and on a Metro ride, with short flows, large touch targets and clear status, in English, Hindi or Punjabi as your users need.',
        visual: 'wireframe',
      },
      {
        icon: 'smartphone',
        title: 'Android and iPhone builds',
        body: 'We choose platforms from the phones your customers, dealers and staff actually use, and confirm early where each one matters.',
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
          'Geofenced attendance',
          'OTP / biometric sign-in',
          'KYC capture',
          'QR / barcode',
          'Offline sync',
          'UPI',
          'Razorpay',
          'ERP / Tally',
        ],
        visual: 'chips',
      },
      {
        icon: 'rocket',
        title: 'Pilot and release',
        body: 'We run trials with one team, branch or dealer group, fix what real conditions expose, and prepare store assets and submissions, or private distribution for staff-only apps.',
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
      label: 'Request a Delhi App Estimate',
      kind: 'book',
      source: 'services',
    },
  },

  route: {
    eyebrow: {
      icon: 'code',
      label: 'Choosing the technology',
    },
    title: 'Choose Technology Around Your Users and Your Team’s Phones',
    intro: 'Before naming a framework, we need to know whether your users are customers, dealers or staff, how sensitive the data is, which phones are in use and whether the app must work on a weak connection. Security, performance, integrations and long-term maintenance then narrow the choice.',
    options: [
      {
        situation: 'You need one polished Hindi and English interface across both phone platforms, with a small team to maintain it',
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
        situation: 'You depend on strict device-level security, Bluetooth hardware or accurate background location for field staff',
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
    title: 'When Does a Delhi Business Need Its Own App?',
    items: [
      {
        icon: 'message',
        lead: 'Half your team works from home every winter, and work scatters across chats.',
        body: 'One shared record of tasks, approvals and attendance means nobody has to scroll a group chat to find what was agreed.',
      },
      {
        icon: 'truck',
        lead: 'Field staff, dealers and delivery partners keep phoning to report where they are.',
        body: 'Staff update status once, and managers, dealers and customers see the same record.',
      },
      {
        icon: 'wifi-off',
        lead: 'Signal drops in Metro tunnels, lifts and basements.',
        body: 'An offline-capable app stores entries, then syncs when a connection returns, so a dropped signal does not mean lost work.',
      },
      {
        icon: 'file-check',
        lead: 'Customers and dealers read Hindi or Punjabi more comfortably than English.',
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
        happens: 'We walk through the current job with your managers and users on video calls, including what happens when half the team is remote or a deadline lands.',
        decide: 'Which task the first release replaces.',
      },
      {
        name: 'Plan',
        happens: 'We define roles, sign-in and approval rules, offline behaviour, languages, devices and integrations.',
        decide: 'Scope, platforms and the access you must provide.',
      },
      {
        name: 'Design',
        happens: 'We prototype the key screens for quick use between meetings, in the languages your users read.',
        decide: 'Approve flows after real users have tried them.',
      },
      {
        name: 'Build and integrate',
        happens: 'We develop the app, admin panel and system connections.',
        decide: 'Review working builds and set priorities.',
      },
      {
        name: 'Pilot',
        happens: 'We release test builds to one team, branch or dealer group.',
        decide: 'What to fix before wider rollout.',
      },
      {
        name: 'Launch and improve',
        happens: 'We support the rollout and review feedback with you.',
        decide: 'Which teams or features come next.',
      },
    ],
    footnote: 'Your team does the on-site testing with our remote support. Delhi and Hyderabad share the same time zone, so calls fall inside your normal working day, and we share written updates and recorded walkthroughs in between.',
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
          'Location trails, attendance records, KYC documents, payment details and staff records can be personal data. India’s Digital Personal Data Protection Act, 2023 applies, and its Rules were notified on 14 November 2025, with duties such as notices, security safeguards and breach reporting phasing in over 18 months. Banks, lenders, insurers and brokers may also face rules from their own regulators. Review consent notices, retention and hosting with your legal and compliance advisers, including how employee location and attendance data is handled.',
        facts: [
          { k: 'Review', v: 'Data collected' },
          { k: 'Decide', v: 'Staff tracking limits' },
          { k: 'Prepare', v: 'Breach process' },
        ],
        source: {
          label: 'PIB: DPDP Rules, 2025 notified',
          href: 'https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf',
        },
      },
    ],
    recheck:
      'Offices, societies, campuses and customer sites may restrict phones, cameras or location tracking. Confirm those rules, and recheck store requirements and the DPDP dates, before rollout.',
    tagline: 'Prepare · Test · Release',
    featuredIndex: 1,
  },

  why: {
    eyebrow: {
      icon: 'sparkles',
      label: 'Why Bixeltek',
    },
    title: 'Why Bring Your Delhi App Project to Bixeltek?',
    intro:
      'Delhi NCR has hundreds of app studios, and nearly all of them will promise a quick demo. If you are comparing every mobile app development company in Delhi, the harder test is who first asks how your team really works when half of it is remote, a dealer is on the phone and the signal has gone. We start from the task your people perform today, then settle sign-in, offline rules, languages, devices and integrations while they are still cheap to change. Because we work remotely from Hyderabad, you get video walkthroughs, shared prototypes and test builds to review at each stage.',
    pillars: [
      {
        lead: 'The job comes first.',
        body: 'We study how the task is done today, including the chats, calls and spreadsheets around it, before suggesting screens or technology, so the app fits the work and not the other way round.',
      },
      {
        lead: 'Remote-ready from day one.',
        body: 'Approvals, attendance and handovers are designed to work when half the team is at home and half is on the road, not only when everyone is at a desk.',
      },
      {
        lead: 'One scope for app, panel and systems.',
        body: 'The mobile app, manager view and links to your ERP, Tally, CRM or payment system are planned together, so nothing is left to the end.',
      },
      {
        lead: 'Same time zone, clear remote communication.',
        body: 'Based in Hyderabad, India, we work with Delhi NCR teams inside your working day, with shared designs, regular test builds and written updates between calls.',
      },
    ],
    localities: {
      heading: 'We work remotely with businesses across',
      city: 'Delhi',
      areas: [
        'Connaught Place',
        'Nehru Place and Okhla',
        'Dwarka',
        'Gurugram',
        'Noida and Greater Noida',
      ],
      link: {
        label: 'our Delhi services',
        href: '/india/delhi',
      },
      mapImage: delhiMapImg.src,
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
    title: 'Delhi Services to Pair With Your App',
    intro: 'Your app may need a back office, a website and a way to reach buyers and customers. These services cover each.',
    cards: [
      {
        title: 'Web Design & Development in Delhi',
        description: 'Present your services and explain who the app is for.',
        linkText: 'Explore Web Design in Delhi',
        destination: '/delhi/web-design',
      },
      {
        title: 'Google Ads Management in Delhi',
        description: 'Reach people actively looking for your service.',
        linkText: 'Explore Google Ads in Delhi',
        destination: '/delhi/google-ads',
      },
      {
        title: 'Meta Ads Management',
        description: 'Keep customers informed about your service and app on Facebook and Instagram.',
        linkText: 'Explore Meta Ads Management',
        destination: '/services/meta-ads',
      },
      {
        title: 'SEO Services in Delhi',
        description: 'Help buyers find your business through search.',
        linkText: 'Explore SEO in Delhi',
        destination: '/delhi/seo-services',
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
    title: 'Delhi App Development Questions',
    items: [
      {
        q: 'What affects the cost of a Delhi hybrid-team, trade or fintech app?',
        a: 'Sign-in and security rules, offline behaviour, user roles, integrations and reporting have a large effect. We estimate against a defined first release, so the figure is tied to a written scope.',
      },
      {
        q: 'Can the app work in Metro tunnels, lifts and basements?',
        a: 'It can be designed to save selected tasks on the device and sync later. We agree which functions work offline and how conflicting updates are handled. Actions that must be confirmed live, such as a payment, are handled differently.',
      },
      {
        q: 'Do we need both Android and iOS?',
        a: 'Not always. Your customers, dealers and staff decide it, and starting on one platform can shorten the first release. We check this before recommending either.',
      },
      {
        q: 'Can it connect to Tally, our ERP, CRM or payment gateway?',
        a: 'Often, if the system provides an API or another supported connection. We check access and documentation before including it in scope, and tell you early if a link is not practical.',
      },
      {
        q: 'Can the app support Hindi and Punjabi as well as English?',
        a: 'Yes. English, Hindi and Punjabi can be planned from the start, as the users of your app need. Each script needs testing on the devices people actually carry, and each language adds content, so we suggest agreeing early who approves the wording.',
      },
      {
        q: 'How should we choose a mobile app development company in Delhi?',
        a: 'Ask each company how it will learn your workflow before it quotes, how it handles sign-in, data and sensitive documents, which devices and languages it will test on, who owns the code and store accounts, and what happens after launch. Ask to see a working build, not only screens. We answer those questions in writing as part of a scoped estimate.',
      },
      {
        q: 'Do you have an office in Delhi, and how do you work with us?',
        a: 'No. Our team is based in Hyderabad, India, and works with Delhi NCR clients remotely. We share the same time zone, so calls fall inside your working day, and we send written updates, designs and test builds in between.',
      },
      {
        q: 'Which privacy and data rules apply to our app?',
        a: 'India’s Digital Personal Data Protection Act, 2023 and its Rules, notified in November 2025, are the starting point, with most operating duties phasing in over 18 months. If you are a bank, lender, insurer or broker, your own regulator may add rules. Tracking staff location or attendance needs particular care. We raise hosting location and data access during planning, including who on our team can reach production data, and we recommend taking legal advice alongside the technical plan.',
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
    title: 'Which Delhi Workflow Should Your App Fix First?',
    body: 'If you are shortlisting a mobile app development company in Delhi, tell us who does the task, where they do it, what devices they use and which system needs the result. We will discuss a first release and what an estimate requires.',
    primary: {
      label: 'Plan Your Delhi App',
      kind: 'book',
      source: 'final-cta',
    },
    footerLine: 'Bixeltek · Hyderabad, India · Android and iOS app development',
  },
}

export default data