import type { StaticImageData } from 'next/image';

import googleAdsImg from '@/assets/google-ads-overview.jpg';
import seoImg from '@/assets/why-choose-bixeltek-for-seo.jpg';
import analyticsImg from '@/assets/analytics-overview.webp';
import metaAdsImg from '@/assets/meta-ads-overview.png';
import croImg from '@/assets/cro-overview.png';
import webDesignImg from '@/assets/webdev-overview.webp';
import customCodedImg from '@/assets/why-choose-bixeltek-for-webdesign.jpg';
import wordpressImg from '@/assets/wordpress-overview.jpg';
import webAppImg from '@/assets/web-application-overview.webp';
import ecomImg from '@/assets/ecom-overview.webp';
import shopifyImg from '@/assets/shopify-overview.webp';
import wooImg from '@/assets/woo-overview.jpg';
import paymentImg from '@/assets/Stripe_Logo,_revised_2016.svg.png';
import strapiImg from '@/assets/strapi-overview.png';
import customAppImg from '@/assets/why-choose-bixeltek-for-app-development.png';
import mobileAppImg from '@/assets/mobile-app-phone2.webp';
import flutterImg from '@/assets/flutter-app-overview.png';
import reactNativeImg from '@/assets/why-choose-bixeltek-for-react-native.jpg';
import automationImg from '@/assets/automation-overview.jpg';
import whatsappImg from '@/assets/whatsapp-automation.png';
import aiAutomationImg from '@/assets/ai-automation-overview.jpg';
import graphicDesignImg from '@/assets/why-choose-bixeltek-for-graphic-designing.jpg';
import contentImg from '@/assets/content-overview.webp';

export interface PillarServiceItem {
  slug: string;
  name: string;
  headline: string;
  description: string;
  tags: string[];
  link: string;
  badge?: string;
  image: StaticImageData;
}

export interface ServiceCategoryGroup {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  iconName: 'TrendingUp' | 'Globe' | 'ShoppingBag' | 'Cpu' | 'Palette';
  services: PillarServiceItem[];
}

export const serviceCategoryGroups: ServiceCategoryGroup[] = [
  {
    id: 'marketing-growth',
    title: 'Marketing & Growth',
    badge: 'Demand Capture & Attribution',
    subtitle: 'High-intent search, paid social, conversion rate optimization, and revenue-tied analytics.',
    iconName: 'TrendingUp',
    services: [
      {
        slug: 'google-ads',
        name: 'Google Ads Management',
        headline: 'Capture high-intent search demand with full conversion tracking',
        description:
          'Google Partner-managed Search, Performance Max, and Shopping campaigns engineered around qualified leads and unit economics.',
        tags: ['Search Campaigns', 'Performance Max', 'Negative Keyword Shielding', 'ROAS Tracking'],
        link: '/services/google-ads',
        badge: 'Core Growth',
        image: googleAdsImg,
      },
      {
        slug: 'seo-services',
        name: 'SEO Services',
        headline: 'Technical, on-page, and local search authority that compounds',
        description:
          'Structured content architecture, crawl health, and local map pack rankings built to bring steady organic enquiries.',
        tags: ['Technical SEO', 'Local SEO', 'On-Page SEO', 'Schema Markup'],
        link: '/services/seo-services',
        image: seoImg,
      },
      {
        slug: 'analytics-tracking',
        name: 'Analytics & Tracking',
        headline: 'Clean GA4, Tag Manager, and server-side conversion telemetry',
        description:
          'Connect every form, phone call, and checkout event to ad platforms and CRM stages without duplicate or broken signals.',
        tags: ['GA4 Setup', 'GTM & CAPI', 'Call Attribution', 'Dashboards'],
        link: '/services/analytics-tracking',
        image: analyticsImg,
      },
      {
        slug: 'meta-ads',
        name: 'Meta Ads Management',
        headline: 'Full-funnel Facebook & Instagram acquisition backed by CAPI',
        description:
          'Creative testing, audience segmentation, and server-side conversion tracking built for qualified enquiries and D2C sales.',
        tags: ['Facebook & Instagram', 'Creative Testing', 'Meta CAPI', 'Retargeting'],
        link: '/services/meta-ads',
        image: metaAdsImg,
      },
      {
        slug: 'conversion-rate-optimization',
        name: 'Conversion Rate Optimization',
        headline: 'Turn existing traffic into booked calls and completed orders',
        description:
          'Landing page UX, funnel diagnostics, and A/B experiments that lift conversion rates across paid and organic traffic.',
        tags: ['Funnel Audits', 'Landing Pages', 'UX Experiments', 'Form Optimization'],
        link: '/services/conversion-rate-optimization',
        image: croImg,
      },
    ],
  },
  {
    id: 'web-development',
    title: 'Web Development',
    badge: 'Fast, Conversion-Ready Builds',
    subtitle: 'Custom-coded sites, WordPress builds, and web applications engineered for speed and clarity.',
    iconName: 'Globe',
    services: [
      {
        slug: 'web-design',
        name: 'Web Design & Development',
        headline: 'High-converting websites built for search, speed, and lead capture',
        description:
          'Mobile-first architecture, clear messaging hierarchy, and fast Core Web Vitals designed to turn visitors into enquiries.',
        tags: ['Custom UI/UX', 'Core Web Vitals', 'SEO Architecture', 'Lead Capture'],
        link: '/services/web-design',
        badge: 'Foundation',
        image: webDesignImg,
      },
      {
        slug: 'custom-coded-websites',
        name: 'Custom Coded Websites',
        headline: 'Next.js and React builds with zero template bloat',
        description:
          'Bespoke frontends and headless architectures engineered for performance, security, and complete design control.',
        tags: ['Next.js', 'React', 'Headless CMS', '95+ Lighthouse'],
        link: '/custom-coded-websites',
        image: customCodedImg,
      },
      {
        slug: 'wordpress',
        name: 'WordPress Development',
        headline: 'Clean, maintainable WordPress sites your team can publish on',
        description:
          'Custom themes, ACF/block architectures, and hardened performance without slow page-builder overhead.',
        tags: ['Custom Themes', 'Gutenberg / ACF', 'Speed Optimization', 'Security'],
        link: '/services/web-design/wordpress',
        image: wordpressImg,
      },
      {
        slug: 'web-applications',
        name: 'Web Applications',
        headline: 'Browser-based portals, dashboards, and internal operations tools',
        description:
          'Role-based web software, customer portals, and API-connected platforms scoped around real operational workflows.',
        tags: ['Customer Portals', 'Admin Dashboards', 'API Integrations', 'Role-Based Auth'],
        link: '/services/custom-app-development/web-applications',
        image: webAppImg,
      },
    ],
  },
  {
    id: 'ecommerce-development',
    title: 'Ecommerce Development',
    badge: 'Storefronts & Checkout Systems',
    subtitle: 'Conversion-focused online stores, headless commerce, CMS backends, and payment integrations.',
    iconName: 'ShoppingBag',
    services: [
      {
        slug: 'ecommerce-development',
        name: 'Ecommerce Development',
        headline: 'Online stores built for speed, product discovery, and checkout conversion',
        description:
          'End-to-end ecommerce architecture across Shopify, WooCommerce, and custom storefronts wired to inventory and analytics.',
        tags: ['Store Architecture', 'Product Feeds', 'Checkout CRO', 'ERP Sync'],
        link: '/services/ecommerce-development',
        badge: 'Commerce',
        image: ecomImg,
      },
      {
        slug: 'shopify',
        name: 'Shopify Development',
        headline: 'Custom Shopify themes, storefronts, and app integrations',
        description:
          'Fast, conversion-ready Shopify builds tailored to your catalogue, bundles, subscriptions, and paid social feeds.',
        tags: ['Shopify Themes', 'Liquid & Hydrogen', 'App Integrations', 'Feed Sync'],
        link: '/services/ecommerce-development/shopify',
        image: shopifyImg,
      },
      {
        slug: 'woocommerce',
        name: 'WooCommerce Development',
        headline: 'Flexible WordPress commerce without checkout slowdowns',
        description:
          'Custom WooCommerce stores with optimized cart performance, regional tax/shipping rules, and payment integrations.',
        tags: ['Custom Checkout', 'Performance Tuning', 'Shipping & Tax', 'Plugins'],
        link: '/services/ecommerce-development/woocommerce',
        image: wooImg,
      },
      {
        slug: 'payment-gateway-integrations',
        name: 'Payment Gateway Integration',
        headline: 'Reliable online payments across cards, wallets, and regional gateways',
        description:
          'Stripe, Razorpay, PayTabs, Mada, and Apple Pay integrations with webhook verification and order-status sync.',
        tags: ['Stripe & Razorpay', 'Mada & PayTabs', 'Webhooks', 'PCI Readiness'],
        link: '/payment-gateway-integrations',
        image: paymentImg,
      },
      {
        slug: 'strapi',
        name: 'Strapi CMS Development',
        headline: 'Headless content APIs for multi-channel web and mobile products',
        description:
          'Structured Strapi content models, role permissions, and fast REST/GraphQL delivery for Next.js and mobile apps.',
        tags: ['Headless CMS', 'Content Modeling', 'REST & GraphQL', 'Media Pipelines'],
        link: '/services/web-design/strapi',
        image: strapiImg,
      },
    ],
  },
  {
    id: 'tech-automation',
    title: 'Technology & Automation',
    badge: 'Apps, CRM & Intelligent Workflows',
    subtitle: 'Mobile apps, custom software, WhatsApp journeys, and AI-assisted lead capture.',
    iconName: 'Cpu',
    services: [
      {
        slug: 'custom-app-development',
        name: 'Custom App Development',
        headline: 'Web and mobile software scoped around your operational workflows',
        description:
          'End-to-end product engineering from discovery and UI prototyping to backend APIs, testing, and deployment.',
        tags: ['Product Scoping', 'Backend APIs', 'Cloud Deployment', 'Post-Launch Support'],
        link: '/services/custom-app-development',
        badge: 'Engineering',
        image: customAppImg,
      },
      {
        slug: 'mobile-app-development',
        name: 'Mobile App Development',
        headline: 'Android and iOS apps built for real-world customer and field use',
        description:
          'Native and cross-platform mobile applications with offline sync, push notifications, payments, and store launch.',
        tags: ['iOS & Android', 'Store Submission', 'Push & Auth', 'ERP Sync'],
        link: '/services/custom-app-development/mobile-app-development',
        image: mobileAppImg,
      },
      {
        slug: 'flutter',
        name: 'Flutter Development',
        headline: 'Single-codebase Android and iOS apps with smooth native-feel UI',
        description:
          'Fast cross-platform delivery in Dart/Flutter when unified design systems and rapid iteration matter.',
        tags: ['Dart & Flutter', 'Single Codebase', 'Custom Animations', 'Fast Release'],
        link: '/services/custom-app-development/mobile-app-development/flutter',
        image: flutterImg,
      },
      {
        slug: 'react-native',
        name: 'React Native Development',
        headline: 'Cross-platform mobile apps integrated with TypeScript web stacks',
        description:
          'Shared JavaScript/TypeScript engineering across web and mobile with native module bridges where needed.',
        tags: ['TypeScript', 'iOS & Android', 'Shared Logic', 'Native Bridges'],
        link: '/services/custom-app-development/mobile-app-development/react-native',
        image: reactNativeImg,
      },
      {
        slug: 'automation',
        name: 'Automation & CRM',
        headline: 'Capture, route, and follow up every enquiry automatically',
        description:
          'CRM pipelines, instant lead notifications, booking sync, and automated follow-up sequences so no lead goes cold.',
        tags: ['CRM Pipelines', 'Lead Routing', 'Webhook Sync', 'Follow-Up Flows'],
        link: '/services/automation',
        image: automationImg,
      },
      {
        slug: 'whatsapp-marketing',
        name: 'WhatsApp Automation',
        headline: 'Official WhatsApp Business API workflows for bookings and support',
        description:
          'Automated qualification, appointment reminders, catalogue replies, and CRM handoff on WhatsApp.',
        tags: ['WhatsApp API', 'Booking Flows', 'Lead Qualification', 'CRM Handoff'],
        link: '/services/automation/whatsapp-marketing',
        image: whatsappImg,
      },
      {
        slug: 'ai-automation',
        name: 'AI Automation',
        headline: 'Practical AI workflows for triage, routing, and internal ops',
        description:
          'LLM-assisted enquiry classification, knowledge retrieval, and workflow automation integrated into your existing tools.',
        tags: ['AI Workflows', 'Lead Triage', 'Tool Integrations', 'Guardrails'],
        link: '/services/automation/ai-automation',
        image: aiAutomationImg,
      },
    ],
  },
  {
    id: 'creative-brand',
    title: 'Creative & Brand',
    badge: 'Visuals & Messaging',
    subtitle: 'Conversion-focused ad creatives, brand visuals, and editorial content that builds trust.',
    iconName: 'Palette',
    services: [
      {
        slug: 'graphic-design',
        name: 'Graphic Design',
        headline: 'Ad creatives, social kits, and brand collateral built to convert',
        description:
          'Scroll-stopping campaign creatives, pitch decks, and visual assets aligned with your brand guidelines.',
        tags: ['Ad Creatives', 'Social Kits', 'Pitch Decks', 'Brand Assets'],
        link: '/services/graphic-design',
        badge: 'Creative',
        image: graphicDesignImg,
      },
      {
        slug: 'content-creation',
        name: 'Content Creation',
        headline: 'Clear, search-ready copy and content systems for every stage',
        description:
          'Service pages, editorial articles, case studies, and campaign messaging written for buyers and search intent.',
        tags: ['Website Copy', 'SEO Articles', 'Case Studies', 'Ad Copy'],
        link: '/services/content-creation',
        image: contentImg,
      },
    ],
  },
];
