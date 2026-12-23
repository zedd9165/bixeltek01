'use client'
import { useMemo, type ReactNode } from 'react'
import type { PageData } from './data/types'
import { PageCtx } from './lib/context'
import { buildSchema } from './lib/schema'
import { DEFAULT_TEMPLATE, TEMPLATES, type SectionKey } from './templates/registry'
import './theme.css'

import Hero from './components/sections/Hero'
import TrustBar from './components/sections/TrustBar'
import ProjectRisks from './components/sections/ProjectRisks'
import AppFitSection from './components/sections/AppFitSection'
import AppTypesShowcase from './components/sections/AppTypesShowcase'
import DecisionSplit from './components/sections/DecisionSplit'
import BentoServices from './components/sections/BentoServices'
import RouteSelector from './components/sections/RouteSelector'
import EngagementModels from './components/sections/EngagementModels'
import PartnerChecklist from './components/sections/PartnerChecklist'
import StackedTriggers from './components/sections/StackedTriggers'
import ProcessTimeline from './components/sections/ProcessTimeline'
import CostTimelineSection from './components/sections/CostTimelineSection'
import LaunchChecklist from './components/sections/LaunchChecklist'
import WhyPillars from './components/sections/WhyPillars'
import ProofWall from './components/sections/ProofWall'
import ConnectedRail from './components/sections/ConnectedRail'
import FaqSplit from './components/sections/FaqSplit'
import FinalCta from './components/sections/FinalCta'

export interface CityServicePageProps {
  data: PageData
  /** Template id from templates/registry.ts */
  template?: string
  /** Open your BookingModal here. `source` = which CTA fired. */
  onBook: (source?: string) => void
  /** Your existing shared sections, e.g. { 'slot:logos': <ClientLogoMarquee/>, 'slot:techStack': <TechStack/> } */
  slots?: Partial<Record<SectionKey, ReactNode>>
  /** Show yellow PLACEHOLDER tags. Default: true outside production. */
  showPlaceholders?: boolean
}

export default function CityServicePage({ data, template = DEFAULT_TEMPLATE, onBook, slots = {}, showPlaceholders }: CityServicePageProps) {
  const t = TEMPLATES[template] ?? TEMPLATES[DEFAULT_TEMPLATE]
  const show = showPlaceholders ?? (typeof process !== 'undefined' ? process.env.NODE_ENV !== 'production' : true)
  const ctx = useMemo(() => ({ contact: data.contact, onBook, showPlaceholders: show }), [data.contact, onBook, show])
  const schema = useMemo(() => buildSchema(data), [data])

  const render = (k: SectionKey): ReactNode => {
    if (slots[k]) return slots[k]
    switch (k) {
      case 'hero': return <Hero data={data.hero} breadcrumb={data.breadcrumb} />
      case 'trust': return data.trust ? <TrustBar data={data.trust} /> : null
      case 'projectRisks': return data.projectRisks ? <ProjectRisks data={data.projectRisks} /> : null
      case 'appFit': return data.appFit ? <AppFitSection data={data.appFit} /> : null
      case 'appTypes': return data.appTypes ? <AppTypesShowcase data={data.appTypes} /> : null
      case 'decision': return data.decision ? <DecisionSplit data={data.decision} /> : null
      case 'services': return <BentoServices data={data.services} />
      case 'route': return <RouteSelector data={data.route} />
      case 'engagement': return data.engagement ? <EngagementModels data={data.engagement} /> : null
      case 'partnerChecklist': return data.partnerChecklist ? <PartnerChecklist data={data.partnerChecklist} /> : null
      case 'timing': return data.timing ? <StackedTriggers data={data.timing} /> : null
      case 'process': return <ProcessTimeline data={data.process} />
      case 'costTimeline': return data.costTimeline ? <CostTimelineSection data={data.costTimeline} /> : null
      case 'launch': return data.launch ? <LaunchChecklist data={data.launch} /> : null
      case 'why': return data.why ? <WhyPillars data={data.why} /> : null
      case 'proof': return <ProofWall data={data.proof} />
      case 'connected': return <ConnectedRail data={data.connected} />
      case 'faq': return <FaqSplit data={data.faq} />
      case 'finalCta': return <FinalCta data={data.finalCta} contact={data.contact} />
      default: return slots[k] ?? null
    }
  }

  const isSaudi = data.service.country === 'SA'
  const isCanada = data.service.country === 'CA'
  const themedSections = new Set<SectionKey>(['hero', 'why', 'launch'])

  return (
    <PageCtx.Provider value={ctx}>
      {schema.map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />)}
      <main className="bx-city-page bg-white font-poppins text-bx-ink antialiased">
        {t.order.map((k) => (
          <div
            key={k}
            data-sa-green={isSaudi && themedSections.has(k) ? 'true' : undefined}
            data-ca-red={isCanada && themedSections.has(k) ? 'true' : undefined}
          >
            {render(k)}
          </div>
        ))}
      </main>
    </PageCtx.Provider>
  )
}
