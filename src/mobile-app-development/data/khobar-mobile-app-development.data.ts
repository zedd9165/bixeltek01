import type { PageData } from './types'
import guerrAppHeroImg from '@/assets/mobile-app/guerr-app-hero.jpg'
import guerrCaseStudyImg from '@/assets/guerr-case-study.jpeg'
import khobarMapImg from '@/assets/mobile-app/khobar-map-ui.jpg'

/**
 * Khobar x Mobile App Development.
 * Same PageData structure as the Hyderabad page, including why.localities.
 *
 * CONFIRM BEFORE PUBLISHING:
 * 1. Bixeltek delivers Arabic and right-to-left (RTL) app interfaces.
 * 2. Bixeltek can integrate mada, Apple Pay, Tabby, Tamara, OTP sign-in, POS,
 *    booking and loyalty systems.
 * 3. The district names in why.localities. The live Eastern Province page names no
 *    Khobar districts.
 * 4. No Khobar office, local team, Saudi phone number or in-person meeting is claimed.
 * 5. Guerr is not presented as a Khobar client. Confirm the client approved the quote.
 * 6. Add the map image asset: @/assets/mobile-app/khobar-map-ui.jpg
 * 7. The URL pattern /saudi-arabia/khobar/ is new. Existing pages use
 *    /saudi-arabia/eastern-province/. Choose one before publishing.
 * 8. Publish /saudi-arabia/mobile-app-development before linking to it.
 * 9. The "Trusted by businesses across India, North America and Saudi Arabia"
 *    claim (trust.heading) is backed by real clients in all three regions.
 * 10. Code, design file and store account ownership terms in the FAQ match
 *     Bixeltek's standard contract.
 * 11. The PDPL enforcement date and store account requirements in the launch
 *     section are still current.
 * 12. appTypes.closing links to the digital growth audit, which does not obviously
 *     match the "Testing an idea first?" message. Confirm the link is intended.
 * 13. Payment gateway links use two different URL patterns (services.footnote and
 *     connected.cards). Confirm both resolve.
 */

const data: PageData = {
  meta: {
    slug: '/saudi-arabia/khobar/mobile-app-development',
    title: 'Mobile App Development Company in Khobar | Bixeltek',
    description: 'Android and iOS apps for Khobar cafés, retailers, clinics and startups: ordering, booking, loyalty and Arabic screens, built remotely by Bixeltek.',
    primaryKeyword: 'mobile app development company in Khobar',
    canonical: 'https://bixeltek.com/saudi-arabia/khobar/mobile-app-development',
    secondaryKeywords: [
      'mobile app development Khobar',
      'app development company in Al Khobar',
      'app developers in Khobar',
      'Android app development Khobar',
      'iOS app development Khobar',
      'MVP app development Khobar',
      'ordering and booking app Khobar',
    ],
    supportingTerms: [
      'MVP',
      'customer app',
      'online ordering',
      'appointment booking',
      'loyalty program',
      'push notifications',
      'mada',
      'Apple Pay',
      'Tabby',
      'Tamara',
      'Arabic and English app',
      'user experience',
      'analytics',
      'PDPL',
      'App Store release',
      'Google Play release',
      'post-launch support',
    ],
  },

  service: {
    name: 'Mobile App Development',
    city: 'Khobar',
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
      label: 'Al Khobar',
      href: '/saudi-arabia/al-khobar',
    },
    {
      label: 'Mobile App Development',
      href: '/saudi-arabia/khobar/mobile-app-development',
    },
  ],

  hero: {
    eyebrow: {
      icon: 'smartphone',
      label: 'Mobile App Development · Khobar',
    },
    title: {
      rest: 'Mobile app development company in',
      highlight: 'Khobar',
    },
    intro:
      'We design and build Android and iOS apps for Khobar brands and founders who want customers to order, book, return or try something new from their phones. We help you choose the few journeys that matter for launch, then design and build around them.',
    supportingLine:
      'Ordering · Booking · Loyalty · MVPs · Arabic and English · Store launch',
    trustLine:
      'Delivered remotely from Hyderabad for teams in Khobar',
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
    title: 'Customer-Facing Apps for Khobar Brands and Startups',
    intro: 'An app people choose to keep has to make one thing noticeably easier. Think about what your customers already do again and again, or the single problem your new product solves. These are the kinds of app we build around that.',
    items: [
      {
        icon: 'utensils',
        title: 'Food, Café & Pickup Apps',
        body: 'Menus with options, pickup or delivery selection, saved orders and rewards for returning customers.',
        audience: 'Cafés · Restaurants · Cloud kitchens',
        visual: 'delivery',
      },
      {
        icon: 'shopping-bag',
        title: 'Fashion & Lifestyle Commerce Apps',
        body: 'Collections, sizes, wishlists, checkout and order tracking, with new arrivals that are easy to browse.',
        audience: 'Boutiques · Beauty · D2C brands',
        visual: 'ecommerce',
      },
      {
        icon: 'calendar-check',
        title: 'Wellness & Appointment Apps',
        body: 'Customers choose a service, a person and a time, receive reminders and rebook without a phone call.',
        audience: 'Clinics · Salons · Gyms',
        visual: 'booking',
      },
      {
        icon: 'rocket',
        title: 'Startup MVPs',
        body: 'A focused first product with the core journey, basic admin tools and analytics to learn from real use.',
        audience: 'Founders · New ventures · Innovation teams',
        visual: 'operations',
      },
      {
        icon: 'graduation-cap',
        title: 'Education & Learning Apps',
        body: 'Arabic and English learning apps with course access, student accounts, progress tracking and notifications.',
        audience: 'Academies · EdTech · Coaching',
        visual: 'education',
      },
      {
        icon: 'store',
        title: 'Local Marketplace Apps',
        body: 'Profiles, listings, requests and payments that bring providers and customers together.',
        audience: 'Home services · Events · Rentals',
        visual: 'marketplace',
      },
    ],
    closing: {
      title: 'Testing an Idea First?',
      body: 'You may not need every feature, or even two platforms, on day one. We can help you decide what to prove before you spend on the rest.',
      link: { label: 'Explore our digital growth audit', href: '/services/digital-growth-audit' },
    },
    cta: {
      label: 'Share Your App Concept',
      kind: 'book',
      source: 'app-types',
    },
    transition: 'With the audience and core journey chosen, you can see what the build involves.',
  },

  services: {
    eyebrow: {
      icon: 'layers',
      label: 'What a project includes',
    },
    title: 'From Product Idea to an App Customers Can Use',
    intro: 'The scope follows your product. These are the parts we plan with you:',
    items: [
      {
        icon: 'compass',
        title: 'Product definition',
        body: 'We agree the audience, the core journey and how you will measure success, and we write down what waits for a later release.',
        visual: 'roles',
      },
      {
        icon: 'layout',
        title: 'Experience and interface design',
        body: 'We build clickable prototypes in Arabic and English that you can show to real customers before any coding starts.',
        visual: 'wireframe',
      },
      {
        icon: 'smartphone',
        title: 'Cross-platform or native build',
        body: 'We develop for Android and iPhone using the approach that suits your features and budget priorities.',
        visual: 'platforms',
      },
      {
        icon: 'server',
        title: 'Backend and content control',
        body: 'We build the services behind the app and an admin panel where you manage products, menus, bookings, offers and users.',
        visual: 'server',
      },
      {
        icon: 'plug',
        title: 'Payments and engagement tools',
        body: 'We set up checkout, sign-in, notifications and analytics, with point-of-sale or booking links where the system allows.',
        chips: [
          'mada',
          'Apple Pay',
          'Tabby',
          'Tamara',
          'OTP login',
          'Push notifications',
          'Analytics',
          'POS',
        ],
        visual: 'chips',
      },
      {
        icon: 'rocket',
        title: 'Launch preparation',
        body: 'We test the app, write store descriptions, prepare screenshots and support the submission.',
        visual: 'release',
      },
    ],
    footnote: {
      before: 'Need local checkout integrations? See our ',
      link: {
        label: 'payment gateway integration service',
        href: '/services/ecommerce-development/payment-gateway-integration',
      },
      after: '.',
    },
    cta: {
      label: 'Request a Khobar App Estimate',
      kind: 'book',
      source: 'services',
    },
  },

  route: {
    eyebrow: {
      icon: 'code',
      label: 'Choosing the technology',
    },
    title: 'What Should Your First Release Be Built With?',
    intro: 'For a new customer app, the useful question is how quickly you can learn from users without making later changes harder. Device features, performance, integrations and long-term maintenance all shape the answer.',
    options: [
      {
        situation: 'You want a brand-led interface that looks and behaves the same on Android and iPhone',
        route: 'Flutter',
        tradeoff: 'Dart is less widely known than JavaScript, so plan for who will maintain it.',
        link: {
          label: 'Flutter app development',
          href: '/services/custom-app-development/mobile-app-development/flutter',
        },
      },
      {
        situation: 'You want both platforms from one codebase and expect to share logic or APIs with a React web product',
        route: 'React Native',
        tradeoff: 'Not all web code carries over to mobile.',
        link: {
          label: 'React Native app development',
          href: '/services/custom-app-development/mobile-app-development/react-native',
        },
      },
      {
        situation: 'Your experience depends on advanced camera, motion or the newest platform features',
        route: 'Native (Kotlin and Swift)',
        tradeoff: 'Each platform is built and maintained separately.',
      },
    ],
    closing: 'A shared codebase is often practical for a first release, but we confirm it against your features first.',
  },

  timing: {
    eyebrow: {
      icon: 'clock',
      label: 'When to build',
    },
    title: 'Is Your Khobar Business Ready for a Customer App?',
    items: [
      {
        icon: 'repeat',
        lead: 'Your customers come back often.',
        body: 'Reordering, rebooking and rewards give the app a reason to stay on their phones.',
      },
      {
        icon: 'message-circle',
        lead: 'Orders arrive through direct messages.',
        body: 'A structured flow reduces back-and-forth and missed details.',
      },
      {
        icon: 'percent',
        lead: 'You depend heavily on third-party platforms.',
        body: 'Your own app can give loyal customers a direct route, alongside the channels you keep.',
      },
      {
        icon: 'flask-conical',
        lead: 'You can describe your idea in one sentence.',
        body: 'That is a good moment to prototype it and test it as an MVP.',
      },
      {
        icon: 'monitor-smartphone',
        lead: 'Your website is not enough on mobile.',
        body: 'If customers need saved preferences, notifications or device features, an app may help.',
      },
    ],
  },

  process: {
    eyebrow: {
      icon: 'workflow',
      label: 'How we work',
    },
    title: 'How We Shape and Launch Your App',
    stages: [
      {
        name: 'Discover',
        happens: 'We define the audience, the problem and what success looks like.',
        decide: 'The one journey the release must get right.',
      },
      {
        name: 'Plan',
        happens: 'We set features, platforms, integrations and content needs.',
        decide: 'What launches now and what waits.',
      },
      {
        name: 'Design',
        happens: 'We build a clickable prototype in the agreed languages.',
        decide: 'Changes after you try it with sample users.',
      },
      {
        name: 'Build and integrate',
        happens: 'We develop the app, admin panel and payment connections.',
        decide: 'Review builds and adjust priorities.',
      },
      {
        name: 'Test and prepare',
        happens: 'We check journeys, payments and store materials.',
        decide: 'Launch readiness and date.',
      },
      {
        name: 'Launch and improve',
        happens: 'We support the release and review early usage with you.',
        decide: 'The next features worth funding.',
      },
    ],
    footnote: 'Menus, product photos, offers and Arabic copy often take longer than expected. Assign someone to supply them early.',
    cta: {
      label: 'Send Us Your Idea',
      kind: 'book',
      source: 'process-timeline',
    },
  },

  launch: {
    eyebrow: {
      icon: 'shield',
      label: 'Launch readiness',
    },
    title: 'Get Your Brand Ready for the App Stores',
    items: [
      {
        icon: 'apple',
        tag: 'App Store',
        title: 'Apple developer account',
        body:
          'Open the account in the name of the business that owns the brand, and check how that name will appear to customers on the App Store.',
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
          'Prepare the developer account, icon, screenshots and descriptions. Newer personal accounts have testing requirements, so check your account type before you announce a date.',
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
          'Loyalty profiles, addresses and marketing messages involve personal data. The PDPL has been enforceable since 14 September 2024, so plan consent and deletion with legal advice.',
        facts: [
          { k: 'Review', v: 'Data collected' },
          { k: 'Decide', v: 'Hosting location' },
          { k: 'Check', v: 'Transfer conditions' },
        ],
      },
    ],
    recheck:
      'Payment providers review merchants on their own timelines. Apply early, and recheck store and legal requirements before you announce a launch.',
    tagline: 'Prepare · Test · Release',
    featuredIndex: 1,
  },

  why: {
    eyebrow: {
      icon: 'sparkles',
      label: 'Why Bixeltek',
    },
    title: 'Why Build Your Khobar Customer App With Bixeltek?',
    intro:
      'Most customer apps begin with one question: what should people be able to do from their phones? We help you answer it before design or development starts, keep the first release focused on that journey and build it so you can learn from real use. You review prototypes and test builds as the work moves forward, so you stay close to the product without managing the technical detail.',
    pillars: [
      {
        lead: 'Focused first releases.',
        body: 'We separate what proves the idea from what can come later, so early budget goes to the journey that matters.',
      },
      {
        lead: 'Design you can test early.',
        body: 'Prototypes let you collect reactions from real customers before development costs build up.',
      },
      {
        lead: 'Honest scoping.',
        body: 'If a mobile website or a single platform is enough for now, we say so rather than sell you a bigger build.',
      },
      {
        lead: 'Clear remote communication.',
        body: 'Based in Hyderabad, India, we work with Khobar teams through scheduled calls, shared prototypes and regular test builds.',
      },
    ],
    localities: {
      heading: 'We work remotely with businesses across',
      city: 'Khobar',
      areas: [
        'Al Ulaya',
        'Al Aqrabiyah',
        'Al Rakah',
        'Al Thuqbah',
        'Al Hizam Al Dhahabi',
      ],
      link: {
        label: 'our Al Khobar services',
        href: '/saudi-arabia/al-khobar',
      },
      mapImage: khobarMapImg.src,
    },
    cta: {
      label: 'Discuss Your First Release',
      kind: 'book',
      source: 'why-pillars',
    },
  },

  proof: {
    eyebrow: {
      icon: 'star',
      label: 'App work and client feedback',
    },
    title: 'A Commerce App We Delivered: Guerr',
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
    title: 'Help Khobar Customers Find and Use Your App',
    intro: 'Launching is the start. These services support how customers discover the app, pay inside it and come back to it.',
    cards: [
      {
        title: 'Web Design in the Eastern Province',
        description: 'A landing page with clear links to both stores.',
        linkText: 'Explore Web Design',
        destination: '/saudi-arabia/eastern-province/web-design-services',
      },
      {
        title: 'Google Ads in the Eastern Province',
        description: 'Reach people actively searching for what your app offers.',
        linkText: 'Explore Google Ads',
        destination: '/saudi-arabia/eastern-province/google-ads-management',
      },
      {
        title: 'Meta Ads Management',
        description: 'Reach new audiences on Instagram and Facebook.',
        linkText: 'Explore Meta Ads',
        destination: '/services/meta-ads',
      },
      {
        title: 'SEO Services in the Eastern Province',
        description: 'Help local searchers discover your brand.',
        linkText: 'Explore SEO',
        destination: '/saudi-arabia/eastern-province/seo-services',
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
    title: 'Khobar App Development FAQs',
    items: [
      {
        q: 'How much will our app cost?',
        a: 'Cost depends on features, platforms, languages, integrations and admin tools. We estimate once your first release is defined, so the figure is tied to a written scope.',
      },
      {
        q: 'Can you start with a small version of the app?',
        a: 'Yes. We define a minimum viable product around one core journey and plan later features from what users actually do.',
      },
      {
        q: 'Do we need both Android and iOS at launch?',
        a: 'Not always. If most of your customers use one platform, starting there can shorten the first release. We look at your audience and devices before recommending either.',
      },
      {
        q: 'Should our café or store build an app or improve the website?',
        a: 'If customers visit rarely, a good mobile website may be enough. An app suits repeat ordering, rewards or notifications.',
      },
      {
        q: 'Can the app connect to our point-of-sale system?',
        a: 'It depends on whether the system provides an API or another supported connection. We check this before including it in scope.',
      },
      {
        q: 'Can customers pay with mada or Apple Pay?',
        a: 'These are usually added through a supporting payment gateway, subject to your merchant approval.',
      },
      {
        q: 'Do you have an office in Khobar?',
        a: 'No. Our team is based in Hyderabad, India, and works with Khobar clients remotely through calls, prototypes and test builds.',
      },
      {
        q: 'Who owns the code and the store accounts?',
        a: 'We recommend registering the Apple and Google accounts under your business from the start. Ownership of source code and design files is agreed in writing before work begins.',
      },
      {
        q: 'What happens after launch?',
        a: 'Support can include fixes, operating-system updates and new features, with terms agreed for each project.',
      },
    ],
    helpTitle: 'Still deciding if you need an app?',
    helpBody: 'Tell us how customers buy or book today, and we will talk through the options.',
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
    title: 'What Should Khobar Customers Be Able to Do in Your App?',
    body: 'Tell us who they are, the action you want to make easier and how you serve them today. We will discuss a sensible first release and what we need for an estimate.',
    primary: {
      label: 'Plan Your Khobar App',
      kind: 'book',
      source: 'final-cta',
    },
    footerLine: 'Bixeltek · Hyderabad, India · Android and iOS app development',
  },
}

export default data