import whyChooseUs from "@/assets/why-choose-bixeltek-for--automation.jpg";
import type {
  AutomationMetadata,
  AutomationOverviewData,
  AutomationScopeCard,
  AutomationSystemCard,
  AutomationPrinciple,
  AutomationProcessStage,
} from "@/data/service/automation";
import type { RelatedServiceCardItem } from "@/components/services/common/ServiceRelatedServices";
import type { FAQItem } from "@/components/services/common/ServiceFAQ";
import type { PostLaunchItem } from "@/components/services/common/ServicePostLaunchSection";

export const securityInfraMetadata: AutomationMetadata = {
  title: "Security & Infrastructure | Managed Cloud, Hardening & Backups | Bixeltek",
  description:
    "Managed cloud hosting, 24/7 uptime monitoring, OS and server hardening, automated backups, WAF/SSL, access controls, and ongoing maintenance by Bixeltek.",
  keywords: [
    "managed cloud hosting",
    "server hardening",
    "24/7 uptime monitoring",
    "automated backups disaster recovery",
    "WAF SSL management",
    "infrastructure maintenance",
    "web security infrastructure",
  ],
  canonical: "https://bixeltek.com/services/security-infrastructure",
};

export const securityInfraHeroData = {
  eyebrow: "Security & Infrastructure",
  h1: "Managed Cloud Hosting, Server Hardening & 24/7 Infrastructure Reliability",
  p1: "Websites, ecommerce stores, and custom web applications depend on stable, well-maintained infrastructure. Unpatched servers, missing backups, expired certificates, or misconfigured access controls turn routine traffic spikes into costly downtime.",
  p2: "Bixeltek manages your cloud hosting, OS hardening, WAF and SSL protection, automated disaster recovery backups, and 24/7 uptime monitoring so your systems stay fast, resilient, and maintained.",
  primaryButtonText: "Review Your Infrastructure",
  primaryButtonHref: "#plan-project",
  secondaryLinkText: "See What Is Covered",
  secondaryLinkHref: "#infrastructure-scope",
  microcopy: "Google Partner · Operating since 2021 · Managed cloud & server operations",
  trustStrip: [
    "Managed Cloud & Staging Pipelines",
    "24/7 Uptime & Resource Monitoring",
    "Automated Off-Site Backups & WAF/SSL",
  ],
};

export const securityInfraOverview: AutomationOverviewData = {
  eyebrow: "INFRASTRUCTURE DISCIPLINE",
  h2: "Why Production Systems Need Active Operational Care, Not Set-and-Forget Hosting",
  intro:
    "Spinning up a cloud server is easy; keeping it secure, patched, backed up, and responsive over years of traffic and code deployments requires consistent engineering discipline.",
  body: "We structure your hosting around clear environment isolation, least-privilege access, automated off-site recovery points, and continuous telemetry—reducing operational risk without locking you into opaque proprietary hosting.",
  closingCopy:
    "Every environment is documented with clear server configurations, backup retention schedules, and escalation runbooks so your team always knows how your infrastructure is protected and recovered.",
};

export const securityInfraScope: AutomationScopeCard[] = [
  {
    title: "Managed Cloud Hosting & Provisioning",
    description:
      "Architect and manage cloud environments across AWS, DigitalOcean, Cloudflare, and Vercel—with separate staging and production environments, CDN caching, and predictable deployment pipelines.",
  },
  {
    title: "24/7 Uptime & Server Monitoring",
    description:
      "Continuous endpoint health checks, CPU/memory/disk utilization tracking, error-rate alerting, and centralized log inspection to catch issues before customers notice.",
  },
  {
    title: "OS & Server Hardening",
    description:
      "Apply least-privilege user permissions, SSH key-only authentication, host-level firewall rules, port minimization, and timely operating system and package security updates.",
  },
  {
    title: "Automated Backups & Disaster Recovery",
    description:
      "Configure scheduled automated snapshots for databases and application storage, off-site encrypted retention, and documented recovery procedures tested for restore integrity.",
  },
  {
    title: "WAF, SSL & Access Controls",
    description:
      "Deploy Web Application Firewall (WAF) rules, automated TLS/SSL certificate management, DDoS mitigation at the edge, and role-based access controls with MFA across cloud and repo accounts.",
  },
  {
    title: "Ongoing Maintenance & Patching",
    description:
      "Handle recurring runtime upgrades (Node.js, PHP, Python), database maintenance, CMS/plugin security patching, and dependency updates without breaking production.",
  },
];

export const securityInfraLayers: AutomationSystemCard[] = [
  {
    title: "Edge, DNS & WAF Protection",
    description:
      "Cloudflare and edge routing configured with strict TLS/SSL enforcement, bot and rate-limit rules, DNSSEC, and automated certificate renewals.",
    examples: ["WAF Rulesets", "TLS / SSL Lifecycle", "DDoS Mitigation"],
  },
  {
    title: "Compute & Application Environments",
    description:
      "Right-sized cloud instances, containerized workloads, and isolated staging-to-production deployment pipelines with zero-downtime release practices.",
    examples: ["AWS / DigitalOcean / Vercel", "Staging Isolation", "CI/CD Pipelines"],
  },
  {
    title: "OS Hardening & Identity Access",
    description:
      "Locked-down SSH access, firewall policies, secret management, and role-based access control (RBAC) so only authorized engineers and services touch production.",
    examples: ["SSH Key Auth", "Least-Privilege RBAC", "Secrets Management"],
  },
  {
    title: "Database & Storage Resilience",
    description:
      "Managed database tuning, automated daily backups, point-in-time recovery configuration where supported, and off-site snapshot replication.",
    examples: ["Automated Snapshots", "Off-Site Retention", "Restore Verification"],
  },
  {
    title: "Observability & Incident Alerting",
    description:
      "Real-time uptime probes, resource threshold alerts, SSL expiry checks, and structured server logs for rapid root-cause diagnosis.",
    examples: ["24/7 Uptime Probes", "Resource Thresholds", "Alert Routing"],
  },
  {
    title: "Scheduled Maintenance & Lifecycle",
    description:
      "Planned maintenance windows for OS security patches, runtime version upgrades, and dependency hygiene to prevent technical debt buildup.",
    examples: ["Security Patching", "Runtime Upgrades", "Dependency Hygiene"],
  },
];

export const securityInfraPrinciples: AutomationPrinciple[] = [
  {
    title: "Least-Privilege & Environment Isolation",
    description:
      "Production databases, staging environments, and developer access are strictly separated with role-based permissions and MFA.",
  },
  {
    title: "Verified Recoverability Over Assumptions",
    description:
      "A backup is only useful if it restores cleanly. We configure automated schedules and periodically verify restore workflows.",
  },
  {
    title: "Defense in Depth at Edge & Host",
    description:
      "Combining edge WAF filtering, strict SSL/TLS, host firewalls, and timely OS patching reduces exposure across every layer.",
  },
  {
    title: "Transparent Infrastructure Ownership",
    description:
      "Your cloud accounts, domains, and repositories stay in your organization's name—with clean documentation and no vendor lock-in.",
  },
];

export const securityInfraProcess: AutomationProcessStage[] = [
  {
    number: "01",
    title: "Infrastructure & Risk Audit",
    description:
      "We review your current hosting, DNS, SSL, backup configuration, open ports, and access permissions to identify immediate gaps and single points of failure.",
  },
  {
    number: "02",
    title: "Hardening & Edge Setup",
    description:
      "We configure WAF rules, enforce TLS/SSL, tighten firewall and SSH policies, and clean up stale user accounts and exposed credentials.",
  },
  {
    number: "03",
    title: "Backup & Recovery Architecture",
    description:
      "We implement automated database and file backups with off-site retention and document a clear recovery runbook.",
  },
  {
    number: "04",
    title: "Monitoring & Alerting Rollout",
    description:
      "We deploy 24/7 uptime checks, server resource monitors, and certificate/domain expiry alerts routed to our operations workflow.",
  },
  {
    number: "05",
    title: "Controlled Migration or Stabilization",
    description:
      "If moving hosts or refactoring environments, we execute staged cutovers with DNS TTL planning and rollback readiness.",
  },
  {
    number: "06",
    title: "Ongoing Maintenance & Reviews",
    description:
      "We apply recurring OS and dependency patches, review uptime and resource trends, and scale capacity ahead of traffic growth.",
  },
];

export const securityInfraWhyChoose = {
  eyebrow: "WHY BIXELTEK",
  h2: "Practical Cloud & Security Operations Backed by Full-Stack Engineering",
  intro:
    "Since 2021, Bixeltek—a Google Partner—has engineered and maintained production websites, ecommerce stores, and custom web applications for growing businesses.",
  image: whyChooseUs,
  points: [
    {
      title: "Engineers Who Understand the Application Layer",
      description:
        "We do not just restart servers. Because we build Next.js, WordPress, WooCommerce, and custom APIs, we diagnose performance and security issues across both code and infrastructure.",
    },
    {
      title: "No Inflated Claims or Scare Tactics",
      description:
        "We focus on verifiable engineering fundamentals—patching, hardening, WAF/SSL, access control, monitoring, and tested backups—without making fabricated compliance claims.",
    },
    {
      title: "Clear Ownership & Documentation",
      description:
        "Your cloud accounts, DNS zones, and repositories remain yours, backed by clear architecture notes and maintenance logs.",
    },
    {
      title: "Proactive Maintenance Cadence",
      description:
        "Scheduled updates, dependency reviews, and capacity checks keep your stack healthy rather than waiting for an outage to force an emergency fix.",
    },
  ],
  closingCopy:
    "Need reliable managed cloud hosting, server hardening, and 24/7 monitoring for your business systems? Let us review your current setup.",
  ctaText: "Request an Infrastructure Review",
  ctaHref: "#plan-project",
};

export const securityInfraPostLaunch: {
  eyebrow: string;
  h2: string;
  intro: string;
  points: PostLaunchItem[];
} = {
  eyebrow: "CONTINUOUS OPERATIONS",
  h2: "Ongoing Maintenance That Keeps Production Predictable",
  intro:
    "Infrastructure is never finished at launch. Our ongoing operations cadence keeps your servers, certificates, backups, and runtimes current month after month.",
  points: [
    {
      title: "Scheduled OS & Package Patching",
      description:
        "Routine security updates applied in controlled windows with staging verification first.",
    },
    {
      title: "Backup & Restore Verification",
      description:
        "Automated daily snapshots paired with periodic restore checks to confirm data integrity.",
    },
    {
      title: "Capacity & Uptime Reporting",
      description:
        "Visibility into server load, response times, WAF blocks, and upcoming upgrade needs.",
    },
  ],
};

export const securityInfraRelatedServices: RelatedServiceCardItem[] = [
  {
    title: "Web Applications",
    description:
      "Custom web applications and portals engineered for performance, maintainability, and secure deployment.",
    linkText: "Explore Web Apps",
    destination: "/services/custom-app-development/web-applications",
  },
  {
    title: "ERP & CRM Integrations",
    description:
      "Connect SAP, Oracle NetSuite, and ERPNext with your CRM and ecommerce stack via resilient API middleware.",
    linkText: "Explore Integrations",
    destination: "/services/erp-crm-integrations",
  },
  {
    title: "WordPress Development",
    description:
      "Custom-engineered WordPress websites built with clean code, performance optimization, and hardened hosting.",
    linkText: "Explore WordPress",
    destination: "/services/web-design/wordpress",
  },
  {
    title: "Ecommerce Development",
    description:
      "High-traffic Shopify and WooCommerce stores supported by reliable caching, SSL, and uptime monitoring.",
    linkText: "Explore Ecommerce",
    destination: "/services/ecommerce-development",
  },
];

export const securityInfraFaqs: FAQItem[] = [
  {
    question: "Which cloud providers and hosting platforms do you manage?",
    answer:
      "We manage infrastructure across AWS, DigitalOcean, Cloudflare, Vercel, and dedicated Linux VPS environments—selecting the right setup based on your application architecture, traffic profile, and budget.",
  },
  {
    question: "Do we keep ownership of our cloud accounts and domains?",
    answer:
      "Yes. We provision and manage infrastructure inside accounts owned by your organization so you retain full administrative ownership of your servers, domains, DNS, and repositories.",
  },
  {
    question: "What does OS and server hardening include?",
    answer:
      "Hardening covers SSH key-only authentication, disabling unnecessary services and ports, host firewall configuration, least-privilege user permissions, fail2ban/rate limiting, and timely OS security patching.",
  },
  {
    question: "How do your automated backups and disaster recovery work?",
    answer:
      "We configure scheduled automated backups for databases and application files, store encrypted copies off-site with defined retention windows, and maintain documented restore procedures that are periodically tested.",
  },
  {
    question: "Do you provide 24/7 uptime monitoring and alerting?",
    answer:
      "Yes. We set up continuous HTTP/endpoint uptime checks, SSL certificate monitoring, and server resource alerts (CPU, memory, disk) so anomalies are flagged immediately.",
  },
  {
    question: "Can you take over maintenance for an existing website or web application?",
    answer:
      "Yes. We start with an infrastructure and security audit of your existing server, DNS, backups, and codebase, stabilize any immediate risks, and transition into a structured maintenance cadence.",
  },
];

export const securityInfraFinalCta = {
  eyebrow: "PROTECT YOUR STACK",
  h2: "Schedule an Infrastructure & Security Review",
  description:
    "Share your current hosting setup, tech stack, and reliability concerns. We will review your environment and outline a clear plan for hardening, backups, monitoring, and ongoing maintenance.",
};
