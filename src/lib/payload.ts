import config from '@payload-config'
import { getPayload } from 'payload'

export async function getCms() {
  return getPayload({ config })
}

export async function getSiteSettings() {
  const payload = await getCms()
  const settings = await payload.findGlobal({ slug: 'site-settings' })
  return {
    waitlistEnabled: settings?.waitlistEnabled ?? true,
    newsletterEnabled: settings?.newsletterEnabled ?? true,
    announcementEnabled: settings?.announcementEnabled ?? false,
    announcementText: settings?.announcementText || 'New — Autonomous Search Swarm 2.0 is open for early access.',
    announcementLink: settings?.announcementLink || '/agents',
    showEngineGrid: settings?.showEngineGrid ?? true,
    brandName: settings?.brandName || 'seoq',
    heroTitle: settings?.heroTitle || 'From Query to Quality. The Autonomous Search & Intelligence Engine.',
    heroSubtitle:
      settings?.heroSubtitle ||
      'seoq interconnects high-density semantic vector embeddings (Core), zero-result conversational search (Search), and hallucination-free editorial orchestration (Studio) into a unified cognitive platform.',
    swarmBadgeText: settings?.swarmBadgeText || 'New — Autonomous Search Swarm 2.0',
    enginesLabel:
      settings?.enginesLabel || 'Autonomous Search & Intelligence Engines • 35+ Channels & Agents Running 24/7',
    waitlistPlaceholder: settings?.waitlistPlaceholder || 'Enter your work email...',
    waitlistButtonText: settings?.waitlistButtonText || 'Join Waitlist',
    waitlistHelperText: settings?.waitlistHelperText || 'Waitlist spots are granted in order • No credit card required',
    waitlistDisabledText: settings?.waitlistDisabledText || 'Waitlist signups are currently paused. Check back soon.',
    pricingNoticeText:
      settings?.pricingNoticeText || 'No payments required — plans are preview-only and marked Coming Soon.',
    footerCopyright: settings?.footerCopyright || '© 2026 seoq.net. All rights reserved.',
    showAgentsNav: settings?.showAgentsNav ?? true,
    showIntegrationsNav: settings?.showIntegrationsNav ?? true,
    showBlogNav: settings?.showBlogNav ?? true,
    showPricingNav: settings?.showPricingNav ?? true,
  }
}
