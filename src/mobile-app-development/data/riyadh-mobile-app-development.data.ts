import type { PageData } from './types'
import guerrAppHeroImg from '@/assets/mobile-app/guerr-app-hero.jpg'
import guerrCaseStudyImg from '@/assets/guerr-case-study.jpeg'
import riyadhMapImg from '@/assets/mobile-app/riyadh-map-ui.jpg'

/**
 * Riyadh x Mobile App Development.
 * Same PageData structure as the Hyderabad page, including why.localities.
 *
 * CONFIRM BEFORE PUBLISHING:f
 * 4. No Riyadh office, local team, Saudi phone number or in-person meeting is claimed.
 * 5. Guerr is not presented as a Riyadh client. Confirm the client approved the quote.
 * 6. Add the map image asset: @/assets/mobile-app/riyadh-map-ui.jpg
 * 7. Publish /saudi-arabia/mobile-app-development before linking to it.
 * 8. The "Trusted by businesses across India, North America and Saudi Arabia"
 *    claim (trust.heading) is backed by real clients in all three regions.
 * 9. Code, design file and store account ownership terms in the FAQ match
 *    Bixeltek's standard contract.
 * 10. The PDPL enforcement date and store account requirements in the launch
 *     section are still current.
 */

const data: PageData = {
  meta: {
    slug: '/saudi-arabia/riyadh/mobile-app-development',
    title: 'Mobile App Development Company in Riyadh | Bixeltek',
    description: 'Android and iOS apps for Riyadh businesses: Arabic and English interfaces, ERP and payment integrations, store launch and support from Bixeltek.',
    primaryKeyword: 'mobile app development company in Riyadh',
    canonical: 'https://bixeltek.com/saudi-arabia/riyadh/mobile-app-development',
    secondaryKeywords: [
      'mobile app development Riyadh',
      'app development company in Riyadh',
      'app developers in Riyadh',
      'Android app development Riyadh',
      'iOS app development Riyadh',
      'enterprise app development Riyadh',
      'Arabic app development Riyadh',
    ],
    supportingTerms: [
      'Arabic and English app',
      'right-to-left (RTL) design',
      'MVP',
      'enterprise integrations',
      'ERP',
      'CRM',
      'admin panel',
      'single sign-on',
      'Nafath',
      'mada',
      'Apple Pay',
      'ZATCA e-invoicing',
      'PDPL',
      'App Store release',
      'Google Play release',
      'post-launch support',
    ],
  },

  service: {
    name: 'Mobile App Development',
    city: 'Riyadh',
    region: 'Riyadh Province',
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
      label: 'Riyadh',
      href: '/saudi-arabia/riyadh',
    },
    {
      label: 'Mobile App Development',
      href: '/saudi-arabia/riyadh/mobile-app-development',
    },
  ],

  hero: {
    eyebrow: {
      icon: 'smartphone',
      label: 'Mobile App Development · Riyadh',
    },
    title: {
      rest: 'Mobile app development company in',
      highlight: 'Riyadh',
    },
    intro:
      'We design and build Android and iOS apps for Riyadh startups, retailers, service firms and enterprise teams. Whether you want to replace paper approvals, give customers a faster way to order or launch a new product, we start by defining what your first release must do and which systems it has to work with.',
    supportingLine:
      'Customer apps · Staff apps · Arabic and English · ERP and payment integrations',
    trustLine:
      'Delivered remotely from Hyderabad for teams in Riyadh',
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
    title: 'Apps for Riyadh Head Offices, Storefronts and Field Teams',
    intro: 'Most Riyadh app briefs begin in one of two places. Your customers expect to do something from their phone, or an internal process has outgrown email and spreadsheets. These are the kinds of product we build for both.',
    items: [
      {
        icon: 'building-2',
        title: 'Enterprise & Employee Apps',
        body: 'Requests, approvals, attendance, asset checks and dashboards, with each person seeing only what their role allows.',
        audience: 'Head offices · HR · Operations',
        visual: 'operations',
      },
      {
        icon: 'shopping-bag',
        title: 'Retail & Ordering Apps',
        body: 'Product catalogues, branch or delivery selection, loyalty accounts and checkout in Arabic and English.',
        audience: 'Retail chains · Restaurants · D2C brands',
        visual: 'ecommerce',
      },
      {
        icon: 'calendar-check',
        title: 'Appointment & Reservation Apps',
        body: 'Branch, specialist and time-slot booking with reminders, rescheduling and a staff-side schedule.',
        audience: 'Clinics · Fitness · Professional services',
        visual: 'booking',
      },
      {
        icon: 'truck',
        title: 'Field Service & Delivery Apps',
        body: 'Job assignment, routes, proof of completion and live status shared between dispatchers, staff and customers.',
        audience: 'Maintenance · Logistics · Facilities',
        visual: 'delivery',
      },
      {
        icon: 'graduation-cap',
        title: 'Education & Learning Apps',
        body: 'Arabic and English learning platforms with course access, student accounts, progress tracking and assessments.',
        audience: 'Training centres · EdTech · Institutions',
        visual: 'education',
      },
      {
        icon: 'store',
        title: 'Marketplace & Platform Apps',
        body: 'Separate journeys for buyers, sellers and administrators, with onboarding, listings and transaction records.',
        audience: 'Startups · Property · B2B platforms',
        visual: 'marketplace',
      },
    ],
    closing: {
      title: 'Is Your Idea Between Two of These?',
      body: 'Many products are. Tell us who is involved and what each person needs to finish, and we will help you decide what belongs in your first version.',
      link: { label: 'Explore custom app development', href: '/services/custom-app-development' },
    },
    cta: {
      label: 'Describe Your App',
      kind: 'book',
      source: 'app-types',
    },
    transition: 'Knowing the product type is a start. The scope below shows what it takes to build it properly.',
  },

  services: {
    eyebrow: {
      icon: 'layers',
      label: 'What a project includes',
    },
    title: 'What Your Riyadh App Project Can Cover',
    intro: 'We scope only what your product needs. Depending on the brief, a project draws on these areas:',
    items: [
      {
        icon: 'compass',
        title: 'Discovery workshops',
        body: 'Remote sessions where we map your stakeholders, user roles and approval paths, and agree where the first release stops.',
        visual: 'roles',
      },
      {
        icon: 'layout',
        title: 'Bilingual UI/UX design',
        body: 'We design Arabic and English screens together, so long labels, forms and right-to-left navigation are tested early.',
        visual: 'wireframe',
      },
      {
        icon: 'smartphone',
        title: 'iOS and Android builds',
        body: 'We build with a shared codebase or natively, depending on your features, target devices and maintenance plan.',
        visual: 'platforms',
      },
      {
        icon: 'server',
        title: 'APIs and admin console',
        body: 'We build the services behind the app, plus an admin console for accounts, roles, content and reporting.',
        visual: 'server',
      },
      {
        icon: 'plug',
        title: 'Business system integrations',
        body: 'We connect the app to the ERP, CRM, payment, identity and invoicing systems you already use. Each depends on the access its provider grants.',
        chips: [
          'ERP',
          'CRM',
          'mada',
          'Apple Pay',
          'Nafath',
          'Single sign-on',
          'ZATCA invoicing',
          'Maps',
        ],
        visual: 'chips',
      },
      {
        icon: 'rocket',
        title: 'Testing and release preparation',
        body: 'We test on real devices, support acceptance checks with your team, and prepare store assets and submissions.',
        visual: 'release',
      },
    ],
    footnote: {
      before: 'Planning for users beyond the capital? See our ',
      link: {
        label: 'mobile app development in Saudi Arabia',
        href: '/saudi-arabia/mobile-app-development',
      },
      after: ' page.',
    },
    cta: {
      label: 'Request a Riyadh App Estimate',
      kind: 'book',
      source: 'services',
    },
  },

  route: {
    eyebrow: {
      icon: 'code',
      label: 'Choosing the technology',
    },
    title: 'Which Technology Fits Your App?',
    intro: 'The right approach comes from what the app has to do, not from a default preference. Device features, performance needs, integrations and long-term maintenance all count, and your IT team or vendor standards may narrow the choice further.',
    options: [
      {
        situation: 'You need a consistent, branded interface on Android and iOS from one codebase',
        route: 'Flutter',
        tradeoff: 'Dart is less widely known than JavaScript, so plan for who will maintain it.',
        link: {
          label: 'Flutter app development',
          href: '/services/custom-app-development/flutter',
        },
      },
      {
        situation: 'You need both platforms quickly and want to share logic with a React-based web product',
        route: 'React Native',
        tradeoff: 'Some third-party SDKs may need native bridging.',
        link: {
          label: 'React Native app development',
          href: '/services/custom-app-development/react-native',
        },
      },
      {
        situation: 'Your app depends on deep device features, heavy graphics or a platform-specific SDK',
        route: 'Native (Kotlin and Swift)',
        tradeoff: 'Two codebases take more effort to build and maintain.',
      },
    ],
    closing: 'We recommend a route once we have seen your feature list and the systems the app must connect to.',
  },

  timing: {
    eyebrow: {
      icon: 'clock',
      label: 'When to build',
    },
    title: 'Signs Your Riyadh Business Is Ready for an App',
    items: [
      {
        icon: 'file-check',
        lead: 'Your approvals sit in chat threads and inboxes.',
        body: 'A staff app can give each request an owner, a status and a record.',
      },
      {
        icon: 'store',
        lead: 'You run several branches.',
        body: 'Customers can pick a location, and managers can follow activity across sites in one place.',
      },
      {
        icon: 'layers',
        lead: 'You already have a web platform or software product.',
        body: 'A mobile app can give your users quicker access to the features they open most, such as notifications and account tasks.',
      },
      {
        icon: 'flask-conical',
        lead: 'You have a product to test with users or investors.',
        body: 'A minimum viable product (MVP) proves one core journey before you fund the rest.',
      },
      {
        icon: 'refresh-cw',
        lead: 'Your existing app draws complaints.',
        body: 'An audit shows whether crashes, Arabic layout problems or slow screens call for a repair or a rebuild.',
      },
    ],
  },

  process: {
    eyebrow: {
      icon: 'workflow',
      label: 'How we work',
    },
    title: 'How a Riyadh App Project Runs Remotely',
    stages: [
      {
        name: 'Discover',
        happens: 'We meet your stakeholders online and document users, tasks and constraints.',
        decide: 'Who signs off and what the first release must solve.',
      },
      {
        name: 'Plan',
        happens: 'We map journeys, integrations, hosting and the access you need to arrange.',
        decide: 'Scope, priorities and responsibilities.',
      },
      {
        name: 'Design',
        happens: 'We prototype key screens in Arabic and English.',
        decide: 'Approve the flows before development starts.',
      },
      {
        name: 'Build and integrate',
        happens: 'We develop in stages and connect the app to your systems.',
        decide: 'Review progress and rank any changes.',
      },
      {
        name: 'Test and prepare',
        happens: 'We test on devices, support your acceptance checks and prepare store assets.',
        decide: 'Whether the app is ready to submit.',
      },
      {
        name: 'Launch and improve',
        happens: 'We support the release and review user feedback with you.',
        decide: 'Which improvements come next.',
      },
    ],
    footnote: 'We are two and a half hours ahead of Riyadh. At the start, we agree which days and times suit your team for video calls and design reviews.',
    cta: {
      label: 'Send Your Project Brief',
      kind: 'book',
      source: 'process-timeline',
    },
  },

  launch: {
    eyebrow: {
      icon: 'shield',
      label: 'Launch readiness',
    },
    title: 'Arrange These Before Your App Goes to Review',
    items: [
      {
        icon: 'apple',
        tag: 'App Store',
        title: 'Apple developer account',
        body:
          'Enrol under the company that should own the app. Name the person who will control the account and gather the organisation details Apple asks for.',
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
          'Decide who owns the Play Console account, and check whether closed-testing requirements apply before you announce a launch date.',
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
          'Saudi data protection law has been enforceable since 14 September 2024. Ask your legal or compliance team to review what the app collects, where the data is stored and any transfer outside the Kingdom.',
        facts: [
          { k: 'Review', v: 'Data collected' },
          { k: 'Decide', v: 'Hosting location' },
          { k: 'Check', v: 'Transfer conditions' },
        ],
      },
    ],
    recheck:
      'If the app takes orders, check how they reach your ZATCA-compliant invoicing system. Recheck all official requirements before you fix a launch date.',
    tagline: 'Prepare · Test · Release',
    featuredIndex: 1,
  },

  why: {
    eyebrow: {
      icon: 'sparkles',
      label: 'Why Bixeltek',
    },
    title: 'Why Work With Bixeltek on Your Riyadh App',
    intro:
      'Choosing an app partner is easier when you know how they work. We start with how your business runs today, plan Arabic and English experiences together and keep the app, admin tools and system connections in one scope. Because we work with you remotely, you get regular calls, shared designs and test builds, so you can see progress and give feedback at every stage.',
    pillars: [
      {
        lead: 'We start with your process.',
        body: 'We map who does what today before deciding which screens to build, so the app fits how your team actually works.',
      },
      {
        lead: 'Arabic and English from the first wireframe.',
        body: 'Both layouts are planned together, not translated at the end.',
      },
      {
        lead: 'One plan for the app and your systems.',
        body: 'APIs, admin tools and integrations are scoped alongside the mobile screens, so nothing surfaces late.',
      },
      {
        lead: 'Clear communication across time zones.',
        body: 'Based in Hyderabad, India, we work remotely with Riyadh teams through scheduled calls, shared designs and test builds.',
      },
    ],
    localities: {
      heading: 'We work remotely with businesses across',
      city: 'Riyadh',
      areas: ['Al Olaya', 'Al Malaz', 'Al Sulimaniyah', 'Al Nakheel', 'Al Yasmin'],
      link: {
        label: 'our Riyadh services',
        href: '/saudi-arabia/riyadh',
      },
      mapImage: riyadhMapImg.src,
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
    title: 'See an App We Built: Guerr',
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
    title: 'Riyadh Services Around Your App',
    intro: 'An app needs people to find it. These services cover the website, search visibility and campaigns that bring users in.',
    cards: [
      {
        title: 'Web Design & Development in Riyadh',
        description: 'A website that explains the app and links to both stores.',
        linkText: 'Explore Web Design in Riyadh',
        destination: '/saudi-arabia/riyadh/web-design-services',
      },
      {
        title: 'Google Ads Management in Riyadh',
        description: 'Reach people already searching for what your app offers.',
        linkText: 'Explore Google Ads in Riyadh',
        destination: '/saudi-arabia/riyadh/google-ads-management',
      },
      {
        title: 'Meta Ads Management',
        description: 'Run paid social campaigns on Facebook and Instagram to introduce your app and drive enquiries.',
        linkText: 'Explore Meta Ads Management',
        destination: '/services/meta-ads',
      },
      {
        title: 'SEO Services in Riyadh',
        description: 'Help people searching in your category find your business.',
        linkText: 'Explore SEO in Riyadh',
        destination: '/saudi-arabia/riyadh/seo-services',
      },
      {
        title: 'Ecommerce Development',
        description: 'Connect your mobile app with a fast online storefront, catalogue, and checkout.',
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
    title: 'Questions About App Development in Riyadh',
    items: [
      {
        q: 'How much does an app cost in Riyadh?',
        a: 'Cost depends on user roles, platforms, languages, screens and integrations. We estimate after we have defined your first release, so the figure is tied to a written scope.',
      },
      {
        q: 'Do we need both Android and iOS at launch?',
        a: 'Not always. If your users are mostly on one platform, starting there can shorten the first release. We look at who will use the app and which devices they carry before recommending either.',
      },
      {
        q: 'Do you have a team or office in Riyadh?',
        a: 'No. Our team is based in Hyderabad, India, and works with Riyadh clients remotely through scheduled calls, shared designs and test builds.',
      },
      {
        q: 'Can the app connect to our ERP or CRM?',
        a: 'Often, if the system offers an API or another supported connection. We check access, documentation and ownership with your IT team before we commit to it.',
      },
      {
        q: 'Can employees sign in with their company accounts?',
        a: 'Single sign-on can be planned where your identity provider supports it. Share your security requirements with us during discovery.',
      },
      {
        q: 'How long will development take?',
        a: 'A first release with a single journey is quicker than a multi-role platform. We set the timeline once features, approvals and third-party access are clear.',
      },
      {
        q: 'Who owns the code and the store accounts?',
        a: 'We recommend registering the Apple and Google accounts under your company from the start. Ownership of source code and design files is agreed in writing before work begins.',
      },
      {
        q: 'Do you support the app after launch?',
        a: 'Yes. Support can cover fixes, operating-system updates and new features, with scope and terms agreed for each project.',
      },
    ],
    helpTitle: 'Preparing an internal proposal?',
    helpBody: 'Tell us what your decision-makers need to know, and we will start with those questions.',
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
    title: 'Bring Us Your Riyadh App Brief',
    body: 'A rough outline is enough. Tell us who the app serves, what they need to finish and which systems it touches. We will discuss a sensible first release and what an estimate requires.',
    primary: {
      label: 'Plan Your Riyadh App',
      kind: 'book',
      source: 'final-cta',
    },
    footerLine: 'Bixeltek · Hyderabad, India · Android and iOS app development',
  },
}

export default data