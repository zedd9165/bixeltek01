import type { PageData } from './types'
import guerrAppHeroImg from '@/assets/mobile-app/guerr-app-hero.jpg'
import guerrCaseStudyImg from '@/assets/guerr-case-study.jpeg'
import chennaiMapImg from '@/assets/mobile-app/chennai-map-ui.jpg'

/**
 * Chennai x Mobile App Development.
 * Same PageData structure as the Hyderabad, Dammam, Jeddah, Vancouver, Toronto and
 * Mississauga pages, including trust, why.localities, supportingLine, trustLine and
 * finalCta.footerLine.
 *
 * LOCAL ANGLE USED ON THIS PAGE (from research, December 2026):
 * - Chennai is a manufacturing belt first. Auto, auto-component and electronics plants run
 *   out of the city through Sriperumbudur and Oragadam, and Tamil Nadu's own investment
 *   site says the state makes 35% of India's auto components. So the lead app types are
 *   shop-floor, supplier and quality apps, not retail apps. Sriperumbudur / Oragadam are
 *   part of the Chennai metropolitan area (Oragadam per Wikipedia).
 * - Chennai Port and Kamarajar Port (Ennore) are the city's cargo gateway. PIB Chennai
 *   (22 May 2026) reported a record combined 107 million tonnes for FY 2025-26, with
 *   Chennai Port alone at 57.90 MMT, 1.9 million TEU and 204,165 vehicles. The port also
 *   introduced "Port Setu" in September 2026 to track export containers moving by road
 *   from freight stations to the port gate (DT Next). This drives the logistics card.
 * - Chennai is widely called India's health capital (Wikipedia, Apollo, SCMP), so there is a
 *   clinic / patient-coordination card. Hospitals are not named on the page.
 * - Chennai is called the SaaS capital of India (Zoho and Freshworks are HQ'd here; Inc42
 *   2026 says the city has produced at least five SaaS unicorns). The sixth card is a
 *   companion-app / training card aimed at those product teams.
 * - Language: Tamil is the working language of the city, with English everywhere in
 *   business. Unlike the Saudi, Toronto and Mississauga pages there is NO right-to-left
 *   work here. The language angle is Tamil script rendering plus English. Telugu and Hindi
 *   are mentioned only as "other languages your crew reads".
 * - Privacy: India's Digital Personal Data Protection Act, 2023. The DPDP Rules were
 *   notified on 14 November 2025 (PIB, 17 Nov 2025). Consent-manager rules apply after
 *   12 months and most operational duties (notice, security safeguards, breach reporting,
 *   retention, children's data) after 18 months (Legal500; Mondaq). One secondary
 *   source puts the 18-month date at 13 May 2027. The page says "18 months after" and
 *   prints no exact date.
 * - Time: Chennai and Hyderabad are both IST, so there is NO time-zone paragraph. The
 *   process footnote and FAQ say so instead.
 * - Chennai is a crowded app-studio market (the first page of results is full of local
 *   studios). The copy answers that directly: it does not claim to be local, and
 *   it competes on process.
 * Not used, on purpose: Chennai Metro Phase 2 (first stretch, Poonamallee Bypass to
 * Vadapalani, opened 11 October 2026; the rest is still being built). It does not change
 * what an app must do. Monsoon / flood connectivity is also not claimed, because it was
 * not researched.
 * No cargo, export or SaaS figures are printed on the page, because they go stale. Add
 * them only with a dated source (the PIB release above is the best one).
 *
 * KEYWORD NOTE: no search-volume tool was available. "Most active" was judged from what the
 * first page of Google-style results is built around: "mobile app development company in
 * Chennai" is the dominant phrase, with "mobile application development Chennai", "Flutter
 * app development company in Chennai", "Android and iOS app development" and "app
 * developers in Chennai" as repeated variants. Run the primary and secondary keywords
 * through Search Console, Ahrefs or Semrush before publishing and swap in anything with
 * higher volume.
 * Primary keyword placements: meta.title, meta.description, hero.title, why.intro, FAQ
 * (choosing a company) and finalCta.body. Secondary keywords are spread through the body.
 *
 * CONFIRM BEFORE PUBLISHING:
 * 1. Bixeltek delivers Tamil-script interfaces and has tested Tamil text rendering on
 *    Android and iOS (hero.supportingLine, appTypes, timing, route, why.pillars, FAQ).
 *    Confirm, and confirm who reviews Tamil wording. Telugu and Hindi are mentioned too.
 * 2. Bixeltek can deliver offline sync, QR / barcode scanning, GPS, camera capture, ERP and
 *    Tally integrations, UPI and Razorpay (services chips). Confirm Tally in particular.
 * 3. Bixeltek can check compatibility with rugged handhelds and scanners that a client owns.
 * 4. The area names in why.localities (Guindy, OMR and Siruseri, Ambattur, Anna Nagar,
 *    Sriperumbudur and Oragadam) are the ones you want to feature. They are real areas of
 *    the Chennai region; none is a claim of a local office or client.
 * 5. No Chennai office, local team, site visits, Chennai phone number, or auto, port,
 *    hospital or SaaS client experience is claimed. Decide whether in-person workshops in
 *    Chennai are something you would offer; if so, add a line.
 * 6. Guerr is not presented as a Chennai client. Confirm the client approved the quote.
 * 7. Add the map image asset: @/assets/mobile-app/chennai-map-ui.jpg
 * 8. URL pattern: this file uses /india/chennai/. The Mississauga file uses
 *    /canada/mississauga/, and its connected cards use /mississauga/... . Confirm the
 *    pattern, and confirm that the pages linked from breadcrumb, why.localities.link and
 *    connected.cards (/chennai/web-design, /chennai/google-ads, /chennai/seo-services)
 *    exist before publishing.
 * 9. The "Trusted by businesses across India, North America and Saudi Arabia" claim
 *    (trust.heading) is backed by real clients in all three regions.
 * 10. Code, design file and store account ownership terms in the FAQ match Bixeltek's
 *     standard contract.
 * 11. The Apple and Google Play wording in the launch section is still current.
 * 12. The privacy wording in the launch section and FAQ has had a light legal read. In
 *     particular, check the DPDP phasing dates against MeitY's notification and how
 *     employee data is treated. The copy says which law applies, gives no compliance
 *     conclusion and recommends legal advice. Also confirm whether the SPDI Rules, 2011
 *     are still the operative rules until the phased date (Legal500 says they continue
 *     for 18 months); the page does not mention them.
 * 13. The only case study is Guerr, a commerce app. A plant, port, clinic or SaaS-companion
 *     project would be a much stronger proof point for this page.
 * 14. Bixeltek holds weekly (or fixed) walkthrough calls with Chennai teams and shares
 *     recorded walkthroughs between them (process.footnote, why.pillars, FAQ).
 * 15. services.footnote links to /services/custom-app-development/mobile-application,
 *     while the technology links use /services/custom-app-development/mobile-app-development/.
 *     Confirm both resolve.
 * 16. launch.items[0] says an organisation needs a D-U-N-S number to enrol (Apple's
 *     enrolment page) and that it can take several business days. Recheck on Apple's site.
 */

const data: PageData = {
  meta: {
    slug: '/india/chennai/mobile-app-development',
    title: 'Mobile App Development Company in Chennai | Bixeltek',
    description: 'Mobile app development company in Chennai for manufacturers, port and logistics firms and clinics: Android and iOS apps with offline use, Tamil and English screens, and ERP links, built remotely.',
    primaryKeyword: 'mobile app development company in Chennai',
    canonical: 'https://bixeltek.com/india/chennai/mobile-app-development',
    secondaryKeywords: [
      'mobile app development Chennai',
      'app development company in Chennai',
      'app developers in Chennai',
      'Android app development Chennai',
      'iOS app development Chennai',
      'Flutter app development Chennai',
      'manufacturing app development Chennai',
      'logistics app development Chennai',
      'healthcare app development Chennai',
    ],
    supportingTerms: [
      'offline-first app',
      'shop-floor app',
      'QR and barcode scanning',
      'GPS tracking',
      'proof of delivery',
      'gate pass',
      'quality inspection checklist',
      'Tamil localisation',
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
    city: 'Chennai',
    region: 'Tamil Nadu',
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
      label: 'Chennai',
      href: '/india/chennai',
    },
    {
      label: 'Mobile App Development',
      href: '/india/chennai/mobile-app-development',
    },
  ],

  hero: {
    eyebrow: {
      icon: 'smartphone',
      label: 'Mobile App Development · Chennai',
    },
    title: {
      rest: 'Mobile app development company in',
      highlight: 'Chennai',
    },
    intro:
      'We design and build Android and iOS apps for Chennai businesses whose work happens on production lines, in container yards, at hospital front desks and in dealer showrooms as much as in offices. Tell us which gate pass, inspection sheet or patient form is still on paper or in a WhatsApp group, and we will help you shape an app your people can use during the shift.',
    supportingLine:
      'Plant and supplier apps · Port and fleet tracking · Offline use · Tamil and English · ERP, Tally and UPI links',
    trustLine:
      'Delivered remotely from Hyderabad for teams in Chennai',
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
    title: 'Apps for Chennai’s Plants, Ports, Clinics and Product Teams',
    intro: 'Chennai’s economy runs on a belt of auto, component and electronics plants stretching out to Sriperumbudur and Oragadam, a pair of busy ports at Chennai and Kamarajar that handled a record combined 107 million tonnes in 2025–26, and a hospital sector the country calls its health capital. It is also where many of India’s SaaS companies are based. Apps built here are used on shop floors, in truck queues and at care desks, usually in Tamil and English. These are the kinds we build.',
    items: [
      {
        icon: 'clipboard-check',
        title: 'Shop-Floor, Supplier & Quality Apps',
        body: 'First-piece approvals, line checks, rejection logging, gate passes, maintenance requests and material receipts for the suppliers and sub-contractors that feed an assembly plant, saved on the device when the signal drops.',
        audience: 'Auto components · Electronics · Engineering units',
        visual: 'operations',
      },
      {
        icon: 'truck',
        title: 'Port, Logistics & Fleet Apps',
        body: 'Container pickup and delivery status, driver check-in, trip-by-trip location updates and proof of delivery with photos and signatures, for the trucks that move cargo between plants, freight stations and the port.',
        audience: 'Transporters · Freight forwarders · CFS operators',
        visual: 'delivery',
      },
      {
        icon: 'calendar-check',
        title: 'Clinic, Diagnostic & Patient Apps',
        body: 'Appointment booking, reminders, report access and follow-up requests for clinics and labs, plus coordination screens for patients who travel to Chennai for treatment.',
        audience: 'Clinics · Diagnostic labs · Pharmacies · Patient coordinators',
        visual: 'booking',
      },
      {
        icon: 'shopping-bag',
        title: 'Dealer, Distributor & B2B Ordering Apps',
        body: 'Catalogues, repeat orders, dealer-specific pricing, credit status and delivery tracking for spares, textile, food and hardware businesses that sell through a network.',
        audience: 'Auto spares · Textiles and garments · Distributors',
        visual: 'ecommerce',
      },
      {
        icon: 'store',
        title: 'Retail, Food & Local Service Apps',
        body: 'Orders, UPI payments, loyalty, delivery slots and bookings for shops, restaurants and service businesses serving a Chennai neighbourhood.',
        audience: 'Retail · Restaurants · Home services',
        visual: 'marketplace',
      },
      {
        icon: 'graduation-cap',
        title: 'SaaS Companion & Workforce Training Apps',
        body: 'A mobile companion for a web product your users already rely on, and onboarding, safety training and short assessments for teams who read Tamil and English.',
        audience: 'SaaS and IT firms · Employers · Training providers',
        visual: 'education',
      },
    ],
    closing: {
      title: 'Still Chasing Rejection Sheets and Gate Passes on WhatsApp?',
      body: 'Send us a photo of the inspection sheet, trip slip or patient intake form your team fills in today. It is a practical starting point for the first screens.',
      link: { label: 'Explore AI & workflow automation', href: '/services/automation/ai-automation' },
    },
    cta: {
      label: 'Show Us Your Workflow',
      kind: 'book',
      source: 'app-types',
    },
    transition: 'Once the job is clear, the next step is deciding what the app, the supervisor view and your existing systems must handle.',
  },

  services: {
    eyebrow: {
      icon: 'layers',
      label: 'What a project includes',
    },
    title: 'App Development Scope for Plants, Ports and Care Desks',
    intro: 'A plant, port or clinic app depends on more than screens. Your project can draw on the following:',
    items: [
      {
        icon: 'compass',
        title: 'Workflow mapping',
        body: 'We document who records what, where and when, including the rejections, delays and hand-offs that slow a shift or a queue down.',
        visual: 'roles',
      },
      {
        icon: 'layout',
        title: 'Task-focused UI/UX',
        body: 'We design for use on the job, with large touch targets, short forms and clear status, in English, in Tamil, and in any other language your crew reads.',
        visual: 'wireframe',
      },
      {
        icon: 'smartphone',
        title: 'Android and iPhone builds',
        body: 'We choose platforms from the phones your drivers, inspectors and supervisors actually carry, which are often a mix of budget Android devices and iPhones.',
        visual: 'platforms',
      },
      {
        icon: 'server',
        title: 'Backend and supervisor panel',
        body: 'We build a web panel where plant heads, dispatchers or front-desk managers handle jobs, users, roles, files and reports.',
        visual: 'server',
      },
      {
        icon: 'plug',
        title: 'Devices and integrations',
        body: 'We connect the camera, GPS and code scanning, and link the app to ERP, accounting, warehouse or payment systems where access allows.',
        chips: [
          'GPS',
          'QR / barcode',
          'Camera',
          'Offline sync',
          'UPI',
          'Razorpay',
          'ERP / Tally',
          'Maps',
        ],
        visual: 'chips',
      },
      {
        icon: 'rocket',
        title: 'Pilot and release',
        body: 'We run trials with one line, yard or clinic, fix what real conditions expose, and prepare store assets and submissions, or private distribution for staff-only apps.',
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
      label: 'Request a Chennai App Estimate',
      kind: 'book',
      source: 'services',
    },
  },

  route: {
    eyebrow: {
      icon: 'code',
      label: 'Choosing the technology',
    },
    title: 'Choose Technology Around Your Devices and Languages',
    intro: 'Before naming a framework, we need to know which phones or handhelds are in use, how reliable the connection is inside the plant, yard or building, and whether the app must display Tamil text cleanly on older devices. Performance, integrations and long-term maintenance then narrow the choice.',
    options: [
      {
        situation: 'You need one Tamil-and-English interface across a mix of budget Android phones and iPhones',
        route: 'Flutter',
        tradeoff: 'Tamil text and hardware plugins need checking on your devices, and Dart is less widely known than JavaScript.',
        link: {
          label: 'Flutter app development',
          href: '/services/custom-app-development/mobile-app-development/flutter',
        },
      },
      {
        situation: 'Your team already writes JavaScript or React for a web product, and the app is mostly forms, lists, maps and standard device features',
        route: 'React Native',
        tradeoff: 'Background tracking and some scanner SDKs may need native code.',
        link: {
          label: 'React Native app development',
          href: '/services/custom-app-development/mobile-app-development/react-native',
        },
      },
      {
        situation: 'You rely heavily on Bluetooth gauges, scanner-vendor SDKs or background location on long truck routes',
        route: 'Native (Kotlin and Swift)',
        tradeoff: 'Supporting both platforms means two codebases.',
      },
    ],
    closing: 'If your plant or yard already uses scanners or rugged handhelds, share the model names early so we can check compatibility.',
  },

  timing: {
    eyebrow: {
      icon: 'clock',
      label: 'When to build',
    },
    title: 'When Does a Chennai Business Need Its Own App?',
    items: [
      {
        icon: 'file-check',
        lead: 'Paper inspection sheets and gate passes arrive late or incomplete.',
        body: 'Required fields, timestamps and photos capture the record while the work is happening, not at the end of the shift.',
      },
      {
        icon: 'truck',
        lead: 'Dispatchers keep phoning drivers to ask where the container is.',
        body: 'Drivers update each stop once, and dispatch, the plant and the customer see the same status.',
      },
      {
        icon: 'wifi-off',
        lead: 'Signal is weak inside the plant, the yard or the hospital basement.',
        body: 'An offline-capable app stores scans and entries, then syncs when a connection returns.',
      },
      {
        icon: 'message',
        lead: 'Your crew works in Tamil, but the system only speaks English.',
        body: 'Instructions, forms and alerts in the language people read fastest cut mistakes and repeat questions.',
      },
      {
        icon: 'repeat',
        lead: 'The same figures are typed into Tally or your ERP a second time.',
        body: 'Connecting the app to your accounting or ERP system can remove re-entry and its errors.',
      },
    ],
  },

  process: {
    eyebrow: {
      icon: 'workflow',
      label: 'How we work',
    },
    title: 'From Floor Workflow to Rollout',
    stages: [
      {
        name: 'Discover',
        happens: 'We walk through the current job with your supervisors and crew on video calls, including what changes on a busy shift or a full yard.',
        decide: 'Which task the first release replaces.',
      },
      {
        name: 'Plan',
        happens: 'We define roles, offline rules, languages, devices and integrations.',
        decide: 'Scope, platforms and the access you must provide.',
      },
      {
        name: 'Design',
        happens: 'We prototype scan, checklist and status screens built for quick use, in the languages your crew reads.',
        decide: 'Approve flows after the crew has tried them.',
      },
      {
        name: 'Build and integrate',
        happens: 'We develop the app, panel and system connections.',
        decide: 'Review working builds and set priorities.',
      },
      {
        name: 'Pilot',
        happens: 'We release test builds to one line, yard or clinic.',
        decide: 'What to fix before wider rollout.',
      },
      {
        name: 'Launch and improve',
        happens: 'We support the rollout and review feedback with you.',
        decide: 'Which teams or features come next.',
      },
    ],
    footnote: 'Your team does the on-site testing with our remote support. Chennai and Hyderabad share the same time zone, so calls fall inside your normal working day, and we share written updates and recorded walkthroughs in between.',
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
          'Decide whether the iPhone app is for the public or only your staff and partners, because that affects how it is distributed. An organisation enrolling needs a D-U-N-S number registered to its legal entity, which can take several business days to arrive, so start before your rollout date. Enrol under the owning company.',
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
        tag: 'Privacy',
        title: 'India’s data protection law',
        body:
          'Location tracking, photos, scan histories, patient details and staff records can be personal data. India’s Digital Personal Data Protection Act, 2023 applies, and its Rules were notified on 14 November 2025, with duties such as notices, security safeguards and breach reporting phasing in over 18 months. Review consent notices, retention and hosting with your legal adviser, including how employee data is handled.',
        facts: [
          { k: 'Review', v: 'Data collected' },
          { k: 'Plan', v: 'Consent notices' },
          { k: 'Prepare', v: 'Breach process' },
        ],
        source: {
          label: 'PIB: DPDP Rules, 2025 notified',
          href: 'https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf',
        },
      },
    ],
    recheck:
      'Plants, port areas and hospitals may restrict phones, cameras or data storage. Confirm those rules, and recheck store requirements and the DPDP dates, before rollout.',
    tagline: 'Prepare · Test · Release',
    featuredIndex: 1,
  },

  why: {
    eyebrow: {
      icon: 'sparkles',
      label: 'Why Bixeltek',
    },
    title: 'Why Bring Your Chennai App Project to Bixeltek?',
    intro:
      'Chennai has no shortage of studios, and most of them can show you screens. If you are comparing every mobile app development company in Chennai, the harder test is who will first study how your shift, yard or clinic actually runs. We start from the task your crew performs today, then settle offline rules, languages, devices and integrations while they are still cheap to change. Because we work remotely from Hyderabad, you get video walkthroughs, shared prototypes and test builds to review at each stage.',
    pillars: [
      {
        lead: 'The job comes first.',
        body: 'We study how the task is done on the line, at the gate or at the desk before suggesting screens or technology, so the app fits the work and not the other way round.',
      },
      {
        lead: 'Tamil and English planned from the start.',
        body: 'Tamil script, English, and any other language your crew reads, such as Telugu or Hindi, are discussed during planning, when they are cheaper to add and test on real devices.',
      },
      {
        lead: 'One scope for app, panel and systems.',
        body: 'The mobile app, supervisor view and links to your ERP, Tally or payment system are planned together, so nothing is left to the end.',
      },
      {
        lead: 'Same time zone, clear remote communication.',
        body: 'Based in Hyderabad, India, we work with Chennai teams inside your working day, with shared designs, regular test builds and written updates between calls.',
      },
    ],
    localities: {
      heading: 'We work remotely with businesses across',
      city: 'Chennai',
      areas: [
        'Guindy',
        'OMR and Siruseri',
        'Ambattur',
        'Anna Nagar',
        'Sriperumbudur and Oragadam',
      ],
      link: {
        label: 'our Chennai services',
        href: '/india/chennai',
      },
      mapImage: chennaiMapImg.src,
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
    title: 'Chennai Services to Pair With Your App',
    intro: 'Your app may need a back office, a website and a way to reach buyers and patients. These services cover each.',
    cards: [
      {
        title: 'Web Design & Development in Chennai',
        description: 'Present your services and explain who the app is for.',
        linkText: 'Explore Web Design in Chennai',
        destination: '/chennai/web-design',
      },
      {
        title: 'Google Ads Management in Chennai',
        description: 'Reach people actively looking for your service.',
        linkText: 'Explore Google Ads in Chennai',
        destination: '/chennai/google-ads',
      },
      {
        title: 'Meta Ads Management',
        description: 'Keep customers informed about your service and app on Facebook and Instagram.',
        linkText: 'Explore Meta Ads Management',
        destination: '/services/meta-ads',
      },
      {
        title: 'SEO Services in Chennai',
        description: 'Help buyers find your business through search.',
        linkText: 'Explore SEO in Chennai',
        destination: '/chennai/seo-services',
      },
      {
        title: 'Ecommerce Development',
        description: 'Connect your mobile app with a fast online storefront and UPI-ready checkout.',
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
    title: 'Chennai App Development Questions',
    items: [
      {
        q: 'What affects the cost of a Chennai plant, port or clinic app?',
        a: 'Offline behaviour, user roles, device features, integrations and reporting have a large effect. We estimate against a defined first release, so the figure is tied to a written scope.',
      },
      {
        q: 'Can the app work without a signal inside the plant or yard?',
        a: 'It can be designed to save selected tasks on the device and sync later. We agree which functions work offline and how conflicting updates are handled.',
      },
      {
        q: 'Do we need both Android and iOS?',
        a: 'Not always. The phones your drivers, inspectors and supervisors carry decide it, and starting on one platform can shorten the first release. We check this before recommending either.',
      },
      {
        q: 'Can it connect to Tally, our ERP or our warehouse system?',
        a: 'Often, if the system provides an API or another supported connection. We check access and documentation before including it in scope, and tell you early if a link is not practical.',
      },
      {
        q: 'Can the app support Tamil as well as English?',
        a: 'Yes. Tamil and English can be planned from the start, along with other languages your crew reads, such as Telugu or Hindi. Tamil script needs testing on the devices you actually use, and each language adds content, so we suggest agreeing early who approves the wording.',
      },
      {
        q: 'How should we choose a mobile app development company in Chennai?',
        a: 'Ask each company how it will learn your workflow before it quotes, which devices and languages it will test on, who owns the code and store accounts, and what happens after launch. Ask to see a working build, not only screens. We answer those questions in writing as part of a scoped estimate.',
      },
      {
        q: 'Do you have an office in Chennai, and how do you work with us?',
        a: 'No. Our team is based in Hyderabad, India, and works with Chennai clients remotely. We share the same time zone, so calls fall inside your working day, and we send written updates, designs and test builds in between.',
      },
      {
        q: 'Which privacy law applies to our app?',
        a: 'India’s Digital Personal Data Protection Act, 2023 and its Rules, notified in November 2025, are the starting point, with most operating duties phasing in over 18 months. How they apply depends on your organisation and the data you collect. We raise hosting location and data access during planning, including who on our team can reach production data, and we recommend taking legal advice alongside the technical plan.',
      },
      {
        q: 'Who owns the code and the store accounts, and do you support the app after rollout?',
        a: 'We recommend registering the Apple and Google accounts under your company from the start. Ownership of source code and design files is agreed in writing before work begins. After rollout, support can cover fixes, operating-system updates and new features, with terms agreed for each project.',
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
    title: 'Which Chennai Workflow Should Your App Fix First?',
    body: 'If you are shortlisting a mobile app development company in Chennai, tell us who does the task, where they do it, what devices they use and which system needs the result. We will discuss a first release and what an estimate requires.',
    primary: {
      label: 'Plan Your Chennai App',
      kind: 'book',
      source: 'final-cta',
    },
    footerLine: 'Bixeltek · Hyderabad, India · Android and iOS app development',
  },
}

export default data