import type { GlobalConfig } from 'payload'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site Settings',
  admin: {
    group: 'System',
    description: 'Toggle Newsletter, Waitlist, Announcement Bar, Navigation Links, and Hero copy with zero code changes.',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Feature Toggles',
          fields: [
            {
              name: 'waitlistEnabled',
              label: 'Waitlist Signup Enabled',
              type: 'checkbox',
              defaultValue: true,
              admin: { description: 'Turn the home-page waitlist form & header button ON/OFF.' },
            },
            {
              name: 'newsletterEnabled',
              label: 'Newsletter Signup Enabled',
              type: 'checkbox',
              defaultValue: true,
              admin: { description: 'Turn the blog & article newsletter subscription boxes ON/OFF.' },
            },
            {
              name: 'announcementEnabled',
              label: 'Top Announcement Bar Enabled',
              type: 'checkbox',
              defaultValue: false,
            },
            {
              name: 'announcementText',
              label: 'Announcement Bar Text',
              type: 'text',
              defaultValue: 'New — Autonomous Search Swarm 2.0 is open for early access.',
            },
            {
              name: 'announcementLink',
              label: 'Announcement Bar Link',
              type: 'text',
              defaultValue: '/agents',
            },
            {
              name: 'showEngineGrid',
              label: 'Show Channel Icons Grid on Home',
              type: 'checkbox',
              defaultValue: true,
            },
          ],
        },
        {
          label: 'Hero & Copy',
          fields: [
            { name: 'brandName', type: 'text', defaultValue: 'seoq' },
            {
              name: 'heroTitle',
              type: 'text',
              defaultValue: 'From Query to Quality. The Autonomous Search & Intelligence Engine.',
            },
            {
              name: 'heroSubtitle',
              type: 'textarea',
              defaultValue:
                'seoq interconnects high-density semantic vector embeddings (Core), zero-result conversational search (Search), and hallucination-free editorial orchestration (Studio) into a unified cognitive platform.',
            },
            {
              name: 'swarmBadgeText',
              type: 'text',
              defaultValue: 'New — Autonomous Search Swarm 2.0',
            },
            {
              name: 'enginesLabel',
              type: 'text',
              defaultValue: 'Autonomous Search & Intelligence Engines • 35+ Channels & Agents Running 24/7',
            },
            {
              name: 'waitlistPlaceholder',
              type: 'text',
              defaultValue: 'Enter your work email...',
            },
            {
              name: 'waitlistButtonText',
              type: 'text',
              defaultValue: 'Join Waitlist',
            },
            {
              name: 'waitlistHelperText',
              type: 'text',
              defaultValue: 'Waitlist spots are granted in order • No credit card required',
            },
            {
              name: 'waitlistDisabledText',
              type: 'text',
              defaultValue: 'Waitlist signups are currently paused. Check back soon.',
            },
            {
              name: 'pricingNoticeText',
              type: 'text',
              defaultValue: 'No payments required — plans are preview-only and marked Coming Soon.',
            },
            {
              name: 'footerCopyright',
              type: 'text',
              defaultValue: '© 2026 seoq.net. All rights reserved.',
            },
          ],
        },
        {
          label: 'Navigation',
          fields: [
            { name: 'showAgentsNav', type: 'checkbox', defaultValue: true },
            { name: 'showIntegrationsNav', type: 'checkbox', defaultValue: true },
            { name: 'showBlogNav', type: 'checkbox', defaultValue: true },
            { name: 'showPricingNav', type: 'checkbox', defaultValue: true },
          ],
        },
      ],
    },
  ],
}
