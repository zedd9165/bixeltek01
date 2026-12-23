import type { PageData } from './types'
import guerrAppHeroImg from '@/assets/mobile-app/guerr-app-hero.jpg'
import guerrCaseStudyImg from '@/assets/guerr-case-study.jpeg'
import mississaugaMapImg from '@/assets/mobile-app/mississauga-map-ui.jpg'

/**
 * Mississauga x Mobile App Development.
 * Same PageData structure as the Hyderabad, Dammam, Jeddah, Vancouver and Toronto pages,
 * including trust, why.localities, supportingLine, trustLine and finalCta.footerLine.
 *
 * LOCAL ANGLE USED ON THIS PAGE (from research, December 2026):
 * - Mississauga's three biggest employment sectors are manufacturing, transportation and
 *   warehousing, and retail, and the city is home to Toronto Pearson Airport and the
 *   Pearson Economic Zone, a goods-movement and manufacturing cluster. So this page is
 *   deliberately a floor, dock and route page, not a finance or health page like Toronto's.
 * - The city also has a large life sciences cluster, aerospace and food and beverage
 *   head offices, and corporate centres at Airport, Gateway, Meadowvale and Sheridan Park.
 * - Mississauga is very multilingual. Urdu, Arabic, Chinese languages, Punjabi and Tagalog
 *   are among the most common languages after English. Urdu and Arabic are right-to-left,
 *   which links to Bixeltek's existing RTL work.
 * - Privacy: Ontario has no general private-sector privacy law of its own, so the federal
 *   PIPEDA generally applies, including to data that crosses a border. PHIPA covers health
 *   information held by health custodians.
 * - Hyderabad is 9.5 to 10.5 hours ahead of Mississauga (same time zone as Toronto).
 * No employment, cargo or cluster figures are printed on the page, because they go stale.
 * Add them only with a dated source.
 *
 * CONFIRM BEFORE PUBLISHING:
 * 1. Bixeltek delivers multilingual interfaces, including right-to-left layouts for Arabic
 *    and Urdu (hero.supportingLine, appTypes, timing, why.pillars, FAQ). Confirm Urdu
 *    specifically, or remove it.
 * 2. Bixeltek can deliver offline sync, QR / barcode scanning, GPS, camera capture, ERP and
 *    warehouse-system integrations and Interac (services chips).
 * 3. Bixeltek can check compatibility with rugged handhelds and scanners that a client owns.
 * 4. The area names in why.localities (City Centre, Airport Corporate Centre, Meadowvale,
 *    Port Credit, Streetsville) are the ones you want to feature. They are real Mississauga
 *    areas; none is a claim of a local office or client.
 * 5. No Mississauga office, local team, site visits, Canadian phone number, or logistics,
 *    warehouse, manufacturing or life-sciences client experience is claimed.
 * 6. Guerr is not presented as a Mississauga client. Confirm the client approved the quote.
 * 7. Add the map image asset: @/assets/mobile-app/mississauga-map-ui.jpg
 * 8. URL pattern: this file uses /canada/mississauga/. Confirm the pattern, and confirm that
 *    the pages linked from breadcrumb, why.localities.link and connected.cards exist before
 *    publishing. The Toronto page also lists Mississauga as an area. Decide whether the two
 *    pages should link to each other, so they do not compete for the same searches.
 * 9. The "Trusted by businesses across India, North America and Saudi Arabia"
 *    claim (trust.heading) is backed by real clients in all three regions.
 * 10. Code, design file and store account ownership terms in the FAQ match
 *     Bixeltek's standard contract.
 * 11. The Apple and Google Play wording in the launch section is still current.
 * 12. The privacy wording in the launch section and FAQ has had a light legal read. In
 *     particular, confirm Ontario has still not enacted its own private-sector privacy law,
 *     and how employee data is treated. The copy says which law may apply and recommends
 *     legal advice, and states no compliance conclusion.
 * 13. The only case study is Guerr, a commerce app. A logistics, warehouse or manufacturing
 *     project would be a much stronger proof point for this page.
 * 14. Bixeltek agrees fixed call windows with Mississauga teams, and shares written updates
 *     and recorded walkthroughs between calls (process.footnote, why.pillars, FAQ).
 * 15. services.footnote links to /services/custom-app-development/mobile-application,
 *     while the technology links use /services/custom-app-development/mobile-app-development/.
 *     Confirm both resolve.
 */

const data: PageData = {
  meta: {
    slug: '/canada/mississauga/mobile-app-development',
    title: 'Mobile App Development Company in Mississauga | Bixeltek',
    description: 'Android and iOS apps for Mississauga logistics, warehouse, manufacturing and retail teams: offline use, multilingual screens and ERP integrations, built remotely by Bixeltek.',
    primaryKeyword: 'mobile app development company in Mississauga',
    canonical: 'https://bixeltek.com/canada/mississauga/mobile-app-development',
    secondaryKeywords: [
      'mobile app development Mississauga',
      'app development company in Mississauga',
      'app developers in Mississauga',
      'Android app development Mississauga',
      'iOS app development Mississauga',
      'logistics app development Mississauga',
      'warehouse app development Mississauga',
      'field service app development Peel Region',
    ],
    supportingTerms: [
      'offline-first app',
      'warehouse scanning',
      'QR and barcode scanning',
      'GPS tracking',
      'proof of delivery',
      'driver check-in',
      'dock scheduling',
      'quality inspection checklist',
      'ERP',
      'multilingual app',
      'right-to-left layout',
      'PIPEDA',
      'App Store release',
      'Google Play release',
      'post-launch support',
    ],
  },

  service: {
    name: 'Mobile App Development',
    city: 'Mississauga',
    region: 'Ontario',
    country: 'CA',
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
      label: 'Mississauga',
      href: '/canada/mississauga',
    },
    {
      label: 'Mobile App Development',
      href: '/canada/mississauga/mobile-app-development',
    },
  ],

  hero: {
    eyebrow: {
      icon: 'smartphone',
      label: 'Mobile App Development · Mississauga',
    },
    title: {
      rest: 'Mobile app development company in',
      highlight: 'Mississauga',
    },
    intro:
      'We design and build Android and iOS apps for Mississauga businesses whose work happens on loading docks, shop floors, delivery routes and in stores as much as in offices. Tell us which task is still on paper or in a group chat, and we will help you shape an app that people can use during the shift.',
    supportingLine:
      'Logistics and fleet apps · Warehouse scanning · Offline use · English, Arabic and Urdu · ERP integrations',
    trustLine:
      'Delivered remotely from Hyderabad for teams in Mississauga',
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
    title: 'Apps for Mississauga’s Logistics, Manufacturing and Retail Teams',
    intro: 'Mississauga’s largest employers are in manufacturing, transportation and warehousing, and retail, and the city sits beside Pearson Airport in the heart of the Toronto region’s goods-movement cluster. Apps built here are used on shop floors, loading docks and delivery routes, often by crews who read more than one language. These are the kinds we build.',
    items: [
      {
        icon: 'truck',
        title: 'Logistics, Fleet & Delivery Apps',
        body: 'Trip assignment, driver check-in, stop-by-stop status, location updates and proof of delivery with photos and signatures.',
        audience: 'Trucking · 3PL · Courier and last-mile',
        visual: 'delivery',
      },
      {
        icon: 'clipboard-check',
        title: 'Warehouse, Plant & Inventory Apps',
        body: 'Receiving, put-away and pick scanning, cycle counts, quality checklists and maintenance requests, saved on the device when the signal drops.',
        audience: 'Warehousing · Manufacturing · Fulfillment',
        visual: 'operations',
      },
      {
        icon: 'shopping-bag',
        title: 'B2B & Wholesale Ordering Apps',
        body: 'Catalogues, repeat orders, customer-specific pricing and order status for trade buyers and distributors.',
        audience: 'Wholesalers · Food and beverage suppliers · Distributors',
        visual: 'ecommerce',
      },
      {
        icon: 'calendar-check',
        title: 'Health & Life Sciences Service Apps',
        body: 'Appointment booking, reminders and service requests for clinics, pharmacies and firms that support the life sciences sector.',
        audience: 'Clinics · Pharmacies · Life sciences services',
        visual: 'booking',
      },
      {
        icon: 'store',
        title: 'Retail & Local Service Apps',
        body: 'Orders, loyalty, bookings and vendor listings for shops, restaurants and service businesses that serve a neighbourhood.',
        audience: 'Retail · Restaurants · Local services',
        visual: 'marketplace',
      },
      {
        icon: 'graduation-cap',
        title: 'Workforce Training & Multilingual Apps',
        body: 'Onboarding, safety training, shift notices and short assessments for mixed-language crews, including right-to-left layouts for Arabic and Urdu.',
        audience: 'Employers · Staffing agencies · Training providers',
        visual: 'education',
      },
    ],
    closing: {
      title: 'Still Running the Floor on Clipboards and WhatsApp?',
      body: 'Send us a photo of the pick sheet, inspection form or driver log your team fills in today. It is a practical starting point for the first screens.',
      link: { label: 'Explore AI & workflow automation', href: '/services/automation/ai-automation' },
    },
    cta: {
      label: 'Show Us Your Workflow',
      kind: 'book',
      source: 'app-types',
    },
    transition: 'Once the job is clear, the next step is deciding what the app, backend and integrations must handle.',
  },

  services: {
    eyebrow: {
      icon: 'layers',
      label: 'What a project includes',
    },
    title: 'App Development Scope for Docks, Floors and Routes',
    intro: 'A logistics or warehouse app depends on more than screens. Your project can draw on the following:',
    items: [
      {
        icon: 'compass',
        title: 'Workflow mapping',
        body: 'We document who records what, where and when, including the exceptions that slow the shift down.',
        visual: 'roles',
      },
      {
        icon: 'layout',
        title: 'Task-focused UI/UX',
        body: 'We design for use on the floor, with large touch targets, short forms and clear status, in English and in right-to-left languages where needed.',
        visual: 'wireframe',
      },
      {
        icon: 'smartphone',
        title: 'Android and iPhone builds',
        body: 'We choose platforms from the phones and handhelds your drivers, pickers and supervisors actually carry.',
        visual: 'platforms',
      },
      {
        icon: 'server',
        title: 'Backend and dispatch panel',
        body: 'We build a web panel where supervisors manage jobs, users, roles, files and reports.',
        visual: 'server',
      },
      {
        icon: 'plug',
        title: 'Devices and integrations',
        body: 'We connect the camera, GPS and code scanning, and link the app to ERP, warehouse or payment systems where access allows.',
        chips: [
          'GPS',
          'QR / barcode',
          'Camera',
          'Offline sync',
          'ERP',
          'Warehouse system',
          'Interac',
          'Maps',
        ],
        visual: 'chips',
      },
      {
        icon: 'rocket',
        title: 'Pilot and release',
        body: 'We run trials with one shift, dock or route, fix what real conditions expose, and prepare store assets and submissions, or private distribution for staff-only apps.',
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
      label: 'Request a Mississauga App Estimate',
      kind: 'book',
      source: 'services',
    },
  },

  route: {
    eyebrow: {
      icon: 'code',
      label: 'Choosing the technology',
    },
    title: 'Choose Technology Around Your Devices and Floor Conditions',
    intro: 'Before naming a framework, we need to know which phones or handhelds are in use, how patchy the signal is inside the building and whether the app talks to scanners or other hardware. Performance, integrations and long-term maintenance then narrow the choice.',
    options: [
      {
        situation: 'You need one shared interface across a mixed fleet of phones and tablets',
        route: 'Flutter',
        tradeoff: 'Hardware plugins need checking on your devices, and Dart is less widely known than JavaScript.',
        link: {
          label: 'Flutter app development',
          href: '/services/custom-app-development/mobile-app-development/flutter',
        },
      },
      {
        situation: 'Your app is mostly forms, lists, maps and standard device features on both platforms',
        route: 'React Native',
        tradeoff: 'Background tracking may need native code.',
        link: {
          label: 'React Native app development',
          href: '/services/custom-app-development/mobile-app-development/react-native',
        },
      },
      {
        situation: 'You rely heavily on Bluetooth, background location or scanner-vendor SDKs',
        route: 'Native (Kotlin and Swift)',
        tradeoff: 'Supporting both platforms means two codebases.',
      },
    ],
    closing: 'If you already own scanners or rugged handhelds, share the model names early so we can check compatibility.',
  },

  timing: {
    eyebrow: {
      icon: 'clock',
      label: 'When to build',
    },
    title: 'When Does a Mississauga Operation Need Its Own App?',
    items: [
      {
        icon: 'file-check',
        lead: 'Paper pick sheets and inspection forms arrive late or incomplete.',
        body: 'Required fields, timestamps and photos capture the record while the work is happening.',
      },
      {
        icon: 'truck',
        lead: 'Dispatchers keep phoning drivers for status.',
        body: 'Drivers update each stop once, and dispatch, the dock and your customers see the same status.',
      },
      {
        icon: 'wifi-off',
        lead: 'Signal drops inside the building or at the dock.',
        body: 'An offline-capable app stores scans and entries, then syncs when a connection returns.',
      },
      {
        icon: 'message',
        lead: 'Your crew reads more than one language.',
        body: 'Instructions, forms and alerts in the right language, including right-to-left layouts, cut mistakes and repeat questions.',
      },
      {
        icon: 'repeat',
        lead: 'The same data is typed twice.',
        body: 'Connecting the app to your warehouse or ERP system can remove re-entry and its errors.',
      },
    ],
  },

  process: {
    eyebrow: {
      icon: 'workflow',
      label: 'How we work',
    },
    title: 'From Floor Workflow to Rollout',
    stages: [
      {
        name: 'Discover',
        happens: 'We walk through the current job with your supervisors and crew on video calls, including what changes on a busy shift.',
        decide: 'Which task the first release replaces.',
      },
      {
        name: 'Plan',
        happens: 'We define roles, offline rules, languages, devices and integrations.',
        decide: 'Scope, platforms and the access you must provide.',
      },
      {
        name: 'Design',
        happens: 'We prototype scan, checklist and status screens built for quick use.',
        decide: 'Approve flows after the crew has tried them.',
      },
      {
        name: 'Build and integrate',
        happens: 'We develop the app, panel and system connections.',
        decide: 'Review working builds and set priorities.',
      },
      {
        name: 'Pilot',
        happens: 'We release test builds to one shift, dock or route.',
        decide: 'What to fix before wider rollout.',
      },
      {
        name: 'Launch and improve',
        happens: 'We support the rollout and review feedback with you.',
        decide: 'Which teams or features come next.',
      },
    ],
    footnote: 'Your team does the on-site testing with our remote support. Mississauga is 9.5 to 10.5 hours behind Hyderabad, so we agree fixed call windows and share written updates and recorded walkthroughs in between.',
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
          'Decide whether the iPhone app is for the public or only your staff and partners, because that affects how it is distributed. Enrol under the owning company.',
        facts: [
          { k: 'Plan early', v: 'Organisation account' },
          { k: 'Confirm', v: 'Enrolment requirements' },
          { k: 'Access', v: 'Account ownership' },
        ],
        source: {
          label: 'Apple: program enrollment',
          href: 'https://developer.apple.com/help/account/membership/program-enrollment/',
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
        title: 'Canadian privacy law',
        body:
          'Location tracking, photos, scan histories and staff records can be personal information. In Ontario, the federal PIPEDA generally applies to private-sector commercial activity and also covers information that crosses a border, and PHIPA covers personal health information held by health custodians. Review notices, access and storage with your legal team, including how employee data is handled.',
        facts: [
          { k: 'Review', v: 'Data collected' },
          { k: 'Decide', v: 'Hosting location' },
          { k: 'Check', v: 'Cross-border access' },
        ],
        source: {
          label: 'Privacy Commissioner: privacy laws in Canada',
          href: 'https://www.priv.gc.ca/en/privacy-topics/privacy-laws-in-canada/02_05_d_15/',
        },
      },
    ],
    recheck:
      'Customer sites, warehouses and plants may restrict phones, cameras or data storage. Confirm those rules, and recheck store requirements, before rollout.',
    tagline: 'Prepare · Test · Release',
    featuredIndex: 1,
  },

  why: {
    eyebrow: {
      icon: 'sparkles',
      label: 'Why Bixeltek',
    },
    title: 'Why Bring Your Mississauga App Project to Bixeltek?',
    intro:
      'A warehouse, plant or delivery app only works if it fits how the shift is really run: on a handheld, under time pressure and sometimes without a signal. We start from the task your crew performs today, then settle offline rules, languages, devices and integrations while they are still cheap to change. Because we work remotely, you get video walkthroughs, shared prototypes and test builds to review at each stage.',
    pillars: [
      {
        lead: 'The job comes first.',
        body: 'We study how the task is done on the floor before suggesting screens or technology, so the app fits the work and not the other way round.',
      },
      {
        lead: 'Languages planned from the start.',
        body: 'English, right-to-left languages such as Arabic and Urdu, and any others your crew reads are discussed during planning, when they are cheaper to add.',
      },
      {
        lead: 'One scope for app, panel and systems.',
        body: 'The mobile app, supervisor view and integrations are planned together, so nothing is left to the end.',
      },
      {
        lead: 'Clear remote communication.',
        body: 'Based in Hyderabad, India, we work with Mississauga teams through fixed call windows, shared designs and regular test builds, with written updates between calls.',
      },
    ],
    localities: {
      heading: 'We work remotely with businesses across',
      city: 'Mississauga',
      areas: [
        'City Centre',
        'Airport Corporate Centre',
        'Meadowvale',
        'Port Credit',
        'Streetsville',
      ],
      link: {
        label: 'our Mississauga services',
        href: '/canada/mississauga',
      },
      mapImage: mississaugaMapImg.src,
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
    title: 'Mississauga Services to Pair With Your App',
    intro: 'Your app may need a back office, a website and a way to reach buyers. These services cover each.',
    cards: [
      {
        title: 'Web Design & Development in Mississauga',
        description: 'Present your services and explain who the app is for.',
        linkText: 'Explore Web Design in Mississauga',
        destination: '/mississauga/web-design',
      },
      {
        title: 'Google Ads Management in Mississauga',
        description: 'Reach people actively looking for your service.',
        linkText: 'Explore Google Ads in Mississauga',
        destination: '/mississauga/google-ads',
      },
      {
        title: 'Meta Ads Management',
        description: 'Keep customers informed about your service and app on Facebook and Instagram.',
        linkText: 'Explore Meta Ads Management',
        destination: '/services/meta-ads',
      },
      {
        title: 'SEO Services in Mississauga',
        description: 'Help buyers find your business through search.',
        linkText: 'Explore SEO in Mississauga',
        destination: '/mississauga/seo-services',
      },
      {
        title: 'Ecommerce Development',
        description: 'Connect your mobile app with a fast online storefront and checkout.',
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
    title: 'Mississauga App Development Questions',
    items: [
      {
        q: 'What affects the cost of a Mississauga warehouse or logistics app?',
        a: 'Offline behaviour, user roles, device features, integrations and reporting have a large effect. We estimate against a defined first release, so the figure is tied to a written scope.',
      },
      {
        q: 'Can the app work without a signal inside the building?',
        a: 'It can be designed to save selected tasks on the device and sync later. We agree which functions work offline and how conflicting updates are handled.',
      },
      {
        q: 'Do we need both Android and iOS?',
        a: 'Not always. The phones or handhelds your drivers, pickers and supervisors carry decide it, and starting on one platform can shorten the first release. We check this before recommending either.',
      },
      {
        q: 'Can it connect to our ERP or warehouse system?',
        a: 'Often, if the system provides an API or another supported connection. We check access and documentation before including it in scope.',
      },
      {
        q: 'Can the app support Arabic, Urdu and other languages?',
        a: 'Yes. English and right-to-left languages such as Arabic and Urdu can be planned from the start, along with any other language your crew reads. Each language adds content and testing, so we suggest agreeing early who approves the wording.',
      },
      {
        q: 'Do you have an office in Mississauga, and how does the time difference work?',
        a: 'No. Our team is based in Hyderabad, India, and works with Mississauga clients remotely. Mississauga is 9.5 to 10.5 hours behind, so we agree fixed call windows and share written updates, designs and test builds in between.',
      },
      {
        q: 'Which privacy law applies to our app?',
        a: 'In Ontario, PIPEDA generally applies to private-sector commercial activity, and PHIPA covers personal health information held by health custodians. Which applies to you depends on your organisation. We raise hosting location and data access during planning, including who on our team can reach production data, and we recommend taking legal advice alongside the technical plan.',
      },
      {
        q: 'Who owns the code and the store accounts?',
        a: 'We recommend registering the Apple and Google accounts under your company from the start. Ownership of source code and design files is agreed in writing before work begins.',
      },
      {
        q: 'Do you support the app after rollout?',
        a: 'Yes. Support can cover fixes, operating-system updates and new features, with terms agreed for each project.',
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
    title: 'Which Mississauga Workflow Should Your App Fix First?',
    body: 'Tell us who does the task, where they do it, what devices they use and which system needs the result. We will discuss a first release and what an estimate requires.',
    primary: {
      label: 'Plan Your Mississauga App',
      kind: 'book',
      source: 'final-cta',
    },
    footerLine: 'Bixeltek · Hyderabad, India · Android and iOS app development',
  },
}

export default data