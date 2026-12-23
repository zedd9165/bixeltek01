import type { PageData } from './types'
import guerrAppHeroImg from '@/assets/mobile-app/guerr-app-hero.jpg'
import guerrCaseStudyImg from '@/assets/guerr-case-study.jpeg'
import jeddahMapImg from '@/assets/mobile-app/saudi-arabia-map-ui.jpg'

/**
 * Jeddah x Mobile App Development.
 * Same PageData structure as the Hyderabad and Dammam pages, including why.localities.
 *
 * LOCAL ANGLE USED ON THIS PAGE (from research, December 2026):
 * - Jeddah Islamic Port is the Kingdom's busiest container gateway by TEU share, so a
 *   port-and-freight use case sits next to the hospitality one.
 * - Umrah and Hajj visitors, Ramadan and school-holiday peaks drive seasonal demand,
 *   and visitors already use the government's Nusuk app for permits and bookings.
 * - Jeddah is known for shopping, restaurants and cafes, and the Corniche.
 * - The PDPL covers people physically present in the Kingdom, including visitors.
 * - Hyderabad is 2.5 hours ahead of Jeddah (IST UTC+5:30, Saudi UTC+3).
 * No port volumes, pilgrim numbers or Nusuk user counts are printed on the page, because
 * those figures go stale quickly. Add them only with a dated source.
 *
 * CONFIRM BEFORE PUBLISHING:
 * 1. Bixeltek delivers Arabic and right-to-left (RTL) app interfaces, and can add
 *    further visitor languages if a client asks (FAQ and why.pillars mention this).
 * 2. Bixeltek can deliver GPS, QR / barcode scanning, camera capture, push
 *    notifications, mada and ERP or booking-system integrations (services chips).
 * 3. The district names in why.localities (Al Hamra, Al Rawdah, Al Shati, Al Andalus,
 *    Obhur) are the ones you want to feature. They are real Jeddah districts; none is
 *    a claim of a local office or client.
 * 4. No Jeddah office, local team, site visits, Saudi phone number, hospitality or
 *    port client experience is claimed.
 * 5. Guerr is not presented as a Jeddah client. Confirm the client approved the quote.
 * 6. Add the map image asset: @/assets/mobile-app/jeddah-map-ui.jpg
 * 7. URL pattern: Jeddah is in the Makkah Region, not the Eastern Province. This file
 *    uses /saudi-arabia/jeddah/. Confirm the pattern, and confirm that the pages linked
 *    from breadcrumb, why.localities.link and connected.cards exist before publishing.
 * 8. Publish /saudi-arabia/mobile-app-development before linking to it, if used.
 * 9. The "Trusted by businesses across India, North America and Saudi Arabia" claim
 *    (trust.heading) is backed by real clients in all three regions.
 * 10. Code, design file and store account ownership terms in the FAQ match
 *     Bixeltek's standard contract.
 * 11. The PDPL enforcement date (14 September 2024) and store account requirements in
 *     the launch section are still current.
 * 12. The only case study is Guerr, a commerce app. A hospitality, freight or field
 *     service project would be a stronger proof point for this page.
 * 13. FAQ on Nusuk: the page says an app can sit alongside it and that any connection
 *     depends on the access the platform offers. Do not promise a Nusuk integration.
 * 14. services.footnote links to /services/custom-app-development/mobile-application,
 *     while the technology links use /services/custom-app-development/mobile-app-development/.
 *     Confirm both resolve.
 */

const data: PageData = {
  meta: {
    slug: '/saudi-arabia/jeddah/mobile-app-development',
    title: 'Mobile App Development Company in Jeddah | Bixeltek',
    description: 'Android and iOS apps for Jeddah hospitality, port logistics, retail and service teams: Arabic screens and system integrations, built remotely by Bixeltek.',
    primaryKeyword: 'mobile app development company in Jeddah',
    canonical: 'https://bixeltek.com/saudi-arabia/jeddah/mobile-app-development',
    secondaryKeywords: [
      'mobile app development Jeddah',
      'app development company in Jeddah',
      'app developers in Jeddah',
      'Android app development Jeddah',
      'iOS app development Jeddah',
      'hospitality app development Jeddah',
      'logistics app development Jeddah',
      'booking app development Jeddah',
    ],
    supportingTerms: [
      'booking app',
      'guest request app',
      'freight and shipment tracking',
      'proof of delivery',
      'field reporting',
      'peak season planning',
      'Arabic and English app',
      'multilingual app',
      'right-to-left layout',
      'mada payments',
      'ERP integration',
      'QR and barcode scanning',
      'PDPL',
      'App Store release',
      'Google Play release',
      'post-launch support',
    ],
  },

  service: {
    name: 'Mobile App Development',
    city: 'Jeddah',
    region: 'Makkah Region',
    country: 'SA',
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
      label: 'Jeddah',
      href: '/saudi-arabia/jeddah',
    },
    {
      label: 'Mobile App Development',
      href: '/saudi-arabia/jeddah/mobile-app-development',
    },
  ],

  hero: {
    eyebrow: {
      icon: 'smartphone',
      label: 'Mobile App Development · Jeddah',
    },
    title: {
      rest: 'Mobile app development company in',
      highlight: 'Jeddah',
    },
    intro:
      'We design and build Android and iOS apps for Jeddah businesses that run on bookings, shipments and busy seasons, from hotels and tour operators to freight teams and retailers. Tell us which task still lives in a spreadsheet or a group chat, and we will help you shape an app that people can use in the middle of a shift.',
    supportingLine:
      'Visitor services · Port and freight tracking · Peak-season planning · Arabic and English · System integrations',
    trustLine:
      'Delivered remotely from Hyderabad for teams in Jeddah',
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
    title: 'Apps for Jeddah’s Hospitality, Port and Retail Businesses',
    intro: 'Jeddah combines a busy container port, a steady flow of visitors and a large shopping and dining scene. Apps built for that mix have to cope with seasonal peaks, many languages and teams that are rarely at a desk. These are the kinds we build.',
    items: [
      {
        icon: 'calendar-check',
        title: 'Hospitality & Visitor Service Apps',
        body: 'Bookings, transfer and tour requests, guest messages and status updates in the language the guest reads, with one queue for your team.',
        audience: 'Hotels · Tour operators · Transfer services',
        visual: 'booking',
      },
      {
        icon: 'truck',
        title: 'Port, Freight & Delivery Apps',
        body: 'Job assignment, driver and shipment status, location updates and proof of delivery with photos and signatures.',
        audience: 'Freight forwarders · Clearing agents · Distribution',
        visual: 'delivery',
      },
      {
        icon: 'shopping-bag',
        title: 'Retail, Restaurant & Ordering Apps',
        body: 'Menus and catalogues, repeat orders, loyalty, payments and order tracking for customers who buy on their phones.',
        audience: 'Retail brands · Restaurants and cafes · D2C',
        visual: 'ecommerce',
      },
      {
        icon: 'clipboard-check',
        title: 'Field Service & Facility Apps',
        body: 'Job cards, digital checklists, photo evidence and supervisor sign-off for maintenance and inspection crews.',
        audience: 'Contracting · Facility management · Maintenance',
        visual: 'operations',
      },
      {
        icon: 'graduation-cap',
        title: 'Training & Workforce Apps',
        body: 'Onboarding, service and safety training, short assessments and progress tracking for permanent and seasonal staff in Arabic and English.',
        audience: 'Hospitality groups · Training centres · HR',
        visual: 'education',
      },
      {
        icon: 'store',
        title: 'Marketplace & Experience Apps',
        body: 'Listings, quote requests and an admin panel that connect visitors and residents with tours, rentals and local providers.',
        audience: 'Tourism startups · Marine and leisure · Platforms',
        visual: 'marketplace',
      },
    ],
    closing: {
      title: 'Running Peak Season on WhatsApp?',
      body: 'Send us a screenshot or sample of the booking list, job sheet or shipment tracker your team uses today. It is a practical starting point for the first screens.',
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
    title: 'App Development Scope for Businesses With Busy Seasons',
    intro: 'A booking, freight or service app depends on more than screens. Your project can draw on the following:',
    items: [
      {
        icon: 'compass',
        title: 'Season and workflow mapping',
        body: 'We document who does what in a normal week and in a peak week, including the exceptions that slow the job down.',
        visual: 'roles',
      },
      {
        icon: 'layout',
        title: 'Multilingual UI/UX',
        body: 'We design short, clear flows for phones, with Arabic and English from the start and room for more languages if your visitors need them.',
        visual: 'wireframe',
      },
      {
        icon: 'smartphone',
        title: 'Android and iPhone builds',
        body: 'We choose platforms from the phones your staff, drivers and guests actually carry.',
        visual: 'platforms',
      },
      {
        icon: 'server',
        title: 'Backend and operations panel',
        body: 'We build a web panel where your team manages bookings, jobs, users, roles, files and reports.',
        visual: 'server',
      },
      {
        icon: 'plug',
        title: 'Devices and integrations',
        body: 'We connect payments, maps, notifications, the camera, GPS and code scanning, and link the app to ERP or booking systems where access allows.',
        chips: [
          'Payment gateways',
          'mada',
          'Maps',
          'Push notifications',
          'GPS',
          'QR / barcode',
          'ERP',
          'Booking system',
        ],
        visual: 'chips',
      },
      {
        icon: 'rocket',
        title: 'Trials and store release',
        body: 'We run trials with a small group, such as one front desk, one fleet or one branch, fix what real use exposes, and prepare store assets and submissions.',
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
      label: 'Request a Jeddah App Estimate',
      kind: 'book',
      source: 'services',
    },
  },

  route: {
    eyebrow: {
      icon: 'code',
      label: 'Choosing the technology',
    },
    title: 'Choose Technology Around Your Users and Devices',
    intro: 'Before naming a framework, we need to know who the users are, which phones they carry, which languages they read and whether the app talks to scanners, payment terminals or other hardware. Performance, integrations and long-term maintenance then narrow the choice.',
    options: [
      {
        situation: 'You need one polished, bilingual interface for guests or customers on Android and iOS',
        route: 'Flutter',
        tradeoff: 'Dart is less widely known than JavaScript, so plan for who will maintain it.',
        link: {
          label: 'Flutter app development',
          href: '/services/custom-app-development/mobile-app-development/flutter',
        },
      },
      {
        situation: 'Your app is mostly bookings, orders, lists, maps and standard device features on both platforms',
        route: 'React Native',
        tradeoff: 'Some device features, such as background tracking, may need native code.',
        link: {
          label: 'React Native app development',
          href: '/services/custom-app-development/mobile-app-development/react-native',
        },
      },
      {
        situation: 'You rely heavily on Bluetooth, background location or vendor SDKs',
        route: 'Native (Kotlin and Swift)',
        tradeoff: 'Supporting both platforms means two codebases.',
      },
    ],
    closing: 'If the app must work with payment terminals, scanners or hotel and booking systems, share the names early so we can check compatibility.',
  },

  timing: {
    eyebrow: {
      icon: 'clock',
      label: 'When to build',
    },
    title: 'When Does a Jeddah Business Need Its Own App?',
    items: [
      {
        icon: 'calendar-check',
        lead: 'Peak weeks bury your phone and chat inbox.',
        body: 'A booking or request app takes orders around the clock and gives your team one queue to work from.',
      },
      {
        icon: 'truck',
        lead: 'Shipment and job status travels by message.',
        body: 'Drivers and clearing teams update each stage once, and everyone with permission can see it.',
      },
      {
        icon: 'message',
        lead: 'Your guests and staff read different languages.',
        body: 'Screens, notifications and forms in the right language cut repeat questions and errors.',
      },
      {
        icon: 'repeat',
        lead: 'The same data is typed twice.',
        body: 'Connecting the app to your business system can remove re-entry and its errors.',
      },
      {
        icon: 'refresh-cw',
        lead: 'Off-the-shelf software no longer fits.',
        body: 'Custom development makes sense when workarounds cost more than building what you need.',
      },
    ],
  },

  process: {
    eyebrow: {
      icon: 'workflow',
      label: 'How we work',
    },
    title: 'From Busy-Week Workflow to Rollout',
    stages: [
      {
        name: 'Discover',
        happens: 'We walk through the current job with your managers and staff on video calls, including what changes in a peak week.',
        decide: 'Which task the first release replaces.',
      },
      {
        name: 'Plan',
        happens: 'We define roles, languages, devices and integrations.',
        decide: 'Scope, platforms and the access you must provide.',
      },
      {
        name: 'Design',
        happens: 'We prototype the key screens in Arabic and English, built for quick use.',
        decide: 'Approve flows after staff or guests have tried them.',
      },
      {
        name: 'Build and integrate',
        happens: 'We develop the app, panel and system connections.',
        decide: 'Review working builds and set priorities.',
      },
      {
        name: 'Pilot',
        happens: 'We release test builds to one branch, desk or route.',
        decide: 'What to fix before wider rollout.',
      },
      {
        name: 'Launch and improve',
        happens: 'We support the rollout and review feedback with you.',
        decide: 'Which teams or features come next.',
      },
    ],
    footnote: 'Your team does the on-site testing with our remote support. If your business has a peak season, plan the pilot well before it starts.',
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
        tag: 'PDPL',
        title: 'Saudi Personal Data Protection Law',
        body:
          'Apps that serve visitors can hold passport details, location and payment data, and the PDPL covers people present in the Kingdom, including visitors. It has been enforceable since 14 September 2024, so review notices, access, storage and any transfer outside the Kingdom with your legal team.',
        facts: [
          { k: 'Review', v: 'Visitor and staff data' },
          { k: 'Decide', v: 'Hosting location' },
          { k: 'Check', v: 'Transfer conditions' },
        ],
      },
    ],
    recheck:
      'Hotels, ports and client sites may restrict phones, cameras or data storage. Confirm those rules, and recheck store requirements, before rollout.',
    tagline: 'Prepare · Test · Release',
    featuredIndex: 1,
  },

  why: {
    eyebrow: {
      icon: 'sparkles',
      label: 'Why Bixeltek',
    },
    title: 'Why Bring Your Jeddah App Project to Bixeltek?',
    intro:
      'In Jeddah, one app may have to serve a Ramadan rush, a pilgrim-season peak and an ordinary Tuesday. We start from how the job is done today and what changes in a busy week, then settle languages, devices and integrations while they are still cheap to change. Because we work remotely, you get video walkthroughs, shared prototypes and test builds to review at each stage.',
    pillars: [
      {
        lead: 'Peak weeks planned in.',
        body: 'We ask what happens in your busiest weeks before we design, so booking, dispatch and support flows hold up when volume rises.',
      },
      {
        lead: 'Built for more than one language.',
        body: 'Arabic and English layouts are planned from the start, and we flag early when further languages need more content and testing.',
      },
      {
        lead: 'One scope for app, panel and systems.',
        body: 'The mobile app, team panel and integrations are planned together, so nothing is left to the end.',
      },
      {
        lead: 'Clear remote communication.',
        body: 'Based in Hyderabad, India, 2.5 hours ahead of Jeddah, we work with Jeddah teams through scheduled calls, shared designs and regular test builds.',
      },
    ],
    localities: {
      heading: 'We work remotely with businesses across',
      city: 'Jeddah',
      areas: [
        'Al Hamra',
        'Al Rawdah',
        'Al Shati',
        'Al Andalus',
        'Obhur',
      ],
      link: {
        label: 'our Jeddah services',
        href: '/saudi-arabia/jeddah',
      },
      mapImage: jeddahMapImg.src,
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
    title: 'Jeddah Services to Pair With Your App',
    intro: 'Your app may need a back office, a website and a way to reach buyers. These services cover each.',
    cards: [
      {
        title: 'Web Design & Development',
        description: 'Present your services and explain who the app is for.',
        linkText: 'Explore Web Design',
        destination: '/services/web-design',
      },
      {
        title: 'Google Ads Management',
        description: 'Reach people actively looking for your service.',
        linkText: 'Explore Google Ads',
        destination: '/services/google-ads',
      },
      {
        title: 'Meta Ads Management',
        description: 'Run paid social campaigns on Facebook and Instagram to introduce your app.',
        linkText: 'Explore Meta Ads',
        destination: '/services/meta-ads',
      },
      {
        title: 'SEO Services',
        description: 'Help buyers and visitors find your business through search.',
        linkText: 'Explore SEO',
        destination: '/services/seo-services',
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
    title: 'Jeddah App Development Questions',
    items: [
      {
        q: 'What affects the cost of a Jeddah business app?',
        a: 'User roles, languages, device features, integrations and reporting have a large effect. We estimate against a defined first release, so the figure is tied to a written scope.',
      },
      {
        q: 'Can the app cope with our busiest weeks?',
        a: 'We ask for your expected peak usage during planning and test the main flows against it before launch, so the app is sized for your busiest weeks and not an average one.',
      },
      {
        q: 'Do we need both Android and iOS?',
        a: 'Not always. The phones your guests, drivers or staff carry decide it, and starting on one platform can shorten the first release. We check this before recommending either.',
      },
      {
        q: 'Can the app support Arabic, English and other languages?',
        a: 'Arabic and English, including right-to-left layouts, can be planned from the start. If your guests or staff need more languages, tell us early, because each one adds content and testing. We suggest agreeing early who approves the wording.',
      },
      {
        q: 'Can it connect to our booking, ERP or freight systems?',
        a: 'Often, if the system provides an API or another supported connection. We check access and documentation before including it in scope.',
      },
      {
        q: 'Does an app for pilgrim or visitor services need to work with Nusuk?',
        a: 'Nusuk is the Ministry of Hajj and Umrah’s official platform for permits and many visitor services. A business app can handle your own services, such as stays, transfers or tours, alongside it. Any connection to a government platform depends on the access it offers, so we check that before including it in scope.',
      },
      {
        q: 'Do you have an office in Jeddah?',
        a: 'No. Our team is based in Hyderabad, India, and works with Jeddah clients remotely through calls, shared designs and test builds.',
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
    helpTitle: 'Not sure what to build first?',
    helpBody: 'Tell us which task causes the most delay in your busiest weeks, and we will start there.',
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
    title: 'Which Jeddah Workflow Should Your App Fix First?',
    body: 'Tell us who does the task, where they do it, what devices they use and which system needs the result. We will discuss a first release and what an estimate requires.',
    primary: {
      label: 'Plan Your Jeddah App',
      kind: 'book',
      source: 'final-cta',
    },
    footerLine: 'Bixeltek · Hyderabad, India · Android and iOS app development',
  },
}

export default data