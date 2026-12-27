import type { CollectionConfig } from 'payload'

export const Integrations: CollectionConfig = {
  slug: 'integrations',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'category', 'status', 'showOnHome', 'sortOrder'],
    group: 'Product',
  },
  access: {
    read: () => true,
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    {
      name: 'category',
      type: 'select',
      required: true,
      defaultValue: 'search',
      options: [
        { label: 'AI Model', value: 'ai' },
        { label: 'Search', value: 'search' },
        { label: 'Social & Content', value: 'social' },
        { label: 'CMS & Analytics', value: 'cms' },
        { label: 'Developer', value: 'dev' },
      ],
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'Live',
      options: [
        { label: 'Live', value: 'Live' },
        { label: 'Beta', value: 'Beta' },
        { label: 'Coming Soon', value: 'Soon' },
      ],
    },
    { name: 'iconKey', type: 'text', required: true },
    { name: 'description', type: 'textarea', required: true },
    { name: 'showOnHome', type: 'checkbox', defaultValue: true, admin: { position: 'sidebar' } },
    { name: 'sortOrder', type: 'number', defaultValue: 0, admin: { position: 'sidebar' } },
  ],
}
