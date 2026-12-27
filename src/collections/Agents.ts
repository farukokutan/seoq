import type { CollectionConfig } from 'payload'

export const Agents: CollectionConfig = {
  slug: 'agents',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'category', 'badge', 'cadence', 'sortOrder'],
    group: 'Product',
  },
  access: {
    read: () => true,
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true },
    {
      name: 'category',
      type: 'select',
      required: true,
      defaultValue: 'search',
      options: [
        { label: 'Search & AI', value: 'search' },
        { label: 'Content', value: 'content' },
        { label: 'Social & Distribution', value: 'social' },
        { label: 'Technical', value: 'technical' },
      ],
    },
    { name: 'badge', type: 'text', required: true },
    { name: 'iconKey', type: 'text', required: true, admin: { description: 'Matches icon key (e.g. SEO, GEO, AEO, Writer, Coding, Reddit, X, LinkedIn, GitHub)' } },
    { name: 'description', type: 'textarea', required: true },
    {
      name: 'capabilities',
      type: 'array',
      required: true,
      minRows: 1,
      fields: [{ name: 'text', type: 'text', required: true }],
    },
    { name: 'cadence', type: 'text', defaultValue: 'Continuous' },
    { name: 'deliverable', type: 'text', defaultValue: 'Verified report' },
    { name: 'sortOrder', type: 'number', defaultValue: 0, admin: { position: 'sidebar' } },
  ],
}
