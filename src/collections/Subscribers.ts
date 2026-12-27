import type { CollectionConfig } from 'payload'

export const Subscribers: CollectionConfig = {
  slug: 'subscribers',
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['email', 'type', 'position', 'source', 'createdAt'],
    group: 'Audience',
    description: 'Emails collected in the background from Waitlist and Newsletter forms. Download CSV at /api/subscribers/export.',
  },
  access: {
    read: ({ req }) => Boolean(req.user),
    create: ({ req }) => Boolean(req.user), // Public signups go through validated /api/subscribe
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    { name: 'email', type: 'email', required: true, unique: true, index: true },
    {
      name: 'type',
      type: 'select',
      required: true,
      defaultValue: 'waitlist',
      options: [
        { label: 'Waitlist', value: 'waitlist' },
        { label: 'Newsletter', value: 'newsletter' },
      ],
    },
    { name: 'source', type: 'text', defaultValue: '/' },
    { name: 'position', type: 'number', defaultValue: 148 },
    { name: 'notes', type: 'textarea' },
  ],
}
