import type { CollectionConfig } from 'payload'

export const PricingPlans: CollectionConfig = {
  slug: 'pricing-plans',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'badge', 'monthlyPrice', 'annualPrice', 'ctaLabel', 'featured'],
    group: 'Product',
  },
  access: {
    read: () => true,
  },
  fields: [
    { name: 'badge', type: 'text', required: true },
    { name: 'secondaryBadge', type: 'text', defaultValue: '' },
    { name: 'name', type: 'text', required: true },
    { name: 'description', type: 'textarea', required: true },
    { name: 'monthlyPrice', type: 'text', required: true, admin: { description: 'Display text, e.g. $49' } },
    { name: 'annualPrice', type: 'text', required: true, admin: { description: 'Display text, e.g. $39' } },
    { name: 'ctaLabel', type: 'text', defaultValue: 'Coming Soon', admin: { description: 'Payments are disabled — keep as Coming Soon or similar label.' } },
    { name: 'featured', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar' } },
    {
      name: 'features',
      type: 'array',
      required: true,
      fields: [{ name: 'text', type: 'text', required: true }],
    },
    { name: 'sortOrder', type: 'number', defaultValue: 0, admin: { position: 'sidebar' } },
  ],
}
