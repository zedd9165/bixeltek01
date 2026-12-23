import type { PageData } from './types'
import guerrAppHeroImg from '@/assets/mobile-app/guerr-app-hero.jpg'
import guerrCaseStudyImg from '@/assets/guerr-case-study.jpeg'
import hyderabadMapImg from '@/assets/mobile-app/hyderabad-map-ui.jpg'

/**
 * Hyderabad x Mobile App Development.
 * Copy is taken verbatim from "Mobile App Development Hyderabad - Service Page" (4 Dec 2026, section 4).
 * Anything marked `placeholder: true` (or tagged // PLACEHOLDER) is TEMP and listed in README.
 *
 * CONFIRM BEFORE PUBLISHING:
 * 1. The five testimonials are verified, approved for use and relevant to this page.
 *    None describes a mobile app project.
 * 2. The Guerr quote is approved by the client.
 * 3. The Google Play closed-testing figures and the Apple enrolment details in the
 *    launch section are still current.
 * 4. The DPDP source link points to a third-party guide. Consider an official source.
 * 5. Code, design file and store account ownership terms in the FAQ match
 *    Bixeltek's standard contract.
 * 6. breadcrumb[2].href uses the old URL pattern and does not match meta.slug.
 *    Confirm which is correct.
 * 7. Add the Hyderabad office address only once confirmed.
 */
const data: PageData = {
  meta: {
    slug: '/india/hyderabad/mobile-app-development',
    title: 'Mobile App Development Company in Hyderabad | Bixeltek',
    description:
      'Custom Android and iOS apps for Hyderabad startups and businesses: Flutter, React Native, integrations and store launch with Bixeltek.',
    primaryKeyword: 'mobile app development company in Hyderabad',
    canonical: 'https://bixeltek.com/india/hyderabad/mobile-app-development',
  },
  service: { name: 'Mobile App Development', city: 'Hyderabad', region: 'Telangana', country: 'IN' },
  contact: {
    phoneDisplay: '+91 91000 32301',
    phoneTel: 'tel:+919100032301',
    whatsapp: 'https://wa.me/919100032301',
    email: 'hello@bixeltek.com',
    // address: intentionally omitted: doc says confirm office address first
  },
  breadcrumb: [
    { label: 'Home', href: '/' },
    { label: 'Hyderabad', href: '/india/hyderabad' },
    { label: 'Mobile App Development', href: '/india/hyderabad/mobile-app-development' },
  ],

  hero: {
    eyebrow: { icon: 'smartphone', label: 'Mobile App Development · Hyderabad' },
    title: { rest: 'Mobile App Development Company in', highlight: 'Hyderabad' },
    intro:
      'We design and build custom Android and iOS apps for Hyderabad startups and established businesses. Bring us an idea, a manual process or an app that needs work, and we will help you define what to build first and what it must connect to.',
    primary: { label: 'Discuss Your App Idea', kind: 'book', source: 'hero-primary' },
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
          { label: 'Storefront', rows: [
            { label: 'New arrivals & drops', value: 'Live', tone: 'up' },
            { label: 'Catalog & product detail', value: 'Synced', tone: 'up' },
          ] },
          { label: 'Shopping', rows: [
            { label: 'Wishlist & bag', value: 'Saved', tone: 'up' },
            { label: 'Checkout & payments', value: 'Connected', tone: 'up' },
          ] },
          { label: 'Backend', rows: [
            { label: 'Customer accounts', value: 'Active', tone: 'up' },
            { label: 'Order & inventory API', value: 'Synced', tone: 'up' },
          ] },
        ],
      },
      rightCard: {
        icon: 'rocket',
        title: 'Guerr mobile app',
        value: 'Production',
        progressLabel: 'Core release scope',
        progress: 100,
        checks: ['Android & iOS shopping flow', 'Bag, wishlist & order tracking'],
      },
    },
  },

  appTypes: {
    eyebrow: {
      icon: 'grid-2x2',
      label: 'Applications We Build',
    },

    title: 'Mobile Applications Built Around the Way Your Business Works',

    intro:
      'Your app should fit how your business already runs. These are the kinds of mobile application we build, from customer-facing products to tools your own team uses every day.',

    items: [
      {
        icon: 'shopping-bag',
        title: 'E-commerce & Shopping Apps',
        body:
          'Mobile shopping experiences with product catalogues, secure checkout, payment integrations, order tracking and customer accounts.',
        audience: 'Retail brands · D2C businesses · Online stores',
        visual: 'ecommerce',
      },
      {
        icon: 'calendar-check',
        title: 'Booking & Appointment Apps',
        body:
          'Applications that allow customers to discover services, schedule appointments, manage bookings and receive real-time updates.',
        audience: 'Healthcare · Salons · Service businesses',
        visual: 'booking',
      },
      {
        icon: 'truck',
        title: 'On-Demand & Delivery Apps',
        body:
          'Platforms connecting customers, service providers and delivery teams through service requests, order management and live status updates.',
        audience: 'Logistics · Delivery · Home services',
        visual: 'delivery',
      },
      {
        icon: 'briefcase-business',
        title: 'Business & Operations Apps',
        body:
          'Custom applications for employee management, field reporting, internal workflows, sales activities and everyday operational tracking.',
        audience: 'Enterprises · Sales teams · Operations',
        visual: 'operations',
      },
      {
        icon: 'graduation-cap',
        title: 'Education & Learning Apps',
        body:
          'Digital learning platforms with course access, student accounts, progress tracking, assessments and learning notifications.',
        audience: 'Educational institutions · EdTech · Training providers',
        visual: 'education',
      },
      {
        icon: 'store',
        title: 'Marketplace & Community Apps',
        body:
          'Multi-user platforms where customers, vendors and communities can connect, manage profiles, interact and transact through one application.',
        audience: 'Startups · Marketplaces · Digital platforms',
        visual: 'marketplace',
      },
    ],

    closing: {
      title: 'Have a Different App Idea?',
      body:
        'Tell us what you are planning to build, and we will help you work out the right features and development approach for it.',
      link: { label: 'Explore how we build products', href: '/services/build' },
    },

    cta: {
      label: 'Discuss Your App Idea',
      kind: 'book',
      source: 'app-types',
    },

    transition:
      'Every application has different requirements. Once we understand what you are building, the next step is choosing the right technology to power it.',
  },

  services: {
    eyebrow: { icon: 'layers', label: 'What we deliver' },
    title: 'Custom Mobile App Development Services',
    intro: 'A working app is more than its screens. Your project scope can include the following.',
    items: [
      { icon: 'compass', title: 'Product discovery', body: 'We define user roles, core journeys and a clear boundary for the first release.', visual: 'roles' },
      { icon: 'layout', title: 'App UI/UX design', body: 'We create wireframes and interface designs for each key task, and you review them before coding begins.', visual: 'wireframe' },
      { icon: 'smartphone', title: 'Android and iOS app development', body: 'We build apps for Android phones and iPhones, natively or from a shared codebase, depending on your features.', visual: 'platforms' },
      { icon: 'server', title: 'Backend, APIs and admin panel', body: 'We build the server side that stores data and manages accounts, plus the admin panel your team uses to run the app.', visual: 'server' },
      {
        icon: 'plug', title: 'Integrations',
        body: 'We connect payment gateways, OTP login, maps, push notifications, CRM, ERP and inventory systems, where those systems allow a connection.',
        visual: 'chips',
        chips: ['Payment gateways', 'OTP login', 'Maps', 'Push notifications', 'CRM', 'ERP', 'Inventory'],
      },
      { icon: 'rocket', title: 'Testing and store release', body: 'We check the app on supported devices and prepare production builds and store listing assets.', visual: 'release' },
    ],
    footnote: {
      before: 'See our ',
      link: { label: 'mobile app development approach', href: '/services/mobile-app-development' },
      after: ' for the wider service.',
    },
    cta: { label: 'Request a Scoped Estimate', kind: 'book', source: 'services' },
  },

  route: {
    eyebrow: { icon: 'code', label: 'Technology choice' },
    title: 'Flutter, React Native or Native: Which Fits Your App?',
    intro: 'The right choice depends on what the app must do. Device features, performance, integrations and long-term maintenance all count.',
    options: [
      {
        situation: 'You need Android and iOS with a highly customised interface',
        route: 'Flutter',
        tradeoff: 'Dart is less widely known than JavaScript, so plan for who will maintain it',
        link: { label: 'Flutter app development', href: '/services/custom-app-development/mobile-app-development/flutter' },
      },
      {
        situation: 'You need both platforms from one codebase and expect to reuse logic from a JavaScript or React web product',
        route: 'React Native',
        tradeoff: 'Some device features may need native code',
        link: { label: 'React Native app development', href: '/services/custom-app-development/mobile-app-development/react-native' },
      },
      {
        situation: "The app relies heavily on one platform's hardware or newest features",
        route: 'Native development',
        tradeoff: 'Two platforms mean two codebases',
      },
    ],
    closing: 'We recommend a route after reviewing your features, not before.',
  },

  timing: {
    eyebrow: { icon: 'clock', label: 'Timing' },
    title: 'When Is It the Right Time to Build?',
    items: [
      { icon: 'flask', lead: 'You are testing a new product.', body: 'A minimum viable product (MVP) puts one core journey in front of real users.' },
      { icon: 'users', lead: 'Your field teams report by phone, chat or spreadsheet.', body: 'A sales or service app captures visits, orders and status at the source.' },
      { icon: 'cart', lead: 'Your customers book or reorder often.', body: 'A booking or commerce app shortens a task they repeat.' },
      { icon: 'layers', lead: 'You already run a web platform or software product.', body: 'A mobile app can give your users faster access to the features they use most, with notifications and saved preferences.' },
      { icon: 'refresh', lead: 'Your current app is slow, unstable or hard to change.', body: 'An audit shows whether to repair, modernise or rebuild.' },
    ],
  },

  process: {
    eyebrow: { icon: 'workflow', label: 'How we work' },
    title: 'Our App Development Process',
    stages: [
      { name: 'Discover', happens: 'We study users, goals and essential workflows', decide: 'The problem the first release must solve' },
      { name: 'Plan', happens: 'We map journeys, integrations, platforms and architecture', decide: 'Scope, priorities and platforms' },
      { name: 'Design', happens: 'We create wireframes and interface designs', decide: 'The screens and flows to build' },
      { name: 'Build and integrate', happens: 'We develop the app, backend and connections', decide: 'Changes in priority as you review progress' },
      { name: 'Test and prepare', happens: 'We test key flows, fix issues and prepare builds', decide: 'Readiness to release' },
      { name: 'Launch and improve', happens: 'We support store release and review feedback with you', decide: 'What to improve next' },
    ],
    cta: { label: 'Send Us Your Feature List', kind: 'book', source: 'process-timeline' },
  },

  launch: {
    eyebrow: { icon: 'shield', label: 'Launch readiness' },
    title: 'Sort These Out Before They Delay Your Launch',
    items: [
      {
        icon: 'apple', tag: 'App Store', title: 'Apple developer account',
        body: "To enrol as an organisation, your company needs a legal entity, a D-U-N-S Number, a work email and a working website. Start early, in your company's name.",
        facts: [{ k: 'Fee', v: 'US$99 a year' }, { k: 'Needs', v: 'D-U-N-S Number' }, { k: 'Enrol as', v: 'Organisation' }],
        source: { label: 'Apple: program enrollment', href: 'https://developer.apple.com/help/account/membership/program-enrollment/' },
      },
      {
        icon: 'play', tag: 'Google Play', title: 'Google Play testing',
        body: 'Personal developer accounts created after 13 November 2023 must run a closed test before applying for public release. Check your account type before you fix a launch date.',
        facts: [{ k: 'Testers', v: 'At least 12' }, { k: 'Duration', v: '14 continuous days' }, { k: 'Applies to', v: 'Personal accounts' }],
        source: { label: 'Google Play Console Help', href: 'https://support.google.com/googleplay/android-developer/answer/14151465?hl=en' },
      },
      {
        icon: 'lock', tag: 'DPDP', title: 'Personal data',
        body: "Most duties under India's Digital Personal Data Protection Rules, including notice and security safeguards, apply from 13 May 2027. If your app collects personal data, plan consent screens, access controls and deletion now, and take legal advice on your obligations.",
        facts: [{ k: 'Plan', v: 'Consent screens' }, { k: 'Plan', v: 'Access controls' }, { k: 'Plan', v: 'Deletion' }],
        source: { label: 'DPDP Act guide', href: 'https://gritworks.ai/guides/dpdp-act' },
        deadline: '2027-05-13',
      },
    ],
    recheck: 'These rules change. Recheck the Apple, Google Play and data protection requirements before you lock a launch date.',
    tagline: 'Enrol · Test · Comply',
    featuredIndex: 1,
  },

  why: {
    eyebrow: { icon: 'sparkles', label: 'Why Bixeltek' },
    title: 'Mobile App Developers Who Look Beyond the Screens',
    intro:
      'Hyderabad businesses often come to us with an idea, a manual process or an app that is not working. We start with the job the app has to do, then plan the screens, backend and integrations as one product. You review prototypes and test builds as the work progresses, so you stay close to what is being built.',
    pillars: [
      { lead: 'Product before framework.', body: 'We choose technology after we understand the job the app must do.' },
      { lead: 'The systems around the app.', body: 'We scope APIs, admin tools and integrations alongside the screens, so one plan covers the whole product.' },
      { lead: 'Web and app together.', body: 'If you already run a website or online store, we design the app around that customer journey.' },
      { lead: 'Based in Hyderabad.', body: 'Our team works from Hyderabad, so calls and reviews fit your working day.' },
    ],
    localities: {
      heading: 'Businesses we serve across',
      city: 'Hyderabad',
      areas: ['Hitech City', 'Gachibowli', 'Banjara Hills', 'Kukatpally', 'Secunderabad'],
      link: { label: 'our Hyderabad services', href: '/india/hyderabad' },
      mapImage: hyderabadMapImg.src,
    },
    cta: { label: 'Book a Discovery Call', kind: 'book', source: 'why-pillars' },
  },

  proof: {
    eyebrow: { icon: 'star', label: 'Proof' },
    title: 'App Work and Client Feedback',
    hold: false,
    caseStudy: {
      placeholder: false,
      client: 'Guerr (guerrclo.com)',
      context: 'Guerr needed a custom D2C commerce platform and a mobile shopping experience with OTP-secured checkout, Razorpay payments and an admin sales dashboard.',
      built: 'We built a custom Medusa commerce backend and a mobile storefront with new arrivals, wishlist and bag, OTP-secured Razorpay checkout, abandoned-cart recovery and affiliate workflows.',
      platforms: ['Android', 'iOS', 'Medusa Backend'],
      outcome: [
        { value: 'OTP', label: 'Secured checkout flow' },
        { value: 'Razorpay', label: 'Integrated payments' },
        { value: 'Custom', label: 'Admin & affiliate panel' },
      ],
      quote: 'Bixeltek engineered our custom Medusa commerce platform, checkout security, and mobile shopping experience under one roof.',
      link: { label: 'Read the Guerr case study', href: '/case-studies/guerr-clothing-case-study' },
      media: {
        image: guerrCaseStudyImg.src,
        appScreen: guerrAppHeroImg.src,
        alt: 'Guerr mobile commerce app and custom Medusa storefront built by Bixeltek',
      },
    },
    testimonials: [
      {
        quote: 'Having engineering, modern web speed, and paid media managed under one roof eliminated months of contractor finger-pointing. Our speed increased threefold and conversion rates doubled.',
        name: 'Engineering Lead',
        role: 'Operations',
        company: 'Commercial B2B Engineering Group',
        metric: { value: '2x', label: 'Conversion rate' },
      },
      {
        quote: 'The difference with Bixeltek is they understand unit economics. They report actual booked consultations, show-up rates, and revenue attribution.',
        name: 'Practice Director',
        role: 'Partner',
        company: 'Dental & Healthcare Partners',
        metric: { value: '210+', label: 'Monthly bookings' },
      },
      {
        quote: 'Their team re-architected our storefront and acquisition pipelines. Cart abandonment dropped significantly and our return on ad spend jumped.',
        name: 'Growth Lead',
        role: 'Ecommerce',
        company: 'Omnichannel Retail Brand',
        metric: { value: '-31%', label: 'Cart drop-off' },
      },
      {
        quote: 'Bixeltek delivered a corporate digital identity and web application that positioned us alongside top-tier global firms with meticulous attention to detail.',
        name: 'Managing Partner',
        role: 'Advisory',
        company: 'Global Advisory & Tech Capital',
        metric: { value: '3.2x', label: 'Inbound pipeline' },
      },
      {
        quote: 'From custom landing pages to local visibility, Bixeltek delivered consistently every month with clear, transparent weekly reporting.',
        name: 'Network Lead',
        role: 'Director',
        company: 'Specialty Dental Network',
        metric: { value: '180+', label: 'Consultations / mo' },
      },
    ],
  },

  connected: {
    eyebrow: { icon: 'plug', label: 'Related services' },
    title: 'What Your App May Need Around It',
    intro: 'Mobile apps rarely work alone. These services cover the web applications, website, search, advertising and automation around your app.',
    cards: [
      {
        title: 'Web Design & Development in Hyderabad',
        description: 'A high-converting website that explains and promotes your app to turn visitors into users.',
        linkText: 'Explore Web Design in Hyderabad',
        destination: '/web-design-services-hyderabad',
      },
      {
        title: 'Google Ads Management in Hyderabad',
        description: 'Capture high-intent search demand and drive qualified app installs or enquiries.',
        linkText: 'Explore Google Ads in Hyderabad',
        destination: '/google-ads-agency-hyderabad',
      },
      {
        title: 'Meta Ads Management in Hyderabad',
        description: 'Paid social campaigns on Facebook and Instagram to introduce your app and scale user acquisition.',
        linkText: 'Explore Meta Ads in Hyderabad',
        destination: '/india/hyderabad/meta-ads',
      },
      {
        title: 'SEO Services in Hyderabad',
        description: 'Build organic discovery among people searching for your app, category, and services.',
        linkText: 'Explore SEO Services in Hyderabad',
        destination: '/seo-agency-hyderabad',
      },
      {
        title: 'Ecommerce Development in Hyderabad',
        description: 'Connect your mobile shopping experience with a fast storefront, catalogue, and checkout.',
        linkText: 'Explore Ecommerce in Hyderabad',
        destination: '/india/hyderabad/ecommerce-development',
      },
    ],
  },

  faq: {
    eyebrow: { icon: 'message', label: 'FAQs' },
    title: 'Questions About App Development in Hyderabad',
    items: [
      { q: 'How much does it cost to develop a mobile app in Hyderabad?', a: 'Cost depends on the number of platforms, user roles, screens, integrations and backend work. Design complexity, testing and support also affect it. We estimate after defining your first release, so the figure matches a written scope.' },
      { q: 'How long does app development take?', a: 'A focused first release takes less time than a multi-role product with several integrations. We set the timeline once features and dependencies are clear. Include store account setup and testing in your launch date.' },
      { q: 'Do I need both Android and iOS at launch?', a: 'Not always. If most of your users are on one platform, starting there can shorten the first release. We look at your audience and devices before recommending either.' },
      { q: 'Can you start with an MVP?', a: 'Yes. We limit the first version to the journey that tests your idea, then plan later features from user feedback.' },
      { q: 'What should I send to get an accurate estimate?', a: 'Send who will use the app, the three tasks they must complete and the platforms you need. Add any software it must connect to, example apps you like and your target launch date.' },
      { q: 'Can you take over an existing app?', a: 'We can assess it first. Share access to the source code, store accounts and known issues so we can advise on repair or rebuild.' },
      { q: 'Can the app connect to our existing software?', a: 'Often, if the system provides an API or another supported connection. We check access and documentation before including it in scope.' },
      { q: 'Who owns the code and the store accounts?', a: 'We recommend registering the Apple and Google accounts under your company from the start. Ownership of source code and design files is agreed in writing before work begins.' },
      { q: 'Do you support the app after launch?', a: 'Yes. Support can cover bug fixes, performance work, operating system updates and new features. The terms are agreed for each project.' },
    ],
    helpTitle: 'Still holding back?',
    helpBody: 'Tell us the idea in two lines. A specialist replies with the first questions that matter.',
    helpCta: { label: 'Book a call', kind: 'book', source: 'faq-help' },
  },

  finalCta: {
    eyebrow: { icon: 'rocket', label: 'Start here' },
    title: 'Plan Your App With a Hyderabad Development Team',
    body: 'Tell us who the app is for and what they need to do. We will discuss the first release, the platforms and what we need for an estimate.',
    primary: { label: 'Book an App Scoping Call', kind: 'book', source: 'final-cta' },
  },
}

export default data