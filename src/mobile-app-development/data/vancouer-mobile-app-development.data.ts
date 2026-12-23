import type { PageData } from './types'
import guerrAppHeroImg from '@/assets/mobile-app/guerr-app-hero.jpg'
import guerrCaseStudyImg from '@/assets/guerr-case-study.jpeg'
import vancouverMapImg from '@/assets/mobile-app/vancouver-map-ui.jpg'

/**
 * Vancouver x Mobile App Development.
 * Same PageData structure as the Hyderabad, Dammam and Jeddah pages, including
 * trust, why.localities, supportingLine, trustLine and finalCta.footerLine.
 *
 * LOCAL ANGLE USED ON THIS PAGE (from research, December 2026):
 * - Vancouver's economy leans on technology, film and TV, tourism and trade, and the
 *   Port of Vancouver is Canada's largest. So the page leads with startup / MVP products,
 *   visitor and tourism apps, and trade and freight apps.
 * - Canada Place is a major Alaska-cruise homeport, with ships arriving mostly between
 *   May and September, so seasonal visitor peaks are a real local problem.
 * - Vancouver has a large in-house tech and design talent pool, so the page speaks to
 *   teams that need extra mobile engineering capacity, not only to first-time buyers.
 * - Privacy: BC's PIPA and the federal PIPEDA between them cover private-sector
 *   organisations, and PIPEDA covers personal information that crosses a border. The
 *   federal and BC privacy commissioners have published joint mobile app guidance, which
 *   this page links to as an official source.
 * - Hyderabad is 12.5 to 13.5 hours ahead of Vancouver (IST UTC+5:30; PST UTC-8, PDT UTC-7).
 * No cruise, port or tech-sector figures are printed on the page, because they go stale.
 * Add them only with a dated source.
 *
 * CONFIRM BEFORE PUBLISHING:
 * 1. Bixeltek delivers multilingual app interfaces. The page gives French, Chinese and
 *    Punjabi as examples of extra languages (appTypes, FAQ). Confirm or remove those.
 * 2. Bixeltek can deliver Interac and Apple Pay, GPS, push notifications, and CRM,
 *    booking or inventory integrations (services chips).
 * 3. The district names in why.localities (Downtown, Gastown, Yaletown, Mount Pleasant,
 *    Coal Harbour) are the ones you want to feature. They are real Vancouver
 *    neighbourhoods; none is a claim of a local office or client.
 * 4. No Vancouver office, local team, site visits, Canadian phone number, tourism,
 *    port or film-industry client experience is claimed.
 * 5. Guerr is not presented as a Vancouver client. Confirm the client approved the quote.
 * 6. Add the map image asset: @/assets/mobile-app/vancouver-map-ui.jpg
 * 7. URL pattern: this file uses /canada/vancouver/. Confirm the pattern, and confirm that
 *    the pages linked from breadcrumb, why.localities.link and connected.cards exist
 *    before publishing.
 * 8. The "Trusted by businesses across India, North America and Saudi Arabia"
 *    claim (trust.heading) is backed by real clients in all three regions.
 * 9. Code, design file and store account ownership terms in the FAQ match
 *    Bixeltek's standard contract.
 * 10. The Apple enrolment details and the Google Play closed-testing figures in the
 *     launch section (copied from the Hyderabad page) are still current.
 * 11. The privacy wording in the launch section and FAQ has had a light legal read. It
 *     says which law may apply and recommends legal advice, and does not state a
 *     compliance conclusion.
 * 12. The only case study is Guerr, a commerce app. A tourism, trade or startup
 *     project would be a stronger proof point for this page.
 * 13. Bixeltek works alongside a client's in-house engineers and builds from a client's
 *     existing design files (services, timing, why.intro and FAQ say so).
 * 14. Bixeltek agrees fixed overlap windows with Vancouver teams, and shares written
 *     updates and recorded walkthroughs between calls (process.footnote, why.pillars, FAQ).
 * 15. services.footnote links to /services/custom-app-development/mobile-application,
 *     while the technology links use /services/custom-app-development/mobile-app-development/.
 *     Confirm both resolve.
 */

const data: PageData = {
  meta: {
    slug: '/canada/vancouver/mobile-app-development',
    title: 'Mobile App Development Company in Vancouver | Bixeltek',
    description: 'Android and iOS apps for Vancouver startups, tourism, trade and creative teams: Flutter, React Native, integrations and store launch, built remotely by Bixeltek.',
    primaryKeyword: 'mobile app development company in Vancouver',
    canonical: 'https://bixeltek.com/canada/vancouver/mobile-app-development',
    secondaryKeywords: [
      'mobile app development Vancouver',
      'app development company in Vancouver',
      'app developers in Vancouver',
      'Android app development Vancouver',
      'iOS app development Vancouver',
      'startup app development Vancouver',
      'Flutter app development Vancouver',
      'React Native app development Vancouver',
    ],
    supportingTerms: [
      'MVP development',
      'booking app',
      'visitor and tourism app',
      'freight and delivery tracking',
      'field reporting',
      'seasonal demand planning',
      'multilingual app',
      'PIPA',
      'PIPEDA',
      'Interac payments',
      'API integration',
      'App Store release',
      'Google Play release',
      'post-launch support',
    ],
  },

  service: {
    name: 'Mobile App Development',
    city: 'Vancouver',
    region: 'British Columbia',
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
      label: 'Vancouver',
      href: '/canada/vancouver',
    },
    {
      label: 'Mobile App Development',
      href: '/canada/vancouver/mobile-app-development',
    },
  ],

  hero: {
    eyebrow: {
      icon: 'smartphone',
      label: 'Mobile App Development · Vancouver',
    },
    title: {
      rest: 'Mobile app development company in',
      highlight: 'Vancouver',
    },
    intro:
      'We design and build Android and iOS apps for Vancouver startups, tourism operators, trade and logistics firms and creative teams. Bring us a product idea, a summer rush your current tools cannot handle, or an app that needs more engineering hands, and we will help you define the first release and what it must connect to.',
    supportingLine:
      'MVPs · Seasonal visitor apps · Trade and delivery tools · Multilingual · Canadian privacy planning',
    trustLine:
      'Delivered remotely from Hyderabad for teams in Vancouver',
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
    title: 'Apps for Vancouver’s Startups, Tourism and Trade Businesses',
    intro: 'Vancouver combines a large technology and creative sector, a busy visitor economy and Canada’s largest port. Apps built here have to ship quickly, hold up through a summer peak and respect Canadian privacy expectations. These are the kinds we build.',
    items: [
      {
        icon: 'calendar-check',
        title: 'Visitor & Tourism Apps',
        body: 'Tour, activity and table bookings, ticketing, itineraries and visitor messages, with one queue for your team when the crowds arrive.',
        audience: 'Tour operators · Hotels · Attractions',
        visual: 'booking',
      },
      {
        icon: 'truck',
        title: 'Trade, Freight & Delivery Apps',
        body: 'Job assignment, driver and shipment status, location updates and proof of delivery with photos and signatures.',
        audience: 'Freight and trade · Distribution · Couriers',
        visual: 'delivery',
      },
      {
        icon: 'shopping-bag',
        title: 'Retail & Lifestyle Commerce Apps',
        body: 'Mobile shopping experiences with catalogues, secure checkout, payment integrations, order tracking and customer accounts.',
        audience: 'Retail brands · Food and beverage · D2C',
        visual: 'ecommerce',
      },
      {
        icon: 'store',
        title: 'Startup & Marketplace Apps',
        body: 'A first version built around the one journey that tests your idea, with accounts, payments, listings and an admin panel behind it.',
        audience: 'Startups · Marketplaces · Platforms',
        visual: 'marketplace',
      },
      {
        icon: 'clipboard-check',
        title: 'Field & Production Operations Apps',
        body: 'Checklists, site or shoot-day reports, photo capture, approvals and status tracking for teams working away from a desk.',
        audience: 'Construction · Clean energy · Film and TV production',
        visual: 'operations',
      },
      {
        icon: 'graduation-cap',
        title: 'Training & Learning Apps',
        body: 'Onboarding for seasonal staff, course modules, assessments and certification tracking in English and, where needed, other languages.',
        audience: 'Hospitality groups · Training providers · HR',
        visual: 'education',
      },
    ],
    closing: {
      title: 'Already Have a Figma File or Product Brief?',
      body: 'Send us your wireframes, designs or a short brief. It is a practical starting point for the scope and the estimate.',
      link: { label: 'Explore how we build products', href: '/services/build' },
    },
    cta: {
      label: 'Share Your Brief',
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
    title: 'App Development Scope for Fast-Moving Products',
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
        title: 'App UI/UX design',
        body: 'We create wireframes and interface designs for each key task, or build from your existing design files, and you review them before coding begins.',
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
        icon: 'calendar-check',
        lead: 'Your busy season outgrows spreadsheets and chat.',
        body: 'When cruise ships and events bring crowds, a booking or request app gives your team one queue to work from.',
      },
      {
        icon: 'truck',
        lead: 'Trade and delivery status moves by email and phone.',
        body: 'Drivers and coordinators update each stage once, and everyone with permission can see it.',
      },
      {
        icon: 'users',
        lead: 'Your in-house team is full.',
        body: 'Extra mobile engineering capacity can take on one app while your own team keeps the core product moving.',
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
        happens: 'We map journeys, integrations, platforms and architecture.',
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
    footnote: 'Vancouver is 12.5 to 13.5 hours behind Hyderabad, so we agree fixed overlap windows for calls and use shared designs and recorded walkthroughs in between.',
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
        title: 'Canadian privacy law',
        body:
          'In British Columbia, the provincial Personal Information Protection Act (PIPA) and the federal PIPEDA between them cover private-sector organisations, and PIPEDA also covers personal information that crosses a border. Privacy regulators have published joint guidance for mobile app developers. Plan consent screens, access controls and retention now, and take legal advice on which law applies to you.',
        facts: [
          { k: 'Plan', v: 'Consent screens' },
          { k: 'Plan', v: 'Access controls' },
          { k: 'Review', v: 'Cross-border access' },
        ],
        source: {
          label: 'Privacy Commissioner: mobile app guidance',
          href: 'https://www.priv.gc.ca/en/privacy-topics/ai-technology-and-innovation/mobile-and-digital-devices/mobile-apps/gd_app_201210/',
        },
      },
    ],
    recheck: 'These rules change. Recheck the Apple, Google Play and privacy requirements before you lock a launch date.',
    tagline: 'Enrol · Test · Comply',
    featuredIndex: 1,
  },

  why: {
    eyebrow: {
      icon: 'sparkles',
      label: 'Why Bixeltek',
    },
    title: 'Why Bring Your Vancouver App Project to Bixeltek?',
    intro:
      'Vancouver teams often have strong designers, a clear product idea and a tight launch window, but not enough mobile engineering hands. We start with the job the app has to do, then plan the screens, backend and integrations as one product, so the first release ships without surprises. Because we work remotely, you get shared prototypes, recorded walkthroughs and test builds to review at each stage.',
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
        lead: 'Seasonal peaks planned in.',
        body: 'We ask what your busiest weeks look like, so booking, order and support flows hold up when visitors arrive.',
      },
      {
        lead: 'Clear remote communication.',
        body: 'Based in Hyderabad, India, we work with Vancouver teams through fixed overlap windows, shared designs and regular test builds, with written updates between calls.',
      },
    ],
    localities: {
      heading: 'We work remotely with businesses across',
      city: 'Vancouver',
      areas: [
        'Downtown',
        'Gastown',
        'Yaletown',
        'Mount Pleasant',
        'Coal Harbour',
      ],
      link: {
        label: 'our Vancouver services',
        href: '/canada/vancouver',
      },
      mapImage: vancouverMapImg.src,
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
        title: 'Web Design & Development in Vancouver',
        description: 'A high-converting website that explains and promotes your app to turn visitors into users.',
        linkText: 'Explore Web Design in Vancouver',
        destination: '/vancouver/web-design-services',
      },
      {
        title: 'Google Ads Management in Vancouver',
        description: 'Capture high-intent search demand and drive qualified app installs or enquiries.',
        linkText: 'Explore Google Ads in Vancouver',
        destination: '/vancouver/google-ads',
      },
      {
        title: 'Meta Ads Management',
        description: 'Paid social campaigns on Facebook and Instagram to introduce your app and grow user acquisition.',
        linkText: 'Explore Meta Ads Management',
        destination: '/services/meta-ads',
      },
      {
        title: 'SEO Services in Vancouver',
        description: 'Build organic discovery among people searching for your app, category and services.',
        linkText: 'Explore SEO in Vancouver',
        destination: '/vancouver/seo-services',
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
    title: 'Questions About App Development in Vancouver',
    items: [
      {
        q: 'How much does it cost to develop a mobile app in Vancouver?',
        a: 'Cost depends on the number of platforms, user roles, screens, integrations and backend work. Design complexity, testing and support also affect it. We estimate after defining your first release, so the figure matches a written scope.',
      },
      {
        q: 'How long does app development take?',
        a: 'A focused first release takes less time than a multi-role product with several integrations. We set the timeline once features and dependencies are clear. If you are aiming for a seasonal launch, include store account setup and testing in your date.',
      },
      {
        q: 'Do I need both Android and iOS at launch?',
        a: 'Not always. If most of your users are on one platform, starting there can shorten the first release. We look at your audience and devices before recommending either.',
      },
      {
        q: 'Can you start with an MVP?',
        a: 'Yes. We limit the first version to the journey that tests your idea, then plan later features from user feedback.',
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
        q: 'Do you have an office in Vancouver, and how does the time difference work?',
        a: 'No. Our team is based in Hyderabad, India, and works with Vancouver clients remotely. Vancouver is 12.5 to 13.5 hours behind, so we agree fixed overlap windows for calls and share written updates, designs and test builds in between.',
      },
      {
        q: 'Where is our users’ data stored, and which privacy law applies?',
        a: 'We raise hosting location and data access during planning, including who on our team can reach production data. Which law applies, PIPA or PIPEDA, depends on your organisation, so we recommend taking legal advice alongside the technical plan.',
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
    title: 'Which Journey Should Your Vancouver App Prove First?',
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