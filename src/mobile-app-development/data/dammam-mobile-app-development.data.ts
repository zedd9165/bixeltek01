import type { PageData } from './types'
import guerrAppHeroImg from '@/assets/mobile-app/guerr-app-hero.jpg'
import guerrCaseStudyImg from '@/assets/guerr-case-study.jpeg'
import dammamMapImg from '@/assets/mobile-app/dammam-map-ui.jpg'

/**
 * Dammam x Mobile App Development.
 * Same PageData structure as the Hyderabad page, including why.localities.
 *
 * CONFIRM BEFORE PUBLISHING:
 * 1. Bixeltek delivers Arabic and right-to-left (RTL) app interfaces.
 * 2. Bixeltek can deliver offline sync, QR / barcode scanning, GPS, ERP and
 *    warehouse-system integrations, mada, Apple Pay and Nafath.
 * 3. The district names in why.localities. The live Eastern Province page names no
 *    Dammam districts.
 * 4. No Dammam office, local team, site visits, Saudi phone number or oil-and-gas
 *    client experience is claimed.
 * 5. Guerr is not presented as a Dammam client. Confirm the client approved the quote.
 * 6. Add the map image asset: @/assets/mobile-app/dammam-map-ui.jpg
 * 7. The URL pattern /saudi-arabia/dammam/ is new. Existing pages use
 *    /saudi-arabia/eastern-province/. Choose one before publishing.
 * 8. Publish /saudi-arabia/mobile-app-development before linking to it.
 * 9. The "Trusted by businesses across India, North America and Saudi Arabia"
 *    claim (trust.heading) is backed by real clients in all three regions.
 * 10. Code, design file and store account ownership terms in the FAQ match
 *     Bixeltek's standard contract.
 * 11. The PDPL enforcement date and store account requirements in the launch
 *     section are still current.
 * 12. The only case study is Guerr, a commerce app. If a field service, logistics or
 *     inspection project exists, it would be a stronger proof point for this page.
 * 13. services.footnote links to /services/custom-app-development/mobile-application,
 *     while the technology links use /services/custom-app-development/mobile-app-development/.
 *     Confirm both resolve.
 */

const data: PageData = {
  meta: {
    slug: '/saudi-arabia/dammam/mobile-app-development',
    title: 'Mobile App Development Company in Dammam | Bixeltek',
    description: 'Android and iOS apps for Dammam logistics, contracting, industrial and retail teams: offline use, Arabic screens and ERP integrations, built remotely by Bixeltek.',
    primaryKeyword: 'mobile app development company in Dammam',
    canonical: 'https://bixeltek.com/saudi-arabia/dammam/mobile-app-development',
    secondaryKeywords: [
      'mobile app development Dammam',
      'app development company in Dammam',
      'app developers in Dammam',
      'Android app development Dammam',
      'iOS app development Dammam',
      'logistics app development Dammam',
      'field service app development Eastern Province',
    ],
    supportingTerms: [
      'offline-first app',
      'field reporting',
      'inspection checklist',
      'QR and barcode scanning',
      'GPS tracking',
      'proof of delivery',
      'warehouse integration',
      'ERP',
      'Arabic and English app',
      'PDPL',
      'App Store release',
      'Google Play release',
      'post-launch support',
    ],
  },

  service: {
    name: 'Mobile App Development',
    city: 'Dammam',
    region: 'Eastern Province',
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
      label: 'Dammam',
      href: '/saudi-arabia/dammam',
    },
    {
      label: 'Mobile App Development',
      href: '/saudi-arabia/dammam/mobile-app-development',
    },
  ],

  hero: {
    eyebrow: {
      icon: 'smartphone',
      label: 'Mobile App Development · Dammam',
    },
    title: {
      rest: 'Mobile app development company in',
      highlight: 'Dammam',
    },
    intro:
      'We design and build Android and iOS apps for Dammam businesses whose work happens in yards, warehouses, project sites and shops as much as in offices. Tell us which task is still on paper or in a group chat, and we will help you shape an app that people can use while doing the job.',
    supportingLine:
      'Field apps · Logistics tracking · Offline use · Arabic and English · ERP integrations',
    trustLine:
      'Delivered remotely from Hyderabad for teams in Dammam',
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
    title: 'Apps for Dammam’s Logistics, Industrial and Service Businesses',
    intro: 'Much of your team’s work may happen away from a desk, around moving vehicles, busy sites and patchy connections. The apps worth building for that work have to keep going under those conditions. These are the kinds we build.',
    items: [
      {
        icon: 'truck',
        title: 'Logistics & Delivery Apps',
        body: 'Trip assignment, driver status, location updates and proof of delivery with photos and signatures.',
        audience: 'Transport · Freight support · Distribution',
        visual: 'delivery',
      },
      {
        icon: 'clipboard-check',
        title: 'Inspection & Field Reporting Apps',
        body: 'Digital checklists, photo evidence, issue tracking and supervisor sign-off, saved on the device when there is no signal.',
        audience: 'Contracting · Maintenance · Industrial services',
        visual: 'operations',
      },
      {
        icon: 'calendar-check',
        title: 'Service Request & Booking Apps',
        body: 'Customers raise a request or choose a slot, and your team schedules, updates and closes the job.',
        audience: 'Facility services · Clinics · Workshops',
        visual: 'booking',
      },
      {
        icon: 'shopping-bag',
        title: 'B2B & Retail Ordering Apps',
        body: 'Catalogues, repeat orders, customer-specific accounts and order status for trade or retail buyers.',
        audience: 'Suppliers · Wholesalers · Retailers',
        visual: 'ecommerce',
      },
      {
        icon: 'graduation-cap',
        title: 'Training & Compliance Apps',
        body: 'Safety induction, course modules, assessments and staff progress tracking in Arabic and English.',
        audience: 'Industrial teams · Training centres · HR',
        visual: 'education',
      },
      {
        icon: 'store',
        title: 'Vendor & Marketplace Apps',
        body: 'Listings, quote requests and an admin panel that connect buyers with suppliers or providers.',
        audience: 'Platforms · Equipment rental · Startups',
        visual: 'marketplace',
      },
    ],
    closing: {
      title: 'Doing the Same Job on Paper?',
      body: 'Send us a photo or sample of the form, sheet or log your team fills in today. It is a practical starting point for the first screens.',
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
    title: 'App Development Scope for Operations That Move',
    intro: 'A field or logistics app depends on more than screens. Your project can draw on the following:',
    items: [
      {
        icon: 'compass',
        title: 'Workflow mapping',
        body: 'We document who records what, where and when, including the exceptions that slow the job down.',
        visual: 'roles',
      },
      {
        icon: 'layout',
        title: 'Task-focused UI/UX',
        body: 'We design for use on the move, with large touch targets, short forms and clear status in Arabic and English.',
        visual: 'wireframe',
      },
      {
        icon: 'smartphone',
        title: 'Android and iPhone builds',
        body: 'We choose platforms from the phones your drivers, technicians and customers actually carry.',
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
          'mada',
          'Maps',
        ],
        visual: 'chips',
      },
      {
        icon: 'rocket',
        title: 'Field testing and release',
        body: 'We run trials with a small user group, fix what real conditions expose, and prepare store assets and submissions.',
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
      label: 'Request a Dammam App Estimate',
      kind: 'book',
      source: 'services',
    },
  },

  route: {
    eyebrow: {
      icon: 'code',
      label: 'Choosing the technology',
    },
    title: 'Choose Technology Around Devices and Site Conditions',
    intro: 'Before naming a framework, we need to know which phones are in use, how long users are offline and whether the app talks to scanners or other hardware. Performance, integrations and long-term maintenance then narrow the choice.',
    options: [
      {
        situation: 'You need one shared interface across a mixed fleet of phones',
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
        situation: 'You rely heavily on Bluetooth, background location or vendor SDKs',
        route: 'Native (Kotlin and Swift)',
        tradeoff: 'Supporting both platforms means two codebases.',
      },
    ],
    closing: 'If you already own scanners or rugged handsets, share the model names early so we can check compatibility.',
  },

  timing: {
    eyebrow: {
      icon: 'clock',
      label: 'When to build',
    },
    title: 'When Does a Dammam Operation Need Its Own App?',
    items: [
      {
        icon: 'file-check',
        lead: 'Your site reports arrive late or incomplete.',
        body: 'Required fields, timestamps and photos capture the record while the work is happening.',
      },
      {
        icon: 'truck',
        lead: 'Dispatchers keep phoning drivers for status.',
        body: 'Drivers update each stage once, and everyone with permission can see it.',
      },
      {
        icon: 'wifi-off',
        lead: 'Your work continues where signal does not.',
        body: 'An offline-capable app stores entries and syncs them when a connection returns.',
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
    title: 'From Site Workflow to Rollout',
    stages: [
      {
        name: 'Discover',
        happens: 'We walk through the current job with your supervisors and users on video calls.',
        decide: 'Which task the first release replaces.',
      },
      {
        name: 'Plan',
        happens: 'We define roles, offline rules, devices and integrations.',
        decide: 'Scope, platforms and the access you must provide.',
      },
      {
        name: 'Design',
        happens: 'We prototype forms and status screens built for quick use.',
        decide: 'Approve flows after users have tried them.',
      },
      {
        name: 'Build and integrate',
        happens: 'We develop the app, panel and system connections.',
        decide: 'Review working builds and set priorities.',
      },
      {
        name: 'Pilot',
        happens: 'We release test builds to a small crew or route.',
        decide: 'What to fix before wider rollout.',
      },
      {
        name: 'Launch and improve',
        happens: 'We support the rollout and review feedback with you.',
        decide: 'Which teams or features come next.',
      },
    ],
    footnote: 'Your team does the site testing with our remote support. Allow time for a pilot before training everyone.',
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
          'Location tracking, photos and staff records can be personal data. The PDPL has been enforceable since 14 September 2024, so review notices, access and storage with your legal team.',
        facts: [
          { k: 'Review', v: 'Data collected' },
          { k: 'Decide', v: 'Hosting location' },
          { k: 'Check', v: 'Transfer conditions' },
        ],
      },
    ],
    recheck:
      'Industrial sites and clients may restrict phones, cameras or data storage. Confirm those rules, and recheck store requirements, before rollout.',
    tagline: 'Prepare · Test · Release',
    featuredIndex: 1,
  },

  why: {
    eyebrow: {
      icon: 'sparkles',
      label: 'Why Bixeltek',
    },
    title: 'Why Bring Your Dammam App Project to Bixeltek?',
    intro:
      'A field or logistics app only works if it fits how the job is really done: on a phone, in a hurry and sometimes without a signal. We start from the task your team performs today, then settle offline rules, devices and integrations while they are still cheap to change. Because we work remotely, you get video walkthroughs, shared prototypes and test builds to review at each stage.',
    pillars: [
      {
        lead: 'The job comes first.',
        body: 'We study how the task is done before suggesting screens or technology, so the app fits the work and not the other way round.',
      },
      {
        lead: 'Offline and device limits raised early.',
        body: 'Sync rules, conflicts and hardware compatibility are discussed during planning, when they are cheaper to solve.',
      },
      {
        lead: 'One scope for app, panel and systems.',
        body: 'The mobile app, supervisor view and integrations are planned together, so nothing is left to the end.',
      },
      {
        lead: 'Clear remote communication.',
        body: 'Based in Hyderabad, India, we work with Dammam teams through scheduled calls, shared designs and regular test builds.',
      },
    ],
    localities: {
      heading: 'We work remotely with businesses across',
      city: 'Dammam',
      areas: [
        'Al Faisaliyah',
        'Al Shati',
        'Al Mazruiyah',
        'Al Rayyan',
        'Al Badiyah',
      ],
      link: {
        label: 'our Dammam services',
        href: '/saudi-arabia/dammam',
      },
      mapImage: dammamMapImg.src,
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
    title: 'Eastern Province Services to Pair With Your App',
    intro: 'Your app may need a back office, a website and a way to reach buyers. These services cover each.',
    cards: [
      {
        title: 'Web Design in the Eastern Province',
        description: 'Present your services and explain who the app is for.',
        linkText: 'Explore Web Design',
        destination: '/saudi-arabia/eastern-province/web-design-services',
      },
      {
        title: 'Google Ads in the Eastern Province',
        description: 'Reach people actively looking for your service.',
        linkText: 'Explore Google Ads',
        destination: '/saudi-arabia/eastern-province/google-ads-management',
      },
      {
        title: 'Meta Ads Management',
        description: 'Run paid social campaigns on Facebook and Instagram to introduce your app and reach buyers.',
        linkText: 'Explore Meta Ads Management',
        destination: '/services/meta-ads',
      },
      {
        title: 'SEO Services in the Eastern Province',
        description: 'Help buyers find your business through search.',
        linkText: 'Explore SEO',
        destination: '/saudi-arabia/eastern-province/seo-services',
      },
      {
        title: 'Ecommerce Development',
        description: 'Connect your mobile app with an online storefront, catalogue, and order checkout.',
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
    title: 'Dammam App Development Questions',
    items: [
      {
        q: 'What affects the cost of a Dammam field app?',
        a: 'Offline behaviour, user roles, device features, integrations and reporting have a large effect. We estimate against a defined first release, so the figure is tied to a written scope.',
      },
      {
        q: 'Can the app work without an internet connection?',
        a: 'It can be designed to save selected tasks on the device and sync later. We agree which functions work offline and how conflicting updates are handled.',
      },
      {
        q: 'Do we need both Android and iOS?',
        a: 'Not always. The phones your drivers, technicians or customers carry decide it, and starting on one platform can shorten the first release. We check this before recommending either.',
      },
      {
        q: 'Can you build an app only for our employees and contractors?',
        a: 'Yes. We plan user roles, sign-in and a suitable private or restricted distribution method for your platforms.',
      },
      {
        q: 'Can it connect to our ERP or warehouse system?',
        a: 'Often, if the system provides an API or another supported connection. We check access and documentation before including it in scope.',
      },
      {
        q: 'Can users switch between Arabic and English?',
        a: 'Yes. Both languages and right-to-left layouts can be planned from the start. We suggest agreeing early who approves the Arabic wording.',
      },
      {
        q: 'Do you have an office in Dammam?',
        a: 'No. Our team is based in Hyderabad, India, and works with Dammam clients remotely through calls, shared designs and test builds.',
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
    title: 'Which Dammam Workflow Should Your App Fix First?',
    body: 'Tell us who does the task, where they do it, what devices they use and which system needs the result. We will discuss a first release and what an estimate requires.',
    primary: {
      label: 'Plan Your Dammam App',
      kind: 'book',
      source: 'final-cta',
    },
    footerLine: 'Bixeltek · Hyderabad, India · Android and iOS app development',
  },
}

export default data