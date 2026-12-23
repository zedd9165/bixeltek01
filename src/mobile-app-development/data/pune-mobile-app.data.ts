import type { PageData } from './types'
import guerrAppHeroImg from '@/assets/mobile-app/guerr-app-hero.jpg'
import guerrCaseStudyImg from '@/assets/guerr-case-study.jpeg'
import puneMapImg from '@/assets/mobile-app/pune-map-ui.jpg'

/**
 * Pune x Mobile App Development.
 * Same PageData structure as the Delhi, Hyderabad, Dammam, Jeddah, Vancouver, Toronto,
 * Mississauga, Chennai and Mumbai pages. Written for Pune, not adapted from Delhi.
 *
 * LOCAL ANGLE USED ON THIS PAGE (from research, December 2026):
 * - Pune runs on three engines at once, and the page speaks to each: (1) the Pimpri-Chinchwad,
 *   Chakan and Talawade manufacturing and auto-component belt; (2) the IT, SaaS and product
 *   campuses at Hinjawadi, Kharadi, Magarpatta and Baner; (3) a large education, trade and
 *   neighbourhood-services economy (students, the Peth markets, clinics, housing societies).
 *   So the lead card is a shop-floor, supplier and logistics app, NOT a hybrid-team app
 *   (that was Delhi's lead). Hybrid-team work is card two.
 * - Monsoon, not smog, is Pune's disruption. Hinjawadi and other IT areas have repeatedly
 *   waterlogged in heavy rain; the Forum for IT Employees (FITE) has publicly asked the
 *   state for work-from-home during rains (Deccan Herald, Free Press Journal, Business
 *   Today). The page uses this only in general terms ("one bad monsoon morning") and prints
 *   no dates, counts or orders. No advisory is claimed to be in force.
 * - Industrial-belt friction: a 12 Aug 2026 Bridge Chronicle report says around 20 small
 *   Chakan MIDC units were considering relocating, citing poor internal roads, congestion
 *   and utilities. The page does NOT print this; it only says trips and shifts are
 *   unpredictable, which is why dispatch and gate records need to be in one place.
 * - Pune Metro Line 3 (Hinjawadi-Shivajinagar) began passenger service on 4 Nov 2026; 19 of
 *   23 stations were open as of a 1 Dec 2026 Free Press Journal report. Not printed on the
 *   page (it changes monthly and is not an app requirement). VERIFY if you want to add it.
 * - Language: Marathi, Hindi and English. Marathi and Hindi both use Devanagari, so one script
 *   covers two languages, but wording, numerals and conjunct rendering need testing on
 *   real phones. No right-to-left work is claimed.
 * - Pune is widely known as an education city and a product-company hub (Inc42 lists Pune
 *   SaaS companies in enterprise automation, HR tech, fintech, cybersecurity and analytics).
 *   Maharashtra tech funding figures were found (Tracxn via Entrepreneur India) but are
 *   state-level, so NO funding figure is printed.
 * - Privacy: India's DPDP Act, 2023. DPDP Rules notified 14 November 2025 (PIB). Consent
 *   managers after about 12 months, most operational duties after about 18 months. The page
 *   says "18 months" and prints no exact date. Students under 18 are children under the Act,
 *   which carries extra duties (verifiable parental consent); the copy only tells readers to
 *   take advice. Banks, lenders, insurers and brokers may have sector rules (RBI, IRDAI, SEBI).
 * - Time: Pune and Hyderabad are both IST, so there is NO time-zone paragraph.
 * - Pune has a very large local app-studio market (listing sites show many hundreds). No count
 *   is printed. The copy answers it honestly: we are remote, no Pune office, and we say when a
 *   local studio may suit the buyer better.
 * Not used, on purpose: road-condition figures, any relocation numbers, student-population
 * figures, funding totals, Metro ridership. They do not change what an app must do.
 *
 * KEYWORD NOTE: no search-volume tool was available. "mobile app development company in Pune"
 * is the dominant phrase on first-page results (alongside "app development company in Pune",
 * "mobile application development Pune", "Android / iOS / Flutter app development Pune").
 * Run the primary and secondary keywords through Search Console, Ahrefs or Semrush before
 * publishing, and compare "Pune" with "Pimpri Chinchwad" volumes (the latter may deserve its own page).
 * Primary keyword placements: meta.title, meta.description, hero.title, why.intro, FAQ
 * (choosing a company) and finalCta.body. Secondary keywords are spread through the body.
 *
 * CONFIRM BEFORE PUBLISHING:
 * 1. Bixeltek delivers Marathi and Hindi (Devanagari) interfaces, tested on Android and iOS
 *    (hero.supportingLine, appTypes, timing, route, why.pillars, FAQ). Confirm each language.
 * 2. Bixeltek can deliver offline sync, QR / barcode scanning, GPS, camera capture, ERP and
 *    Tally integrations, UPI and Razorpay, geofenced attendance, OTP / biometric sign-in and
 *    Bluetooth device links (services chips, route).
 * 3. Bixeltek has built, or is comfortable building, shop-floor / quality / dispatch apps. If not,
 *    soften appTypes.items[0] to "operations and supplier apps". No client in manufacturing,
 *    education or SaaS is claimed on this page.
 * 4. The area names in why.localities (Hinjawadi and Wakad, Baner and Balewadi, Kharadi and
 *    Viman Nagar, Hadapsar and Magarpatta, Pimpri-Chinchwad and Chakan) are the ones you want
 *    to feature. They are real parts of Pune; none is a claim of a local office or client.
 * 5. No Pune office, local team, site visits, Pune phone number or local client is claimed.
 * 6. Guerr is not presented as a Pune client. Confirm the client approved the quote.
 * 7. Add the map image asset: @/assets/mobile-app/pune-map-ui.jpg
 * 8. URL pattern: this file uses /india/pune/ (same assumption as the Delhi, Chennai and
 *    Mumbai files). Confirm the pattern, and confirm that the pages linked from breadcrumb,
 *    why.localities.link and connected.cards (/pune/web-design, /pune/google-ads,
 *    /pune/seo-services) exist before publishing.
 * 9. The "Trusted by businesses across India, North America and Saudi Arabia" claim
 *    (trust.heading) is backed by real clients in all three regions.
 * 10. Code, design file and store account ownership terms in the FAQ match Bixeltek's
 *     standard contract.
 * 11. The Apple and Google Play wording in the launch section is still current, including the
 *     D-U-N-S number requirement for organisation enrolment on Apple's page.
 * 12. The privacy wording in the launch section and FAQ has had a light legal read. Check the
 *     DPDP phasing dates against MeitY's notification, and the wording on children's data.
 * 13. timing.items[0] describes monsoon disruption in general terms only. Do not add dates or
 *     claim any official work-from-home order unless you have checked the current one.
 * 14. The only case study is Guerr, a commerce app. A manufacturing, education or SaaS
 *     project would be a much stronger proof point for this page.
 * 15. Bixeltek holds fixed walkthrough calls with Pune teams and shares recorded
 *     walkthroughs between them (process.footnote, why.pillars, FAQ).
 * 16. services.footnote links to /services/custom-app-development/mobile-application, while the
 *     technology links use /services/custom-app-development/mobile-app-development/. Confirm both resolve.
 */

const data: PageData = {
  meta: {
    slug: '/india/pune/mobile-app-development',
    title: 'Mobile App Development Company in Pune | Bixeltek',
    description: 'Mobile app development company in Pune for manufacturers, SaaS teams, schools and traders: Android and iOS apps with offline use, Marathi and Hindi screens, ERP and UPI links, built remotely.',
    primaryKeyword: 'mobile app development company in Pune',
    canonical: 'https://bixeltek.com/india/pune/mobile-app-development',
    secondaryKeywords: [
      'mobile app development Pune',
      'mobile application development company in Pune',
      'app development company in Pune',
      'app developers in Pune',
      'Android app development Pune',
      'iOS app development Pune',
      'Flutter app development Pune',
      'ecommerce app development Pune',
      'mobile app development Pimpri Chinchwad',
    ],
    supportingTerms: [
      'shop-floor app',
      'quality inspection app',
      'gate pass and dispatch app',
      'supplier portal app',
      'SaaS companion app',
      'MVP app development',
      'student and fee app',
      'trade ordering app',
      'Marathi localisation',
      'offline-first app',
      'UPI',
      'Razorpay',
      'ERP',
      'Tally',
      'DPDP Act',
      'App Store release',
      'Google Play release',
      'post-launch support',
    ],
  },

  service: {
    name: 'Mobile App Development',
    city: 'Pune',
    region: 'Maharashtra',
    country: 'IN',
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
      label: 'Pune',
      href: '/india/pune',
    },
    {
      label: 'Mobile App Development',
      href: '/india/pune/mobile-app-development',
    },
  ],

  hero: {
    eyebrow: {
      icon: 'smartphone',
      label: 'Mobile App Development · Pune',
    },
    title: {
      rest: 'Mobile app development company in',
      highlight: 'Pune',
    },
    intro:
      'We design and build Android and iOS apps for Pune businesses whose work lives in three very different places: the shop floor in Pimpri-Chinchwad, Chakan and Talawade, the IT campuses of Hinjawadi and Kharadi, and the markets, campuses and clinics in between. Tell us which gate pass, quality sheet, fee reminder or order still sits in a notebook or a WhatsApp group, and we will help you shape an app your people can use in Marathi, Hindi or English.',
    supportingLine:
      'Shop-floor and supplier apps · Product and SaaS apps · Marathi, Hindi and English · Offline use · ERP and UPI links',
    trustLine:
      'Delivered remotely from Hyderabad for teams in Pune',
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
    title: 'Apps for Pune’s Factories, Product Teams, Campuses and Markets',
    intro: 'Pune does not have one economy, it has several stacked on top of each other. Auto-component and engineering units line the Pimpri-Chinchwad, Chakan and Talawade belt, product and SaaS companies fill the campuses at Hinjawadi, Kharadi and Magarpatta, and students, traders, clinics and housing societies keep every neighbourhood busy. Add monsoon mornings that can scramble a commute, and operators, drivers and staff who read Marathi, Hindi or English, and an app built here has to cope with all of it. These are the kinds we build.',
    items: [
      {
        icon: 'clipboard-check',
        title: 'Shop-Floor, Supplier & Logistics Apps',
        body: 'Gate passes, supplier challans, in-process quality checks, shift handovers, dispatch and trip tracking, so a plant and its vendors work from one record instead of paper slips and phone calls.',
        audience: 'Auto-component makers · Engineering units · Transporters',
        visual: 'operations',
      },
      {
        icon: 'workflow',
        title: 'Hybrid Team & Field Service Apps',
        body: 'Task assignment, approvals, geofenced check-ins and visit reports for service teams, facility crews and IT support staff who split days between a campus, a client site and home.',
        audience: 'IT services · Facility teams · Installation and repair crews',
        visual: 'operations',
      },
      {
        icon: 'rocket',
        title: 'Product, SaaS & Startup Apps',
        body: 'First-release apps for founders and mobile companions for web products, with OTP sign-in, push notifications, role-based dashboards and an admin panel built to grow with the product.',
        audience: 'Startups · SaaS companies · Internal tools teams',
        visual: 'marketplace',
      },
      {
        icon: 'graduation-cap',
        title: 'Education, Hostel & Coaching Apps',
        body: 'Timetables, attendance, results, fee reminders and parent notices for colleges and coaching classes, plus room, mess and complaint tracking for hostels and PG operators.',
        audience: 'Colleges · Coaching classes · Hostel and PG owners',
        visual: 'education',
      },
      {
        icon: 'shopping-bag',
        title: 'Trade, Peth Market & D2C Ordering Apps',
        body: 'Product catalogues, repeat orders, party-wise rates, credit reminders and delivery tracking for traders, dealers and brands that sell through markets, shops and online.',
        audience: 'Wholesalers · Dealers · Retail brands',
        visual: 'ecommerce',
      },
      {
        icon: 'store',
        title: 'Clinic, Society & Neighbourhood Service Apps',
        body: 'Appointment booking and report sharing for clinics and labs, visitor approval and dues for housing societies, and bookings for home-service and neighbourhood businesses.',
        audience: 'Clinics and labs · Housing societies · Home services',
        visual: 'marketplace',
      },
    ],
    closing: {
      title: 'Still Running Gate Entries and Fee Reminders Through Notebooks and Chat Groups?',
      body: 'Send us a photo of the register, challan, quality sheet or order notebook your team fills in today. That gives us a concrete starting point for the first screens.',
      link: { label: 'Explore AI & workflow automation', href: '/services/automation/ai-automation' },
    },
    cta: {
      label: 'Show Us Your Workflow',
      kind: 'book',
      source: 'app-types',
    },
    transition: 'Once the job is clear, the next step is deciding what the app, the supervisor’s view and your existing systems must handle.',
  },

  services: {
    eyebrow: {
      icon: 'layers',
      label: 'What a project includes',
    },
    title: 'App Development Scope for Plants, Campuses, Counters and Product Teams',
    intro: 'A Pune plant, campus or product app depends on more than screens. A project can draw on the following:',
    items: [
      {
        icon: 'compass',
        title: 'Shift and workflow mapping',
        body: 'We record who checks, signs off or pays at each step, including shift handovers and what happens on a day when half the team is late or elsewhere, so the app removes the chasing instead of relocating it.',
        visual: 'roles',
      },
      {
        icon: 'layout',
        title: 'Marathi-first UI/UX',
        body: 'We design for operators, drivers and students as much as for managers, with large touch targets, plain wording and clear status in Marathi, Hindi or English, tested on the phones people really carry.',
        visual: 'wireframe',
      },
      {
        icon: 'smartphone',
        title: 'Android and iPhone builds',
        body: 'We pick platforms from the phones your staff, suppliers and customers actually own, and confirm early where each one matters, since a shop floor and a SaaS customer base rarely use the same handsets.',
        visual: 'platforms',
      },
      {
        icon: 'server',
        title: 'Backend and admin panel',
        body: 'We build the web panel where supervisors and administrators manage users, roles, approvals, records and reports, with a trail of who changed what on sensitive actions.',
        visual: 'server',
      },
      {
        icon: 'plug',
        title: 'Devices, machines and integrations',
        body: 'We connect the camera, GPS, barcode scanning and, where the hardware allows, Bluetooth gauges or printers, and link the app to ERP, accounting, CRM or payment systems where access allows.',
        chips: [
          'Gate and dispatch logs',
          'QR / barcode',
          'Offline sync',
          'Geofenced check-in',
          'OTP / biometric sign-in',
          'UPI',
          'Razorpay',
          'ERP / Tally',
        ],
        visual: 'chips',
      },
      {
        icon: 'rocket',
        title: 'Pilot and release',
        body: 'We trial with one line, class, branch or customer group, fix what real conditions expose, and prepare store assets and submissions, or private distribution for staff-only apps.',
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
      label: 'Request a Pune App Estimate',
      kind: 'book',
      source: 'services',
    },
  },

  route: {
    eyebrow: {
      icon: 'code',
      label: 'Choosing the technology',
    },
    title: 'Choose the Technology Around Who Holds the Phone',
    intro: 'A plant supervisor, a college student and a SaaS customer need very different things from a phone. Before naming a framework, we ask who the users are, how sensitive their data is, which handsets they own and whether the app must work where the signal is poor. Security, performance, integrations and long-term upkeep then narrow the choice.',
    options: [
      {
        situation: 'You want one clean Marathi, Hindi and English interface on both phone platforms, kept up by a small team',
        route: 'Flutter',
        tradeoff: 'Devanagari text, conjunct characters and device plugins need testing on your users’ real phones, and Dart is less widely known than JavaScript.',
        link: {
          label: 'Flutter app development',
          href: '/services/custom-app-development/mobile-app-development/flutter',
        },
      },
      {
        situation: 'Your product team already works in JavaScript or React, and the app is mostly forms, lists, payments and standard device features',
        route: 'React Native',
        tradeoff: 'Scanner SDKs, Bluetooth hardware links and long background tracking may need native code.',
        link: {
          label: 'React Native app development',
          href: '/services/custom-app-development/mobile-app-development/react-native',
        },
      },
      {
        situation: 'You rely on rugged scanners, Bluetooth instruments or accurate background location for drivers and field crews',
        route: 'Native (Kotlin and Swift)',
        tradeoff: 'Supporting both platforms means maintaining two codebases.',
      },
    ],
    closing: 'If a customer, OEM or auditor sets security or data rules for the apps your suppliers use, share them early so we can plan around them.',
  },

  timing: {
    eyebrow: {
      icon: 'clock',
      label: 'When to build',
    },
    title: 'When Does a Pune Business Need Its Own App?',
    items: [
      {
        icon: 'message',
        lead: 'One bad monsoon morning scatters your team between Hinjawadi, Baner and home, and nobody knows who is where.',
        body: 'A shared record of tasks, check-ins and approvals keeps work moving without a round of calls to find out what is done.',
      },
      {
        icon: 'file-check',
        lead: 'Gate entries, challans and quality sheets are still filled on paper and typed in later.',
        body: 'Capturing them once on a phone, with a photo and a timestamp, removes the retyping and the lost slip.',
      },
      {
        icon: 'truck',
        lead: 'Trucks and delivery staff run late and your customers keep phoning to ask where they are.',
        body: 'Drivers update a trip once, and your dispatcher, the plant and the customer all see the same status.',
      },
      {
        icon: 'wifi-off',
        lead: 'Signal is weak inside plants, warehouses and basements.',
        body: 'An offline-capable app stores entries on the phone and syncs when a connection returns, so a dead zone does not cost you a shift’s records.',
      },
      {
        icon: 'repeat',
        lead: 'Operators, drivers and parents read Marathi more easily than English, and the same figures are keyed into Tally and a spreadsheet twice.',
        body: 'Screens in the language people read fastest cut mistakes, and linking the app to your accounting or ERP system can remove the double entry.',
      },
    ],
  },

  process: {
    eyebrow: {
      icon: 'workflow',
      label: 'How we work',
    },
    title: 'From the Daily Routine to Rollout',
    stages: [
      {
        name: 'Discover',
        happens: 'We go through the current routine with your supervisors, managers and users on video calls, including shift changes and the days when something goes wrong.',
        decide: 'Which task the first release replaces.',
      },
      {
        name: 'Plan',
        happens: 'We define roles, sign-in and approval rules, offline behaviour, languages, handsets and the systems the app must talk to.',
        decide: 'Scope, platforms and the access you need to provide.',
      },
      {
        name: 'Design',
        happens: 'We prototype the key screens for quick use on a busy floor, a campus or a road, in the languages your users read.',
        decide: 'Approve flows once real users have tried them.',
      },
      {
        name: 'Build and integrate',
        happens: 'We develop the app, the admin panel and the links to your other systems.',
        decide: 'Try working builds and agree what comes first.',
      },
      {
        name: 'Pilot',
        happens: 'We release test builds to one line, class, branch or dealer group.',
        decide: 'What to fix before wider rollout.',
      },
      {
        name: 'Launch and improve',
        happens: 'We support the rollout and go through feedback with you.',
        decide: 'Which teams or features come next.',
      },
    ],
    footnote: 'Your team does the on-site testing, with our remote support. Pune and Hyderabad share the same time zone, so we hold scheduled walkthrough calls within your working day, and we send recorded walkthroughs and written updates in between.',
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
    title: 'Sort Out Accounts, Distribution and Data Before You Roll Out',
    items: [
      {
        icon: 'apple',
        tag: 'App Store',
        title: 'Apple developer account',
        body:
          'Decide whether the iPhone app is for the public or only for your staff, suppliers and partners, because that changes how it is distributed. A company enrolling needs a D-U-N-S number tied to its legal entity, which can take several business days to arrive, so apply well ahead of your rollout date, and enrol under the owning company.',
        facts: [
          { k: 'Plan early', v: 'D-U-N-S number' },
          { k: 'Confirm', v: 'Enrolment requirements' },
          { k: 'Access', v: 'Account ownership' },
        ],
        source: {
          label: 'Apple: enrollment help',
          href: 'https://developer.apple.com/support/enrollment/',
        },
      },
      {
        icon: 'play',
        tag: 'Google Play',
        title: 'Google Play developer account',
        body:
          'Choose public or private distribution for Android users, and check the testing requirements for your account type before you fix a launch date. Most shop-floor and staff apps will suit private distribution.',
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
        title: 'India’s data protection law',
        body:
          'Worker attendance, driver location, student records, health details and payment information can all be personal data. India’s Digital Personal Data Protection Act, 2023 applies, and the Rules were notified on 14 November 2025, with duties such as notices, security safeguards and breach reporting phasing in over 18 months. Information about students under 18 carries additional duties, and banks, lenders, insurers and brokers may face rules from their own regulators. Review consent notices, retention and hosting with your legal and compliance advisers, including how staff and worker tracking is handled.',
        facts: [
          { k: 'Review', v: 'Data collected' },
          { k: 'Decide', v: 'Worker and student data limits' },
          { k: 'Prepare', v: 'Breach process' },
        ],
        source: {
          label: 'PIB: DPDP Rules, 2025 notified',
          href: 'https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf',
        },
      },
    ],
    recheck:
      'Plants, campuses, clinics and customer sites may restrict phones, cameras or location tracking. Check those rules with each site, and recheck the store requirements and DPDP dates, before you roll out.',
    tagline: 'Prepare · Test · Release',
    featuredIndex: 1,
  },

  why: {
    eyebrow: {
      icon: 'sparkles',
      label: 'Why Bixeltek',
    },
    title: 'Why Take Your Pune App Project to Bixeltek?',
    intro:
      'Pune is full of app studios, many of them a short drive from your office, so any mobile app development company in Pune can offer to sit down with you. What matters more is who starts by asking how a shift actually runs, what a driver does when the signal drops and which language an operator reads. We begin with the task your people do today, then settle sign-in, offline rules, languages, handsets and integrations while they are still cheap to change. Because we work remotely from Hyderabad, you review video walkthroughs, shared prototypes and test builds at every stage, and we tell you plainly if your project needs someone on site every week.',
    pillars: [
      {
        lead: 'We start with the routine, not the screens.',
        body: 'We study how the job is done now, including the registers, calls and spreadsheets around it, before suggesting a design or a framework, so the app suits the work.',
      },
      {
        lead: 'Built for the floor and the field.',
        body: 'Gate entries, quality checks and trip updates are designed for gloves, noise and patchy signal, not only for a manager at a desk.',
      },
      {
        lead: 'One scope for app, panel and systems.',
        body: 'The mobile app, the supervisor’s view and the links to your ERP, Tally, CRM or payment system are planned together, so nothing waits until the end.',
      },
      {
        lead: 'Same time zone, structured remote contact.',
        body: 'Based in Hyderabad, India, we work with Pune teams inside your working day, with shared designs, regular test builds and recorded walkthroughs between calls.',
      },
    ],
    localities: {
      heading: 'We work remotely with businesses across',
      city: 'Pune',
      areas: [
        'Hinjawadi and Wakad',
        'Baner and Balewadi',
        'Kharadi and Viman Nagar',
        'Hadapsar and Magarpatta',
        'Pimpri-Chinchwad and Chakan',
      ],
      link: {
        label: 'our Pune services',
        href: '/india/pune',
      },
      mapImage: puneMapImg.src,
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
    title: 'Pune Services to Pair With Your App',
    intro: 'Your app may need a website to explain it, a way to bring in customers and a storefront behind it. These services cover each.',
    cards: [
      {
        title: 'Web Design & Development in Pune',
        description: 'Show what you offer and who the app is for.',
        linkText: 'Explore Web Design in Pune',
        destination: '/pune/web-design',
      },
      {
        title: 'Google Ads Management in Pune',
        description: 'Reach people who are already searching for what you offer.',
        linkText: 'Explore Google Ads in Pune',
        destination: '/pune/google-ads',
      },
      {
        title: 'Meta Ads Management',
        description: 'Tell students, dealers and customers about your service and app on Facebook and Instagram.',
        linkText: 'Explore Meta Ads Management',
        destination: '/services/meta-ads',
      },
      {
        title: 'SEO Services in Pune',
        description: 'Help buyers and partners find your business through search.',
        linkText: 'Explore SEO in Pune',
        destination: '/pune/seo-services',
      },
      {
        title: 'Ecommerce Development',
        description: 'Link your mobile app to a fast online storefront with UPI-ready checkout.',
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
    title: 'Pune App Development Questions',
    items: [
      {
        q: 'What drives the cost of a Pune shop-floor, campus or product app?',
        a: 'User roles, sign-in and security rules, offline behaviour, device links such as scanners, integrations and reporting all move the figure. We estimate against a defined first release, so the number is tied to a written scope.',
      },
      {
        q: 'Can the app work inside plants, warehouses and basements with weak signal?',
        a: 'It can be designed to save chosen tasks on the phone and sync later. We agree which functions work offline and how clashing updates are resolved, while actions that need live confirmation, such as a payment, are handled differently.',
      },
      {
        q: 'Do we need both Android and iOS?',
        a: 'Not always. Shop-floor and staff apps often start on Android, while customer and SaaS apps usually need both. We check which phones your users carry before recommending either, and starting on one platform can shorten the first release.',
      },
      {
        q: 'Can the app connect to Tally, our ERP, a CRM or a payment gateway?',
        a: 'Often, if the system offers an API or another supported connection. We check access and documentation before putting it in scope, and tell you early if a link is not practical.',
      },
      {
        q: 'Can you build the app in Marathi as well as Hindi and English?',
        a: 'Yes. Marathi, Hindi and English can be planned from the start. Marathi and Hindi share the Devanagari script, but wording, numerals and character rendering still need testing on the phones your users carry, and each language adds content, so we suggest agreeing early who approves the text.',
      },
      {
        q: 'How should we choose a mobile app development company in Pune?',
        a: 'Ask each company how it will learn your routine before it quotes, how it handles sign-in, data and sensitive records, which handsets and languages it will test on, who owns the code and store accounts, and what support looks like after launch. Ask to try a working build, not just a set of screens. We answer those points in writing as part of a scoped estimate.',
      },
      {
        q: 'Pune has plenty of local app studios. Why work with a team in Hyderabad?',
        a: 'We have no Pune office and we do not pretend otherwise. We work in your time zone, hold scheduled walkthrough calls, and send recorded updates, prototypes and test builds in between. If your project needs people at your site every week, a studio in Pune may suit you better, and we will say so.',
      },
      {
        q: 'Which data protection rules should our app follow?',
        a: 'The starting point is India’s Digital Personal Data Protection Act, 2023 and the Rules notified in November 2025, whose main operating duties phase in over roughly 18 months. Student data, including anyone under 18, and the tracking of workers or drivers need particular care, and banks, lenders, insurers and brokers may face rules from their own regulators. During planning we cover where data is hosted and who on our side can reach production data, and we suggest you take legal advice alongside the technical plan.',
      },
      {
        q: 'Who owns the code and store accounts, and what support follows launch?',
        a: 'We recommend registering the Apple and Google accounts under your company from day one. Ownership of source code and design files is agreed in writing before work starts. Once the app is live, support can include fixes, operating-system updates and new features, on terms agreed per project.',
      },
    ],
    helpTitle: 'Not sure what to digitise first?',
    helpBody: 'Tell us which register, sheet or chat group causes the most delay or rework, and we will start there.',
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
    title: 'Which Pune Routine Should Your App Replace First?',
    body: 'If you are comparing a mobile app development company in Pune, tell us who does the task, where they do it, which phones they use and which system needs the result. We will talk through a first release and what an estimate requires.',
    primary: {
      label: 'Plan Your Pune App',
      kind: 'book',
      source: 'final-cta',
    },
    footerLine: 'Bixeltek · Hyderabad, India · Android and iOS app development',
  },
}

export default data