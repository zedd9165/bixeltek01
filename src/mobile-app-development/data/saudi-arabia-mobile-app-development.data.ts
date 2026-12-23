import type { PageData } from './types'
import guerrAppHeroImg from '@/assets/mobile-app/guerr-app-hero.jpg'
import guerrCaseStudyImg from '@/assets/guerr-case-study.jpeg'
import saudiMapImg from '@/assets/mobile-app/saudi-arabia-map-ui.jpg'
/**
 * Saudi Arabia x Mobile App Development.
 * Same PageData structure as the Hyderabad / Bangalore pages. No new fields.
 *
 * CONFIRM BEFORE PUBLISHING:
 * 1. Bixeltek delivers Arabic and right-to-left (RTL) app interfaces.
 * 2. Bixeltek can integrate mada, Apple Pay, Tabby, Tamara and Nafath in apps.
 *    The live payment-gateway page names only PayTabs and HyperPay for Saudi Arabia.
 * 3. Meeting days and hours offered to Saudi clients (their week is Sunday to Thursday).
 * 4. No Saudi office, local team, phone number or in-person meeting is claimed.
 *    The phone and WhatsApp number below is Bixeltek's Indian number.
 * 5. Guerr is shown as a Bixeltek app project, not as a Saudi client. Confirm the
 *    client has approved the quote.
 * 6. Verify the /saudi-arabia breadcrumb URL and the related-service URLs.
 */

const data: PageData = {
  meta: {
    slug: '/saudi-arabia/mobile-app-development',
    title: 'Mobile App Development Company in Saudi Arabia | Bixeltek',
    description:
      'Android and iOS app development for businesses in Riyadh, Jeddah, Dammam and across Saudi Arabia. Plan Arabic screens, payments and launch with Bixeltek.',
    primaryKeyword: 'mobile app development company in Saudi Arabia',
    canonical: 'https://bixeltek.com/saudi-arabia/mobile-app-development',
    secondaryKeywords: [
      'mobile app development Saudi Arabia',
      'app development company in KSA',
      'mobile app development company in Riyadh',
      'app development company in Jeddah',
      'mobile app development Dammam',
      'app developers in Khobar',
      'Android app development Saudi Arabia',
      'iOS app development Saudi Arabia',
      'Arabic mobile app development',
    ],
    supportingTerms: [
      'Arabic and English app',
      'right-to-left (RTL) design',
      'MVP',
      'UI/UX design',
      'backend and APIs',
      'admin panel',
      'mada',
      'Apple Pay',
      'PayTabs',
      'HyperPay',
      'Nafath',
      'PDPL',
      'Flutter',
      'React Native',
      'App Store release',
      'Google Play release',
      'post-launch support',
    ],
  },

  service: {
    name: 'Mobile App Development',
    city: 'Saudi Arabia',
    region: 'Saudi Arabia',
    country: 'SA',
  },

  contact: {
    phoneDisplay: '+91 91000 32301',
    phoneTel: 'tel:+919100032301',
    whatsapp: 'https://wa.me/919100032301',
    email: 'hello@bixeltek.com',
  },

  breadcrumb: [
    { label: 'Home', href: '/' },
    { label: 'Saudi Arabia', href: '/saudi-arabia' },
    {
      label: 'Mobile App Development',
      href: '/saudi-arabia/mobile-app-development',
    },
  ],

  hero: {
    eyebrow: {
      icon: 'smartphone',
      label: 'Mobile App Development · Saudi Arabia',
    },
    title: {
      rest: 'Mobile app development company in',
      highlight: 'Saudi Arabia',
    },
    intro:
      'Bixeltek designs and builds Android and iOS apps for startups and businesses in Riyadh, Jeddah, Dammam, Khobar and across Saudi Arabia. Bring an idea, a manual process or an app that isn’t working, and we’ll help you define the first release, its Arabic and English experience, the systems it connects to and the route to the app stores.',
    supportingLine:
      'Android · iOS · Arabic and English · Payments and APIs · Store launch',
    trustLine:
      'Trusted by businesses across India, North America and Saudi Arabia',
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
    title: 'Mobile Apps for the Way Saudi Businesses Sell, Book and Operate',
    intro:
      'A retailer in Jeddah, a clinic in Riyadh and a contractor in Jubail need very different apps. We start with who will use yours, in which language and for which task, then shape the product around that.',
    items: [
      {
        icon: 'shopping-bag',
        title: 'E-commerce & Shopping Apps',
        body:
          'Arabic and English catalogues, customer accounts, order tracking and checkout through the payment methods your customers use, such as mada and Apple Pay.',
        audience: 'Retail brands · D2C businesses · Online stores',
        visual: 'ecommerce',
      },
      {
        icon: 'calendar-check',
        title: 'Booking & Appointment Apps',
        body:
          'Let customers find a service, pick a branch and time, manage bookings and receive reminders.',
        audience: 'Clinics · Salons · Service businesses',
        visual: 'booking',
      },
      {
        icon: 'truck',
        title: 'On-Demand & Delivery Apps',
        body:
          'Connect customers, providers and drivers with maps, service requests and live order status. Check early whether your activity needs a licence.',
        audience: 'Food · Logistics · Home services',
        visual: 'delivery',
      },
      {
        icon: 'briefcase-business',
        title: 'Business & Operations Apps',
        body:
          'Field reporting, approvals, sales visits and site checklists, including offline use for locations with weak coverage.',
        audience: 'Industrial · Contracting · Sales teams',
        visual: 'operations',
      },
      {
        icon: 'graduation-cap',
        title: 'Education & Learning Apps',
        body:
          'Arabic and English learning platforms with course access, student accounts, progress tracking, assessments and learning notifications.',
        audience: 'Training centres · EdTech · Educational institutions',
        visual: 'education',
      },
      {
        icon: 'store',
        title: 'Marketplace Apps',
        body:
          'Multi-user platforms with listings, requests, transactions and an admin panel to manage buyers and providers.',
        audience: 'Startups · Marketplaces · Digital platforms',
        visual: 'marketplace',
      },
    ],
    closing: {
      title: 'Not Sure What Your App Needs?',
      body:
        'Describe the problem you want to solve. We can help identify the essential features, user journeys and development approach for a sensible first release.',
    },
    cta: {
      label: 'Discuss Your App Idea',
      kind: 'book',
      source: 'app-types',
    },
    transition:
      'Once the purpose and users are clear, the next step is defining the work required to build and launch the app.',
  },

  services: {
    eyebrow: {
      icon: 'layers',
      label: 'What a project includes',
    },
    title: 'App Development Services, From Arabic UX to Store Release',
    intro:
      'Screens are only the visible part. Depending on your project, the scope can include:',
    items: [
      {
        icon: 'compass',
        title: 'Product discovery',
        body:
          'Define user roles, core journeys and the boundary of the first release, so the team builds the right thing first.',
        visual: 'roles',
      },
      {
        icon: 'layout',
        title: 'UI/UX design',
        body:
          'Wireframes and interface designs for each key task in Arabic and English, with right-to-left layouts designed from the start rather than mirrored at the end.',
        visual: 'wireframe',
      },
      {
        icon: 'smartphone',
        title: 'Android and iOS development',
        body:
          'Native or shared-codebase builds for both platforms, chosen after reviewing the features you need.',
        visual: 'platforms',
      },
      {
        icon: 'server',
        title: 'Backend, APIs and admin panel',
        body:
          'The server, data, user accounts and internal admin tools the app depends on.',
        visual: 'server',
      },
      {
        icon: 'plug',
        title: 'Integrations',
        body:
          'Saudi payment methods and gateways, OTP or Nafath sign-in, maps, push notifications, CRM and ERP, subject to each provider’s approval and technical access.',
        visual: 'chips',
        chips: [
          'mada',
          'Apple Pay',
          'PayTabs',
          'HyperPay',
          'Tabby',
          'Tamara',
          'Nafath',
          'ERP & CRM',
        ],
      },
      {
        icon: 'rocket',
        title: 'Testing and store release',
        body:
          'Testing on real devices in both languages, production builds and store listing assets, so the app is ready for review.',
        visual: 'release',
      },
    ],
    footnote: {
      before: 'Large-scale content production, paid marketing for the app and separate website projects are ',
      link: {
        label: 'scoped separately',
        href: '/services/custom-app-development/mobile-app-development',
      },
      after: '. Deliverables and responsibilities are confirmed before work begins.',
    },
    cta: {
      label: 'Discuss Your App Scope',
      kind: 'book',
      source: 'services',
    },
  },

  route: {
    eyebrow: {
      icon: 'code',
      label: 'Choosing the technology',
    },
    title: 'Flutter, React Native or Native for Your Saudi App?',
    intro:
      'Choose after the features are clear. Right-to-left support, payment and identity SDKs, device functions and the team that will maintain the app all affect the answer.',
    options: [
      {
        situation:
          'You need Android and iOS with a highly customised interface',
        route: 'Flutter',
        tradeoff:
          'It uses Dart, so in-house maintainers may need to learn it.',
        link: {
          label: 'Flutter app development',
          href: '/services/custom-app-development/mobile-app-development/flutter',
        },
      },
      {
        situation: 'Your team already works in JavaScript or React',
        route: 'React Native',
        tradeoff: 'Some device features may need native code.',
        link: {
          label: 'React Native app development',
          href: '/services/custom-app-development/mobile-app-development/react-native',
        },
      },
      {
        situation:
          'The app leans heavily on one platform’s hardware or newest features',
        route: 'Native (Kotlin and Swift)',
        tradeoff: 'Two platforms mean two codebases to build and maintain.',
      },
    ],
    closing:
      'Before settling on a stack, check that every payment or identity provider you need offers an SDK or API that works with it.',
  },

  timing: {
    eyebrow: {
      icon: 'clock',
      label: 'When an app makes sense',
    },
    title: 'When Is an App Worth Building for the Saudi Market?',
    items: [
      {
        icon: 'flask-conical',
        lead: 'You are launching a new product in the Kingdom.',
        body:
          'A focused minimum viable product (MVP) tests the core idea with real users before you pay for lower-priority features.',
      },
      {
        icon: 'monitor-smartphone',
        lead: 'Customers already use your website on their phones.',
        body:
          'A companion app can reuse accounts and data from your store, portal or SaaS product.',
      },
      {
        icon: 'calendar-check',
        lead: 'Customers order or book repeatedly.',
        body:
          'Saved details, quick reordering and notifications give people a reason to keep the app.',
      },
      {
        icon: 'users',
        lead: 'Your teams are spread across sites or cities.',
        body:
          'One app can replace calls, chat threads and spreadsheets between a Riyadh head office and field teams elsewhere.',
      },
      {
        icon: 'network',
        lead: 'You are expanding into Saudi Arabia.',
        body:
          'An existing app may need Arabic screens, local payment methods and a data-protection review before it is ready for Saudi users.',
      },
      {
        icon: 'refresh-cw',
        lead: 'Your current app is holding you back.',
        body:
          'An assessment helps decide whether to repair, modernise or rebuild an app that is slow, unstable or awkward in Arabic.',
      },
    ],
  },

  process: {
    eyebrow: {
      icon: 'workflow',
      label: 'How we work',
    },
    title: 'How We Take Your App From First Call to Store Launch',
    stages: [
      {
        name: 'Discover',
        happens: 'Study your users, cities, languages, goals and workflows.',
        decide:
          'You leave with a defined first release and a clear list of what comes later.',
      },
      {
        name: 'Plan',
        happens:
          'Map journeys, integrations, platforms, data hosting and architecture.',
        decide: 'Surprises surface before development starts.',
      },
      {
        name: 'Design',
        happens:
          'Create wireframes and interface designs in Arabic and English.',
        decide: 'You approve the screens and flows before coding begins.',
      },
      {
        name: 'Build and integrate',
        happens:
          'Develop the app, the backend and the connections to the systems it depends on.',
        decide:
          'Review progress and agree changes in priority as the build develops.',
      },
      {
        name: 'Test and prepare',
        happens:
          'Test key flows on devices in both languages, fix what turns up and prepare production builds and store assets.',
        decide: 'Confirm readiness to release.',
      },
      {
        name: 'Launch and improve',
        happens:
          'Support the store release, then review real user feedback to decide what comes next.',
        decide: 'Prioritise the next improvements.',
      },
    ],
    footnote:
      'Payment, identity and store approvals sit with third parties and can add time, so start those applications early.',
    cta: {
      label: 'Share Your Feature List',
      kind: 'book',
      source: 'process-timeline',
    },
  },

  launch: {
    eyebrow: {
      icon: 'shield',
      label: 'Launch readiness',
    },
    title: 'Store Accounts and Saudi Data Rules to Sort Out Early',
    items: [
      {
        icon: 'apple',
        tag: 'App Store',
        title: 'Apple developer account',
        body:
          'Create the Apple Developer account under the organisation that should own and manage the published app. Confirm the current enrolment requirements and account access before development reaches release.',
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
          'Set up the appropriate Google Play developer account and check whether testing requirements apply to your account type before fixing a public launch date.',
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
          'The PDPL, overseen by SDAIA, has been enforceable since 14 September 2024. List the personal data your app collects and why, plan notices, consent and deletion, and decide where data is hosted, because transfers outside the Kingdom carry conditions. Get legal advice for your case.',
        facts: [
          { k: 'Review', v: 'Data collected' },
          { k: 'Decide', v: 'Hosting location' },
          { k: 'Check', v: 'Transfer conditions' },
        ],
      },
    ],
    recheck:
      'Regulated activities such as payments, health or delivery may need further approvals. Rules change, so recheck official requirements before you lock a launch date.',
    tagline: 'Prepare · Test · Release',
    featuredIndex: 1,
  },

    why: {
    eyebrow: {
      icon: 'sparkles',
      label: 'Why Bixeltek',
    },
    title: 'Why Work With Bixeltek on a Saudi App?',
    pillars: [
      {
        lead: 'Arabic planned, not patched.',
        body:
          'Language, reading direction, numerals, dates and content ownership are agreed before design starts.',
      },
      {
        lead: 'The systems around the app.',
        body:
          'APIs, admin tools, payments and integrations are scoped in one plan.',
      },
      {
        lead: 'A clear first release.',
        body:
          'We define the essential user journeys and what can wait, which helps limit scope growth and launch delays.',
      },
      {
        lead: 'Remote work with a small time gap.',
        body:
          'Based in Hyderabad, two and a half hours ahead of Saudi time, we work remotely with businesses in Riyadh, Jeddah, Makkah, Madinah, Dammam and Khobar.',
      },
    ],
    localities: {
      heading: 'We work remotely with businesses across',
      city: 'Saudi Arabia',
      areas: ['Riyadh', 'Jeddah', 'Makkah', 'Madinah', 'Dammam', 'Khobar'],
      link: { label: 'our Riyadh services', href: '/saudi-arabia/riyadh' },
      mapImage: saudiMapImg.src,
    },
    cta: {
      label: 'Talk Through Your App Idea',
      kind: 'book',
      source: 'why-pillars',
    },
  },

  proof: {
    eyebrow: {
      icon: 'star',
      label: 'App work and client feedback',
    },
    title: 'App Project Example: Guerr Mobile Commerce',
    hold: false,
    caseStudy: {
      placeholder: false,
      client: 'Guerr (guerrclo.com)',
      context:
        'Guerr needed a custom direct-to-consumer commerce platform and a mobile shopping experience with secure checkout and an admin sales dashboard.',
      built:
        'Bixeltek delivered Android and iOS apps on a custom Medusa commerce backend: a mobile storefront with new arrivals, wishlist and bag, OTP-secured checkout with Razorpay payments, abandoned-cart recovery, and affiliate workflows managed from a custom admin panel.',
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
    title: 'Services That Support Your App in Saudi Arabia',
    intro:
      'Your app also needs a way to take payments, protect data and be found.',
    cards: [
      {
        title: 'Web Design & Development',
        description: 'Give the app a home online with clear store links.',
        linkText: 'Explore Web Design & Development',
        destination: '/services/web-design',
      },
      {
        title: 'Google Ads Management',
        description: 'Reach people searching for what your app offers.',
        linkText: 'Explore Google Ads Management',
        destination: '/services/google-ads',
      },
      {
        title: 'Meta Ads Management',
        description: 'Run paid social campaigns on Facebook and Instagram to introduce your app.',
        linkText: 'Explore Meta Ads Management',
        destination: '/services/meta-ads',
      },
      {
        title: 'SEO Services',
        description: 'Help buyers across Saudi Arabia find your business in search.',
        linkText: 'Explore SEO Services',
        destination: '/services/seo-services',
      },
      {
        title: 'Ecommerce Development',
        description: 'Connect your mobile app with an online store, catalogue, and checkout.',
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
    title: 'Frequently Asked Questions About App Development',
    items: [
      {
        q: 'Which cities in Saudi Arabia do you work with?',
        a:
          'We work remotely with businesses across the Kingdom, including Riyadh, Jeddah, Makkah, Madinah, Taif, Dammam, Khobar, Dhahran, Jubail, Buraidah, Abha and Tabuk.',
      },
      {
        q: 'Do you have an office in Saudi Arabia?',
        a:
          'Our team is based in Hyderabad, India. Projects run remotely, and we agree meeting days and hours around the Saudi working week before work begins.',
      },
      {
        q: 'Can the app work in Arabic and English?',
        a:
          'Yes, both can be planned from the start, including right-to-left layouts. Agree early who writes and approves the Arabic content, because it affects design, testing and the launch date.',
      },
      {
        q: 'Can you add mada and Apple Pay to our app?',
        a:
          'These are usually added through a payment gateway that supports them. We confirm the gateway, your merchant approval and the technical requirements during planning.',
      },
      {
        q: 'How much does it cost to develop a mobile app in Saudi Arabia?',
        a:
          'Cost depends on platforms, languages, user roles, screens, integrations and backend work. We define the first release before estimating, so the figure reflects an agreed scope.',
      },
      {
        q: 'How long does app development take?',
        a:
          'A focused first release takes less time than a multi-role product with several integrations. We set the timeline once features and dependencies are clear, including third-party approvals and store review.',
      },
      {
        q: 'Can you take over an app built by another company?',
        a:
          'We can assess it first using source-code access, store accounts and known issues, then advise whether to repair, modernise or rebuild.',
      },
      {
        q: 'Do you support the app after launch?',
        a:
          'Support can include bug fixes, performance work, operating-system updates and new features. The scope and terms are agreed for each project.',
      },
    ],
    helpTitle: 'Still planning your app?',
    helpBody:
      'Tell us what you’re building and the first questions that matter to your project.',
    helpCta: {
      label: 'Discuss Your App Idea',
      kind: 'book',
      source: 'faq-help',
    },
  },

  finalCta: {
    eyebrow: {
      icon: 'rocket',
      label: 'Plan your app',
    },
    title: 'Planning an App for Users in Saudi Arabia?',
    body:
      'Tell us your city, who the app is for, the languages it needs and how users should pay. We’ll talk through a sensible first release and what we need to estimate it.',
    primary: {
      label: 'Discuss Your App Idea',
      kind: 'book',
      source: 'final-cta',
    },
    footerLine:
      'Bixeltek · Hyderabad, India · Android and iOS app development',
  },
}

export default data