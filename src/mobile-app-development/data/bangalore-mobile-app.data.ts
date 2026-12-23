import type { PageData } from './types'
import guerrAppHeroImg from '@/assets/mobile-app/guerr-app-hero.jpg'
import guerrCaseStudyImg from '@/assets/guerr-case-study.jpeg'
import bangaloreMapImg from '@/assets/mobile-app/bangalore-map-ui.jpg'

/**
 * Bangalore x Mobile App Development.
 * Content aligned to the Hyderabad PageData structure.
 * Bangalore-specific copy is retained; unverified claims and unsupported fields are excluded.
 */

const data: PageData = {
  meta: {
    slug: '/india/bangalore/mobile-app-development',
    title: 'Mobile App Development Company in Bangalore | Bixeltek',
    description:
      'Build an Android or iOS app for your Bangalore business with Bixeltek. We help you plan the product, develop its features and integrations, and prepare for launch.',
    primaryKeyword: 'mobile app development company Bangalore',
    canonical: 'https://bixeltek.com/india/bangalore/mobile-app-development',
    secondaryKeywords: [
      'mobile app development Bangalore',
      'app development company in Bangalore',
      'Android app development Bangalore',
      'iOS app development Bangalore',
      'Flutter app development Bangalore',
      'React Native app development Bangalore',
      'mobile app development Bengaluru',
    ],
    supportingTerms: [
      'MVP',
      'companion app',
      'UI/UX design',
      'backend and APIs',
      'admin panel',
      'payment gateway integration',
      'OTP integration',
      'push notifications',
      'Kotlin',
      'Swift',
      'Flutter',
      'React Native',
      'App Store release',
      'Google Play release',
      'post-launch support',
    ],
  },

  service: {
    name: 'Mobile App Development',
    city: 'Bangalore',
    region: 'Karnataka',
    country: 'IN',
  },

  contact: {
    phoneDisplay: '+91 91000 32301',
    phoneTel: 'tel:+919100032301',
    whatsapp: 'https://wa.me/919100032301',
    email: 'hello@bixeltek.com',
  },

  breadcrumb: [
    { label: 'Home', href: '/' },
    { label: 'Bangalore', href: '/india/bangalore' },
    {
      label: 'Mobile App Development',
      href: '/india/bangalore/mobile-app-development',
    },
  ],

  hero: {
    eyebrow: {
      icon: 'smartphone',
      label: 'Mobile App Development · Bangalore',
    },
    title: {
      rest: 'Mobile app development company for',
      highlight: 'Bangalore businesses',
    },
    intro:
      'Have a product idea, a business process that still runs manually or an app that no longer supports your growth? We help you turn that requirement into an Android or iOS application, from defining the first release and planning the right integrations to building, testing and preparing it for the app stores.',
    supportingLine:
      'Android · iOS · Flutter · React Native · Backend and APIs · Store launch',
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
    heading: '',
    stats: [],
    badges: [],
  },

  appTypes: {
    eyebrow: {
      icon: 'grid-2x2',
      label: 'Applications We Build',
    },
    title: 'Let’s Build the Mobile Application Your Customers or Team Actually Need',
    intro:
      'Whether you’re a Bengaluru startup validating an MVP, a SaaS team extending its product to mobile or an established business digitising day-to-day operations, we’ll shape the app around the people who will use it and the job they need to get done.',
    items: [
      {
        icon: 'shopping-bag',
        title: 'E-commerce & Shopping Apps',
        body:
          'Give your customers a simpler way to browse products, manage their accounts and complete purchases. We can connect your catalogue, checkout, payment gateway, order tracking and inventory workflows.',
        audience: 'Retail brands · D2C businesses · Online stores',
        visual: 'ecommerce',
      },
      {
        icon: 'calendar-check',
        title: 'Booking & Appointment Apps',
        body:
          'Let customers find the right service, choose an available slot, manage appointments and receive updates without relying on repeated calls or messages.',
        audience: 'Healthcare · Salons · Service businesses',
        visual: 'booking',
      },
      {
        icon: 'truck',
        title: 'On-Demand & Delivery Apps',
        body:
          'Bring customers, providers and delivery teams into one workflow with service requests, assignment, order management, location updates and status tracking.',
        audience: 'Logistics · Delivery · Home services',
        visual: 'delivery',
      },
      {
        icon: 'briefcase-business',
        title: 'Business & Operations Apps',
        body:
          'Give your employees and operations teams a mobile way to manage tasks, submit field reports, update sales activities and access the information they need while away from their desks.',
        audience: 'Businesses · Sales teams · Operations',
        visual: 'operations',
      },
      {
        icon: 'graduation-cap',
        title: 'Education & Learning Apps',
        body:
          'Help learners access courses, track progress, complete assessments and receive updates, while giving administrators the tools to manage learning activity.',
        audience: 'Educational institutions · EdTech · Training providers',
        visual: 'education',
      },
      {
        icon: 'store',
        title: 'Marketplace Apps',
        body:
          'If your product connects buyers, sellers or service providers, we can build the user journeys, listings, requests, transactions and admin controls that keep the marketplace working.',
        audience: 'Startups · Marketplaces · Digital platforms',
        visual: 'marketplace',
      },
    ],
    closing: {
      title: 'Not Sure What Your App Needs?',
      body:
        'Tell us what you want your app to make easier. We’ll help you separate essential features from later ideas, map the main user journeys and work out what belongs in your first release.',
      link: { label: 'Explore web application development', href: '/web-application-development' },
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
    title: 'What We’ll Help You Plan, Design and Build',
    intro:
      'Your app needs more than a set of well-designed screens. We’ll look at the complete product experience and agree which of these parts your project actually needs:',
    items: [
      {
        icon: 'compass',
        title: 'Product discovery',
        body:
          'We work with you to understand the users, business goals and essential journeys, then define what should be included in the first release and what can wait.',
        visual: 'roles',
      },
      {
        icon: 'layout',
        title: 'UI/UX design',
        body:
          'We design clear, usable screens around the tasks your customers or staff need to complete.',
        visual: 'wireframe',
      },
      {
        icon: 'smartphone',
        title: 'Android and iOS development',
        body:
          'We build for Android and iOS using native or cross-platform technologies, depending on your product requirements, device features and maintenance plans.',
        visual: 'platforms',
      },
      {
        icon: 'server',
        title: 'Backend, APIs and admin panel',
        body:
          'We develop the backend, APIs, database structure, user accounts and admin tools needed to support your app beyond the mobile interface.',
        visual: 'server',
      },
      {
        icon: 'plug',
        title: 'Integrations',
        body:
          'We connect the services your app depends on, such as payment gateways, OTP authentication, maps, push notifications, CRM, ERP and inventory systems, subject to the relevant provider APIs and access.',
        visual: 'chips',
        chips: [
          'Payment gateways',
          'OTP login',
          'Maps',
          'Push notifications',
          'CRM',
          'ERP',
          'Inventory',
        ],
      },
      {
        icon: 'rocket',
        title: 'Testing and store release',
        body:
          'We check the agreed functionality on relevant devices and prepare production builds for release.',
        visual: 'release',
      },
    ],
    footnote: {
      before: 'Large-scale content production, paid marketing for the app and separate website projects are ',
      link: {
        label: 'scoped separately',
        href: '/services/app-development',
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
      label: 'Technology planning',
    },
    title: 'How We Choose the Right Technology for Your Mobile App',
    intro:
      'Once we understand what your app needs to do, we can assess the technical approach. We look at the experience you want to deliver, the features and device capabilities involved, how the app will connect to your backend, and what it will take to maintain it over time. These requirements help us decide whether Flutter, React Native or native development is the better fit.',
    options: [
      {
        situation:
          'Your Android and iOS apps need a closely matched experience, with a custom interface and a shared codebase.',
        route: 'Flutter',
        tradeoff:
          'Flutter gives us control over the interface and helps keep the experience consistent across platforms. Features that rely on specific device or operating-system APIs may still need native integration.',
        link: {
          label: 'Flutter app development',
          href: '/services/custom-app-development/mobile-app-development/flutter',
        },
      },
      {
        situation:
          'Your app centres on familiar mobile journeys such as user accounts, product lists, bookings, forms, messaging and API-connected services.',
        route: 'React Native',
        tradeoff:
          'React Native uses native interface components while allowing much of the app logic to be shared. More specialised device features can require native modules and platform-specific testing.',
        link: {
          label: 'React Native app development',
          href: '/services/custom-app-development/mobile-app-development/react-native',
        },
      },
      {
        situation:
          'Your product relies on advanced device capabilities, specialised hardware, intensive background tasks or platform-specific features.',
        route: 'Native (Kotlin and Swift)',
        tradeoff:
          'Native development gives direct access to Android and iOS capabilities and allows each platform to be tailored closely. The trade-off is building and maintaining separate codebases.',
      },
    ],
    closing:
      'There is no single technology that is right for every app. We compare the actual requirements, integration needs, expected usage and long-term maintenance before recommending an approach. You will understand why it fits your product and what its trade-offs mean before development begins.',
  },

  timing: {
    eyebrow: {
      icon: 'clock',
      label: 'When an app makes sense',
    },
    title: 'When Should You Invest in a Mobile App?',
    items: [
      {
        icon: 'flask-conical',
        lead: 'You are testing a new product.',
        body:
          'You have a clear problem to test and a defined group of early users. Start with the smallest release that lets you learn from real usage.',
      },
      {
        icon: 'monitor-smartphone',
        lead: 'Customers already use your web product on their phones.',
        body:
          'Your mobile website or portal is no longer enough for frequent tasks, device features or notifications. A companion app may be worth evaluating.',
      },
      {
        icon: 'calendar-check',
        lead: 'Customers book, reorder or check in often.',
        body:
          'People return to complete the same actions often, and a faster repeat journey would make a measurable difference to their experience.',
      },
      {
        icon: 'users',
        lead: 'Your team works away from a desk.',
        body:
          'Your team depends on calls, paper forms or spreadsheets while working across locations. A mobile workflow may improve visibility, provided it fits the way staff actually work.',
      },
      {
        icon: 'network',
        lead: 'You connect buyers and providers.',
        body:
          'Your service depends on several user groups coordinating requests, updates or transactions. A shared platform may be justified when those interactions become difficult to manage manually.',
      },
      {
        icon: 'refresh-cw',
        lead: 'Your current app needs attention.',
        body:
          'Your existing app is affecting customer experience or slowing down new releases. Review the code and architecture before deciding whether to fix, modernise or rebuild.',
      },
    ],
  },

  process: {
    eyebrow: {
      icon: 'workflow',
      label: 'How we work',
    },
    title: 'How We’ll Take Your App from First Discussion to Store Launch',
    stages: [
      {
        name: 'Discover',
        happens: 'We clarify the business goal, user groups and the problem the first release must solve.',
        decide:
          'You get an agreed first-release scope, key user roles and a prioritised list of features for later.',
      },
      {
        name: 'Plan',
        happens:
          'We turn the agreed scope into a delivery plan, identify dependencies and assess the technical approach, including platform and technology options.',
        decide: 'You approve the scope, milestones and proposed technical direction before design and development move ahead.',
      },
      {
        name: 'Design',
        happens:
          'We create the key screens and interaction flows, then take you through the design for feedback.',
        decide: 'You review and approve the key screens and flows before we move into development.',
      },
      {
        name: 'Build and integrate',
        happens:
          'We develop the approved scope in planned increments and demonstrate progress at the agreed review points.',
        decide:
          'You can review working progress and discuss changes through the agreed review process.',
      },
      {
        name: 'Test and prepare',
        happens:
          'We run the agreed test scenarios, address release-blocking issues and prepare the final build for submission.',
        decide: 'You review the release candidate and confirm that the agreed launch requirements are ready.',
      },
      {
        name: 'Launch and improve',
        happens:
          'We coordinate the release hand-off and, if included in your agreement, continue with maintenance and the next set of improvements.',
        decide: 'You can use user feedback and product priorities to decide what we improve next.',
      },
    ],
    footnote:
      'Apple and Google both have account and review requirements that can add time, so plan for them from the start rather than the final week.',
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
    title: 'Sort Out App Ownership and Store Accounts Before Release',
    items: [
      {
        icon: 'apple',
        tag: 'App Store',
        title: 'Apple developer account',
        body:
          'The Apple Developer account should belong to the person or organisation that will own the published app. Decide this early and make sure the right people can manage the account.',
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
          'Set up the Google Play developer account under the intended app owner. Account verification and any applicable testing requirements should be checked before you set a public release date.',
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
        title: 'Personal data and permissions',
        body:
          'Decide what user data the app needs, why it collects it and which roles can access it. We can implement the agreed technical controls; your team should confirm the required privacy notices, retention rules and legal obligations.',
        facts: [
          { k: 'Review', v: 'Data collected' },
          { k: 'Plan', v: 'Access controls' },
          { k: 'Check', v: 'Privacy obligations' },
        ],
      },
    ],
    recheck:
      'Store policies and data-protection requirements can change. Recheck the official requirements before you lock a launch date.',
    tagline: 'Prepare · Test · Release',
    featuredIndex: 1,
  },

   why: {
    eyebrow: {
      icon: 'sparkles',
      label: 'Why Bixeltek',
    },
    title: 'Why Work With Us to Build Your Mobile Application?',
    intro:
      'You may already have a product idea, an existing team or a process that needs to move onto mobile. We bring product planning, design and development together, so you have a clear route from the problem you want to solve to an application your customers or team can use.',
    pillars: [
      {
        lead: 'Product before framework.',
        body:
          'You’ll understand the reasoning behind important project decisions. We explain the available approaches, the trade-offs and what each decision means for delivery and future maintenance.',
      },
      {
        lead: 'The systems around the app.',
        body:
          'Your app may depend on more than its mobile screens. We can build or connect the backend, APIs, admin panel and third-party services needed to support the complete product.',
      },
      {
        lead: 'A clear first release.',
        body:
          'You get a defined first-release scope, with essential features separated from ideas that can wait. This gives you a practical starting point without committing to the entire product roadmap at once.',
      },
      {
        lead: 'Working with Bangalore teams.',
        body:
          'We are based in Hyderabad and collaborate remotely with Bangalore founders, product teams and established businesses through shared planning, design reviews and clear development milestones.',
      },
    ],
    localities: {
      heading: 'Working remotely with businesses across',
      city: 'Bangalore',
      areas: ['Koramangala', 'Indiranagar', 'HSR Layout', 'Whitefield', 'Electronic City'],
      link: { label: 'our Bangalore services', href: '/india/bangalore' },
      mapImage: bangaloreMapImg.src,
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
      label: 'Project example',
    },
    title: 'A Recent App Project: Guerr',
    hold: false,
    caseStudy: {
      placeholder: false,
      client: 'Guerr (guerrclo.com)',
      context:
        'For Guerr, we needed to bring the direct-to-consumer shopping experience, commerce backend and business operations together, not just create a set of mobile screens.',
      built:
        'We built Android and iOS shopping apps connected to a custom Medusa commerce backend. The solution includes a mobile storefront, new arrivals, wishlist and bag, OTP-secured checkout with Razorpay payments, abandoned-cart recovery and affiliate workflows managed through a custom admin panel.',
      platforms: ['Android', 'iOS', 'Medusa Backend'],
      outcome: [
        { value: 'OTP', label: 'Secured checkout flow' },
        { value: 'Razorpay', label: 'Integrated payments' },
        { value: 'Custom', label: 'Admin & affiliate panel' },
      ],
      quote:
        'The project connected the mobile shopping experience with the commerce backend, payment flow and operational tools.',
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
    title: 'Need More Than the Mobile App? Let’s Connect the Rest of Your Product',
    intro:
      'If your app also needs a customer website, an admin portal or connected business workflows, these services cover the parts that may sit alongside the mobile product.',
    cards: [
      {
        title: 'Web Design & Development',
        description:
          'Give prospective customers a clear place to understand your product, compare its value and find your app.',
        linkText: 'Explore Web Design & Development',
        destination: '/bangalore/website-design-company',
      },
      {
        title: 'Google Ads Management',
        description:
          'Reach relevant search audiences when you are ready to invest in paid user acquisition.',
        linkText: 'Explore Google Ads Management',
        destination: '/bangalore/google-ads-management',
      },
      {
        title: 'Meta Ads Management',
        description:
          'Run paid social campaigns on Facebook and Instagram to introduce your app and drive user acquisition.',
        linkText: 'Explore Meta Ads Management',
        destination: '/india/bangalore/meta-ads',
      },
      {
        title: 'SEO Services',
        description:
          'Help people discover your product when they search for the problem it addresses.',
        linkText: 'Explore SEO Services',
        destination: '/bangalore/seo-services',
      },
      {
        title: 'Ecommerce Development',
        description:
          'Connect your mobile shopping experience with the storefront, catalogue, inventory and checkout.',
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
        q: 'How much does it cost to develop a mobile app in Bangalore?',
        a:
          'We estimate a project after reviewing its scope. The main cost drivers are the number of platforms, user roles and workflows, backend requirements, integrations, design complexity and testing needs. Share your feature list and we can identify what needs to be included in the estimate.',
      },
      {
        q: 'How long does app development take?',
        a:
          'The schedule depends on the agreed scope, integrations, feedback and access to any third-party systems. We’ll map the work into milestones after discovery. Your developer accounts, testing and app-store review also need to be factored into the release plan.',
      },
      {
        q: 'Should we launch on Android and iOS together?',
        a:
          'You do not always need to release both at once. We can look at where your users are, what the first release must prove and the cost of supporting each platform before agreeing on a launch sequence.',
      },
      {
        q: 'Can you start with an MVP?',
        a:
          'Yes. We’ll identify the main problem to test, the user journey needed to test it and the minimum features required for a useful first release. Later features can be prioritised using feedback and actual usage.',
      },
      {
        q: 'Can you take over an app built by another agency?',
        a:
          'Yes, we can first review the existing codebase, architecture, store accounts and known issues. Once we understand its condition, we can discuss whether to fix, modernise or rebuild it. Access to the source code and relevant accounts will affect what we can assess.',
      },
      {
        q: 'Can you work alongside our in-house developers?',
        a:
          'Yes. We can discuss a defined role alongside your in-house developers, such as UI/UX, backend development, integrations or a particular mobile platform. Before work starts, we’ll agree responsibilities, repository access, technical interfaces and review points.',
      },
      {
        q: 'Do you support the app after launch?',
        a:
          'We can continue supporting your app with bug fixes, performance improvements, operating-system updates and new features. We’ll agree the support scope and terms with you based on the product’s needs.',
      },
      {
        q: 'How do you handle user data and privacy?',
        a:
          'We can plan technical controls such as authentication, permissions and role-based access around the data your app handles. You remain responsible for confirming the applicable privacy notices and legal obligations; we can coordinate the technical requirements with you.',
      },
    ],
    helpTitle: 'Still planning your app?',
    helpBody:
      'Send us your product idea, current app or feature list. We’ll review the starting point with you and identify the next practical step.',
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
    title: 'Let’s Work Out What Your Mobile App Needs to Do',
    body:
      'Share your product idea, an existing app or the problem you want to solve. We’ll talk through the users, the essential functionality and the next steps for turning it into a buildable project.',
    primary: {
      label: 'Discuss Your App Idea',
      kind: 'book',
      source: 'final-cta',
    },
    footerLine:
      'Bixeltek · Working with businesses in Bangalore and across India · Android and iOS app development',
  },
}

export default data
