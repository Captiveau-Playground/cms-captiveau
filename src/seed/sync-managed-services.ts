/**
 * Syncs the managed (per-month) services into the CMS.
 *
 * Used by the full seed (`seed-cms.ts`) and by the standalone
 * `apply-managed-services.ts` script, so a pricing refresh never requires
 * re-seeding projects/articles.
 *
 * Behaviour:
 *   - deletes retired managed services (self-hosted Mail Server)
 *   - upserts Web & Infra Management, Google Workspace, Microsoft 365
 *   - adds a 301 from the retired URL to the replacement service
 */
import type { Payload } from 'payload'
import { managedServices, managedOrderBase, providerPlanToCmsPlan } from '../lib/managed-services'
import { textToLexical } from './text-to-lexical'

export const retiredManagedSlugs = ['mail-server']

/** Where old links for a retired managed service should land. */
export const retiredManagedRedirects = [
  { from: '/services/mail-server', to: '/services/google-workspace', statusCode: '301' as const },
]

function planData(plan: ReturnType<typeof providerPlanToCmsPlan>) {
  return {
    name: plan.name,
    price: plan.price,
    description: plan.description,
    ctaText: plan.ctaText,
    features: plan.features.map((feature) => ({ feature })),
  }
}

function serviceData(service: (typeof managedServices)[number], index: number) {
  return {
    title: service.title,
    slug: service.slug,
    category: 'managed' as const,
    subtitle: service.subtitle,
    description: service.description,
    icon: service.icon,
    introduction: textToLexical(service.description),
    keyBenefits: service.benefits.map((benefit) => ({ ...benefit })),
    process: service.steps.map((step, i) => ({
      step: i + 1,
      title: step.title,
      description: step.description,
      icon: step.icon,
    })),
    usp: service.highlights.map((title) => ({ title })),
    pricingPlans: {
      basic: planData(providerPlanToCmsPlan(service.pricing.basic)),
      bestDeal: planData(providerPlanToCmsPlan(service.pricing.bestDeal)),
      enterprise: planData(providerPlanToCmsPlan(service.pricing.enterprise)),
    },
    technologies: service.technologies.map((name) => ({ name })),
    order: managedOrderBase + index,
  }
}

export async function syncManagedServices(payload: Payload) {
  const removed: string[] = []
  for (const slug of retiredManagedSlugs) {
    const stale = await payload.find({
      collection: 'services',
      where: { slug: { equals: slug } },
      limit: 10,
      depth: 0,
    })
    for (const doc of stale.docs) {
      await payload.delete({ collection: 'services', id: doc.id })
      removed.push(slug)
    }
  }

  const created: string[] = []
  const updated: string[] = []
  for (let i = 0; i < managedServices.length; i++) {
    const service = managedServices[i]
    const data = serviceData(service, i)
    const existing = await payload.find({
      collection: 'services',
      where: { slug: { equals: service.slug } },
      limit: 1,
      depth: 0,
    })
    if (existing.docs.length > 0) {
      await payload.update({ collection: 'services', id: existing.docs[0].id, data })
      updated.push(service.slug)
    } else {
      await payload.create({ collection: 'services', data })
      created.push(service.slug)
    }
  }

  const redirects: string[] = []
  for (const r of retiredManagedRedirects) {
    const exists = await payload.find({
      collection: 'redirects',
      where: { from: { equals: r.from } },
      limit: 1,
      depth: 0,
    })
    if (exists.docs.length === 0) {
      await payload.create({ collection: 'redirects', data: r })
      redirects.push(`${r.from} → ${r.to}`)
    }
  }

  return { created, updated, removed, redirects }
}
