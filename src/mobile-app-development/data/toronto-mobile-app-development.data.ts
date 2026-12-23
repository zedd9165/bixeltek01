import type { PageData } from './types'
import guerrAppHeroImg from '@/assets/mobile-app/guerr-app-hero.jpg'
import guerrCaseStudyImg from '@/assets/guerr-case-study.jpeg'
import torontoMapImg from '@/assets/mobile-app/toronto-map-ui.jpg'

/**
 * Toronto x Mobile App Development.
 * Same PageData structure as the Hyderabad, Dammam, Jeddah and Vancouver pages, including
 * trust, why.localities, supportingLine, trustLine and finalCta.footerLine.
 *
 * LOCAL ANGLE USED ON THIS PAGE (from research, December 2026):
 * - Toronto is Canada's financial hub and a large technology, AI and health-innovation
 *   centre, so the page leads with fintech and health apps, where security, privacy and
 *   accessibility come up early.
 * - The Greater Toronto Area is a major freight cluster: Pearson Airport, rail and
 *   highways, with warehousing and distribution in Mississauga and Brampton. So there is a
 *   logistics, warehouse and delivery app type.
 * - Ontario has no general private-sector privacy statute of its own, so the federal PIPEDA
 *   generally applies to commercial activity, and Ontario's PHIPA covers personal health
 *   information held by health custodians. PIPEDA also covers data that crosses a border.
 * - Ontario's AODA sets accessibility standards, with WCAG referenced for web content. The
 *   page treats accessibility as good practice and tells clients to confirm their own duties.
 * - Hyderabad is 9.5 to 10.5 hours ahead of Toronto (IST UTC+5:30; EST UTC-5, EDT UTC-4).
 * No tech-sector, finance-sector or cargo figures are printed on the page, because they go
 * stale. Add them only with a dated source.
 *
 * CONFIRM BEFORE PUBLISHING:
 * 1. Bixeltek has built, or can build, apps for financial and health-technology clients
 *    with the client's own security and compliance steps. The page claims NO regulatory
 *    certification, bank integration or health-records experience. Keep it that way.
 * 2. Bixeltek designs to accessible-design practice (readable text, contrast, screen-reader
 *    labels) as the services copy says. Confirm, or soften.
 * 3. Bixeltek can deliver Interac and Apple Pay, push notifications, and CRM, booking or
 *    inventory integrations (services chips).
 * 4. Bixeltek can deliver multilingual interfaces, including French (training app type, FAQ).
 * 5. The area names in why.localities (Financial District, King West, Liberty Village,
 *    Yorkville, Mississauga) are the ones you want to feature. None is a claim of a local
 *    office. Mississauga is included because the Toronto city page lists it as a service area.
 * 6. No Toronto office, local team, site visits, Canadian phone number, or fintech, health
 *    or logistics client experience is claimed.
 * 7. Guerr is not presented as a Toronto client. Confirm the client approved the quote.
 * 8. Add the map image asset: @/assets/mobile-app/toronto-map-ui.jpg
 * 9. URL pattern: this file uses /canada/toronto/. Confirm the pattern, and confirm that
 *    the pages linked from breadcrumb, why.localities.link and connected.cards exist
 *    before publishing.
 * 10. The "Trusted by businesses across India, North America and Saudi Arabia"
 *     claim (trust.heading) is backed by real clients in all three regions.
 * 11. Code, design file and store account ownership terms in the FAQ match
 *     Bixeltek's standard contract.
 * 12. The Apple enrolment details and the Google Play closed-testing figures in the
 *     launch section (copied from the Hyderabad page) are still current.
 * 13. Privacy and accessibility wording in the launch section and FAQ has had a light legal
 *     read. In particular, confirm Ontario has still not enacted its own private-sector
 *     privacy law, and check the AODA wording. The copy says which rules may apply and
 *     recommends legal advice, and states no compliance conclusion.
 * 14. The only case study is Guerr, a commerce app. A fintech, health or logistics project
 *     would be a stronger proof point for this page.
 * 15. Bixeltek works alongside a client's in-house engineers and builds from a client's
 *     existing design files (services, timing, FAQ say so).
 * 16. Bixeltek agrees fixed call windows with Toronto teams, and shares written updates and
 *     recorded walkthroughs between calls (process.footnote, why.pillars, FAQ).
 * 17. services.footnote links to /services/custom-app-development/mobile-application,
 *     while the technology links use /services/custom-app-development/mobile-app-development/.
 *     Confirm both resolve.
 */

const data: PageData = {
  meta: {
    slug: '/canada/toronto/mobile-app-development',
    title: 'Mobile App Development Company in Toronto | Bixeltek',
    description: 'Android and iOS apps for Toronto fintech, health, retail and logistics teams: Flutter, React Native, API integrations and store launch, built remotely by Bixeltek.',
    primaryKeyword: 'mobile app development company in Toronto',
    canonical: 'https://bixeltek.com/canada/toronto/mobile-app-development',
    secondaryKeywords: [
      'mobile app development Toronto',
      'app development company in Toronto',
      'app developers in Toronto',
      'Android app development Toronto',
      'iOS app development Toronto',
      'fintech app development Toronto',
      'Flutter app development Toronto',
      'React Native app development Toronto',
    ],
    supportingTerms: [
      'MVP development',
      'fintech app',
      'health app',
      'warehouse and delivery tracking',
      'GTA logistics',
      'accessible app design',
      'AODA',
      'PIPEDA',
      'PHIPA',
      'Interac payments',
      'API integration',
      'App Store release',
      'Google Play release',
      'post-launch support',
    ],
  },

  service: {
    name: 'Mobile App Development',
    city: 'Toronto',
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
      label: 'Toronto',
      href: '/canada/toronto',
    },
    {
      label: 'Mobile App Development',
      href: '/canada/toronto/mobile-app-development',
    },
  ],

  hero: {
    eyebrow: {
      icon: 'smartphone',
      label: 'Mobile App Development · Toronto',
    },
    title: {
      rest: 'Mobile app development company in',
      highlight: 'Toronto',
    },
    intro:
      'We design and build Android and iOS apps for Toronto startups, financial and health-technology teams, retailers and Greater Toronto Area logistics businesses. Bring us a product idea, a customer journey that still lives on the web, or an app that needs more engineering hands, and we will help you define the first release and what it must connect to.',
    supportingLine:
      'Fintech and health products · GTA logistics tools · Accessible design · Canadian privacy planning · API integrations',
    trustLine:
      'Delivered remotely from Hyderabad for teams in Toronto',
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
    title: 'Apps for Toronto’s Finance, Health and Logistics Businesses',
    intro: 'Toronto is Canada’s financial hub, a large technology and health-innovation centre, and the heart of the Greater Toronto Area’s airport, rail and warehouse cluster. Apps built here often handle money, health information or freight, so security, privacy and accessibility come up early. These are the kinds we build.',
    items: [
      {
        icon: 'briefcase-business',
        title: 'Fintech & Financial Service Apps',
        body: 'Account dashboards, onboarding flows, payment screens and notifications, built around the security and approval steps your compliance team sets.',
        audience: 'Fintech startups · Financial services · Advisory firms',
        visual: 'operations',
      },
      {
        icon: 'calendar-check',
        title: 'Health & Wellness Apps',
        body: 'Appointment booking, reminders, secure messaging and member accounts, planned around how your organisation handles personal health information.',
        audience: 'Clinics · Digital health · Wellness providers',
        visual: 'booking',
      },
      {
        icon: 'truck',
        title: 'Logistics, Warehouse & Delivery Apps',
        body: 'Job assignment, driver and shipment status, warehouse scanning, location updates and proof of delivery with photos and signatures.',
        audience: 'Freight and 3PL · Distribution · Couriers',
        visual: 'delivery',
      },
      {
        icon: 'shopping-bag',
        title: 'Retail & Ecommerce Apps',
        body: 'Mobile shopping experiences with catalogues, secure checkout, payment integrations, order tracking and customer accounts.',
        audience: 'Retail brands · Food and beverage · D2C',
        visual: 'ecommerce',
      },
      {
        icon: 'store',
        title: 'Startup, AI & Marketplace Apps',
        body: 'A first version built around the one journey that tests your idea, with accounts, payments, listings and an admin panel behind it.',
        audience: 'Startups · AI products · Marketplaces',
        visual: 'marketplace',
      },
      {
        icon: 'graduation-cap',
        title: 'Training & Learning Apps',
        body: 'Onboarding, course modules, assessments and certification tracking, in English and, where needed, French or other languages.',
        audience: 'Employers · Training providers · HR',
        visual: 'education',
      },
    ],
    closing: {
      title: 'Need Security or Compliance Steps Built In?',
      body: 'Tell us which review, approval or data-handling steps your compliance or legal team requires. We will plan them into the first release scope.',
      link: { label: 'Explore how we build products', href: '/services/build' },
    },
    cta: {
      label: 'Share Your Requirements',
      kind: 'book',
      source: 'app-types',
    },
    transition: 'Once the job is clear, the next step is choosing the right technology to power it.',
  },

  services: {
    eyebrow: {
      icon: 'layers',
      label: 'What a project includes',
    },
    title: 'App Development Scope for Secure, Fast-Moving Products',
    intro: 'A shipped app is more than its screens. Your project can draw on the following:',
    items: [
      {
        icon: 'compass',
        title: 'Product discovery',
        body: 'We define user roles, core journeys and a clear boundary for the first release.',
        visual: 'roles',
      },
      {
        icon: 'layout',
        title: 'Accessible app UI/UX design',
        body: 'We create wireframes and interface designs for each key task, with readable text, clear contrast and screen-reader labels in mind, or build from your existing design files.',
        visual: 'wireframe',
      },
      {
        icon: 'smartphone',
        title: 'Android and iOS app development',
        body: 'We build apps for Android phones and iPhones, natively or from a shared codebase, depending on your features and who will maintain the app.',
        visual: 'platforms',
      },
      {
        icon: 'server',
        title: 'Backend, APIs and admin panel',
        body: 'We build the server side that stores data and manages accounts, plus the admin panel your team uses to run the app.',
        visual: 'server',
      },
      {
        icon: 'plug',
        title: 'Integrations',
        body: 'We connect payments, maps, push notifications, CRM, booking and inventory systems, where those systems allow a connection.',
        chips: [
          'Payment gateways',
          'Interac',
          'Apple Pay',
          'Maps',
          'Push notifications',
          'CRM',
          'Booking system',
          'Inventory',
        ],
        visual: 'chips',
      },
      {
        icon: 'rocket',
        title: 'Testing and store release',
        body: 'We check the app on supported devices, prepare production builds and store listing assets, and support the submission.',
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
      label: 'Request a Scoped Estimate',
      kind: 'book',
      source: 'services',
    },
  },

  route: {
    eyebrow: {
      icon: 'code',
      label: 'Choosing the technology',
    },
    title: 'Flutter, React Native or Native: Which Fits Your App?',
    intro: 'The right choice depends on what the app must do and who will maintain it. Device features, performance, integrations and your own team’s skills all count.',
    options: [
      {
        situation: 'You need Android and iOS with a highly customised interface and quick design iteration',
        route: 'Flutter',
        tradeoff: 'Dart is less widely known than JavaScript, so plan for who will maintain it.',
        link: {
          label: 'Flutter app development',
          href: '/services/custom-app-development/mobile-app-development/flutter',
        },
      },
      {
        situation: 'You need both platforms from one codebase and your team already works in JavaScript or React',
        route: 'React Native',
        tradeoff: 'Some device features may need native code.',
        link: {
          label: 'React Native app development',
          href: '/services/custom-app-development/mobile-app-development/react-native',
        },
      },
      {
        situation: 'The app relies heavily on one platform’s hardware or newest features',
        route: 'Native development',
        tradeoff: 'Two platforms mean two codebases.',
      },
    ],
    closing: 'We recommend a route after reviewing your features and your team, not before.',
  },

  timing: {
    eyebrow: {
      icon: 'clock',
      label: 'When to build',
    },
    title: 'When Is It the Right Time to Build?',
    items: [
      {
        icon: 'flask',
        lead: 'You are testing a new product.',
        body: 'A minimum viable product (MVP) puts one core journey in front of real users.',
      },
      {
        icon: 'cart',
        lead: 'Your customers repeat the same task often.',
        body: 'A booking, ordering or account app shortens that task and keeps you in front of them with notifications.',
      },
      {
        icon: 'truck',
        lead: 'Drivers, dispatchers and warehouse staff coordinate by phone and message.',
        body: 'A delivery or warehouse app captures status at the source, so everyone with permission sees the same picture.',
      },
      {
        icon: 'layers',
        lead: 'You already run a web platform or software product.',
        body: 'A mobile app can give your users faster access to the features they use most, with notifications and saved preferences.',
      },
      {
        icon: 'refresh',
        lead: 'Your current app is slow, unstable or hard to change.',
        body: 'An audit shows whether to repair, modernise or rebuild.',
      },
    ],
  },

  process: {
    eyebrow: {
      icon: 'workflow',
      label: 'How we work',
    },
    title: 'From Product Brief to Store Release',
    stages: [
      {
        name: 'Discover',
        happens: 'We study users, goals and essential workflows with you on video calls.',
        decide: 'The problem the first release must solve.',
      },
      {
        name: 'Plan',
        happens: 'We map journeys, integrations, platforms, data handling and architecture.',
        decide: 'Scope, priorities and platforms.',
      },
      {
        name: 'Design',
        happens: 'We create wireframes and interface designs, or review the ones you bring.',
        decide: 'The screens and flows to build.',
      },
      {
        name: 'Build and integrate',
        happens: 'We develop the app, backend and connections.',
        decide: 'Changes in priority as you review working builds.',
      },
      {
        name: 'Test and prepare',
        happens: 'We test key flows, fix issues and prepare builds.',
        decide: 'Readiness to release.',
      },
      {
        name: 'Launch and improve',
        happens: 'We support store release and review feedback with you.',
        decide: 'What to improve next.',
      },
    ],
    footnote: 'Toronto is 9.5 to 10.5 hours behind Hyderabad. Your morning is our evening, so we agree fixed call windows and use shared designs and recorded walkthroughs in between.',
    cta: {
      label: 'Send Us Your Feature List',
      kind: 'book',
      source: 'process-timeline',
    },
  },

  launch: {
    eyebrow: {
      icon: 'shield',
      label: 'Launch readiness',
    },
    title: 'Sort These Out Before They Delay Your Launch',
    items: [
      {
        icon: 'apple',
        tag: 'App Store',
        title: 'Apple developer account',
        body:
          "To enrol as an organisation, your company needs a legal entity, a D-U-N-S Number, a work email and a working website. Start early, in your company's name.",
        facts: [
          { k: 'Fee', v: 'US$99 a year' },
          { k: 'Needs', v: 'D-U-N-S Number' },
          { k: 'Enrol as', v: 'Organisation' },
        ],
        source: {
          label: 'Apple: program enrollment',
          href: 'https://developer.apple.com/help/account/membership/program-enrollment/',
        },
      },
      {
        icon: 'play',
        tag: 'Google Play',
        title: 'Google Play testing',
        body:
          'Personal developer accounts created after 13 November 2023 must run a closed test before applying for public release. Check your account type before you fix a launch date.',
        facts: [
          { k: 'Testers', v: 'At least 12' },
          { k: 'Duration', v: '14 continuous days' },
          { k: 'Applies to', v: 'Personal accounts' },
        ],
        source: {
          label: 'Google Play Console Help',
          href: 'https://support.google.com/googleplay/android-developer/answer/14151465?hl=en',
        },
      },
      {
        icon: 'lock',
        tag: 'Privacy',
        title: 'Privacy and accessibility in Ontario',
        body:
          'Ontario has no general private-sector privacy law of its own, so the federal PIPEDA generally applies to commercial activity, and it also covers personal information that crosses a border. Ontario’s PHIPA covers personal health information held by health custodians, and the AODA sets accessibility standards for web content. Plan consent screens, access controls and accessible design now, and take legal advice on which rules apply to you.',
        facts: [
          { k: 'Plan', v: 'Consent screens' },
          { k: 'Plan', v: 'Access controls' },
          { k: 'Check', v: 'Accessibility (AODA)' },
        ],
        source: {
          label: 'Privacy Commissioner: privacy laws in Canada',
          href: 'https://www.priv.gc.ca/en/privacy-topics/privacy-laws-in-canada/02_05_d_15/',
        },
      },
    ],
    recheck: 'These rules change. Recheck the Apple, Google Play, privacy and accessibility requirements before you lock a launch date.',
    tagline: 'Enrol · Test · Comply',
    featuredIndex: 1,
  },

  why: {
    eyebrow: {
      icon: 'sparkles',
      label: 'Why Bixeltek',
    },
    title: 'Why Bring Your Toronto App Project to Bixeltek?',
    intro:
      'Toronto businesses often build in finance, health and freight, where an app has to be secure and clear before it is clever. We start with the job the app has to do, then plan the screens, backend, data handling and integrations as one product. Because we work remotely, you get shared prototypes, recorded walkthroughs and test builds to review at each stage.',
    pillars: [
      {
        lead: 'Product before framework.',
        body: 'We choose technology after we understand the job the app must do and who will maintain it.',
      },
      {
        lead: 'The systems around the app.',
        body: 'We scope APIs, admin tools and integrations alongside the screens, so one plan covers the whole product.',
      },
      {
        lead: 'Privacy and access planned early.',
        body: 'We raise consent, data access and hosting during planning, including who on our team can reach production data, while they are still cheap to settle.',
      },
      {
        lead: 'Clear remote communication.',
        body: 'Based in Hyderabad, India, we work with Toronto teams through fixed call windows, shared designs and regular test builds, with written updates between calls.',
      },
    ],
    localities: {
      heading: 'We work remotely with businesses across',
      city: 'Toronto',
      areas: [
        'Financial District',
        'King West',
        'Liberty Village',
        'Yorkville',
        'Mississauga',
      ],
      link: {
        label: 'our Toronto services',
        href: '/canada/toronto',
      },
      mapImage: torontoMapImg.src,
    },
    cta: {
      label: 'Book a Discovery Call',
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
    title: 'What Your App May Need Around It',
    intro: 'Mobile apps rarely work alone. These services cover the web applications, website, search, advertising and automation around your app.',
    cards: [
      {
        title: 'Web Design & Development in Toronto',
        description: 'A high-converting website that explains and promotes your app to turn visitors into users.',
        linkText: 'Explore Web Design in Toronto',
        destination: '/toronto/web-design',
      },
      {
        title: 'Google Ads Management in Toronto',
        description: 'Capture high-intent search demand and drive qualified app installs or enquiries.',
        linkText: 'Explore Google Ads in Toronto',
        destination: '/toronto/google-ads-management',
      },
      {
        title: 'Meta Ads Management',
        description: 'Paid social campaigns on Facebook and Instagram to introduce your app and grow user acquisition.',
        linkText: 'Explore Meta Ads Management',
        destination: '/services/meta-ads',
      },
      {
        title: 'SEO Services in Toronto',
        description: 'Build organic discovery among people searching for your app, category and services.',
        linkText: 'Explore SEO in Toronto',
        destination: '/toronto/seo-services',
      },
      {
        title: 'Ecommerce Development',
        description: 'Connect your mobile app with an online storefront, catalogue, and checkout.',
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
    title: 'Questions About App Development in Toronto',
    items: [
      {
        q: 'How much does it cost to develop a mobile app in Toronto?',
        a: 'Cost depends on the number of platforms, user roles, screens, integrations and backend work. Design complexity, security requirements, testing and support also affect it. We estimate after defining your first release, so the figure matches a written scope.',
      },
      {
        q: 'How long does app development take?',
        a: 'A focused first release takes less time than a multi-role product with several integrations. We set the timeline once features and dependencies are clear. Include store account setup, testing and any internal compliance review in your launch date.',
      },
      {
        q: 'Do I need both Android and iOS at launch?',
        a: 'Not always. If most of your users are on one platform, starting there can shorten the first release. We look at your audience and devices before recommending either.',
      },
      {
        q: 'Can you work with our in-house team or existing designs?',
        a: 'Yes. We can build from your design files, design with you, or work alongside your own engineers. We agree who owns which part of the codebase, and how reviews and releases are handled, before work begins.',
      },
      {
        q: 'Can the app connect to our existing software?',
        a: 'Often, if the system provides an API or another supported connection. We check access and documentation before including it in scope.',
      },
      {
        q: 'Do you have an office in Toronto, and how does the time difference work?',
        a: 'No. Our team is based in Hyderabad, India, and works with Toronto clients remotely. Toronto is 9.5 to 10.5 hours behind, so we agree fixed call windows and share written updates, designs and test builds in between.',
      },
      {
        q: 'Which privacy law applies to our app?',
        a: 'In Ontario, PIPEDA generally applies to private-sector commercial activity, and PHIPA covers personal health information held by health custodians. Which applies to you depends on your organisation. We raise hosting location and data access during planning, including who on our team can reach production data, and we recommend taking legal advice alongside the technical plan.',
      },
      {
        q: 'Does the app need to meet Ontario accessibility rules?',
        a: 'Ontario’s AODA sets accessibility standards for organisations, and its web-content rules refer to the WCAG guidelines. Whether and how they apply to your app depends on your organisation’s size and what the app does, so confirm your obligations. We plan readable text, clear contrast and screen-reader support into the design either way.',
      },
      {
        q: 'Who owns the code and the store accounts?',
        a: 'We recommend registering the Apple and Google accounts under your company from the start. Ownership of source code and design files is agreed in writing before work begins.',
      },
      {
        q: 'Do you support the app after launch?',
        a: 'Yes. Support can cover bug fixes, performance work, operating system updates and new features. The terms are agreed for each project.',
      },
    ],
    helpTitle: 'Still holding back?',
    helpBody: 'Tell us the idea in two lines. A specialist replies with the first questions that matter.',
    helpCta: {
      label: 'Book a call',
      kind: 'book',
      source: 'faq-help',
    },
  },

  finalCta: {
    eyebrow: {
      icon: 'rocket',
      label: 'Start your project',
    },
    title: 'Which Journey Should Your Toronto App Prove First?',
    body: 'Tell us who the app is for and what they need to do. We will discuss the first release, the platforms and what we need for an estimate.',
    primary: {
      label: 'Book an App Scoping Call',
      kind: 'book',
      source: 'final-cta',
    },
    footerLine: 'Bixeltek · Hyderabad, India · Android and iOS app development',
  },
}

export default data