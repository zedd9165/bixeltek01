"use client";

import React, { useState } from "react";
import CityServicePage from "@/mobile-app-development/CityServicePage";
import type { PageData } from "@/mobile-app-development/data/types";
import GrowthAuditModal from "@/components/Home2/GrowthAuditModal";
import ClientPartners from "@/country-page/sections/ClientPartners";
import {
  ServiceRelatedServices,
  ServiceFAQ,
  ServiceFinalCTA,
} from "@/components/services/common";
import type { TechStackItem } from "@/components/services/common/ServiceFinalCTA";
import { SiFlutter, SiReact, SiKotlin, SiSwift, SiFirebase } from "react-icons/si";
import { Workflow } from "lucide-react";

interface CityServiceClientPageProps {
  data: PageData;
  template?: string;
}

const mobileAppFinalCtaTools: TechStackItem[] = [
  {
    name: "Android App Development",
    category: "Native & Kotlin",
    description:
      "Play Store-ready Android builds engineered for reliability, background services, and real-world device coverage.",
    icon: <SiKotlin className="w-5 h-5 text-white" />,
  },
  {
    name: "iOS App Development",
    category: "Native & Swift",
    description:
      "App Store-compliant iPhone applications built around Apple review guidelines, privacy rules, and smooth UX.",
    icon: <SiSwift className="w-5 h-5 text-white" />,
  },
  {
    name: "Flutter Cross-Platform",
    category: "Single Codebase",
    description:
      "Fast Android and iOS delivery from one shared codebase when speed to market and unified UI matter.",
    icon: <SiFlutter className="w-5 h-5 text-white" />,
  },
  {
    name: "React Native",
    category: "Cross-Platform",
    description:
      "Cross-platform mobile apps that integrate cleanly with existing JavaScript/TypeScript web teams and APIs.",
    icon: <SiReact className="w-5 h-5 text-white" />,
  },
  {
    name: "APIs, Auth & Cloud Sync",
    category: "Backend & Firebase",
    description:
      "Push notifications, OTP/auth flows, payment gateways, and real-time sync wired to your backend systems.",
    icon: <SiFirebase className="w-5 h-5 text-white" />,
  },
  {
    name: "Store Launch & Automation",
    category: "Release & CRM",
    description:
      "Closed testing, store compliance, crash telemetry, and CRM lead workflows from day one.",
    icon: <Workflow className="w-5 h-5 text-white" />,
  },
];

export default function CityServiceClientPage({
  data,
  template = "consult-build",
}: CityServiceClientPageProps) {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <>
      <CityServicePage
        data={data}
        template={template}
        onBook={() => setIsBookingOpen(true)}
        slots={{
          "slot:logos": <ClientPartners />,
          connected: (
            <ServiceRelatedServices
              id="related-services"
              eyebrow={data.connected.eyebrow.label}
              h2={data.connected.title}
              intro={data.connected.intro ?? ""}
              cards={data.connected.cards ?? []}
              gridCols={3}
            />
          ),
          faq: (
            <ServiceFAQ
              id="faqs"
              eyebrow={data.faq.eyebrow.label}
              h2={data.faq.title}
              faqs={data.faq.items.map((item) => ({
                question: item.q,
                answer: item.a,
              }))}
            />
          ),
          finalCta: (
            <ServiceFinalCTA
              id="plan-project"
              eyebrow={data.finalCta.eyebrow.label}
              h2={data.finalCta.title}
              intro={data.finalCta.body}
              supportingCopy="Start with the first release, target platforms, and integrations — we scope the build around your business goal."
              sectionSubtitle="Mobile App & Delivery Stack"
              tools={mobileAppFinalCtaTools}
            />
          ),
        }}
      />
      <GrowthAuditModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
      />
    </>
  );
}
