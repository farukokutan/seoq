import path from 'node:path'
import type { CollectionConfig } from 'payload'

const mediaDir = path.resolve(process.env.MEDIA_DIR || './data/media')

export const Media: CollectionConfig = {
  slug: 'media',
  admin: {
    group: 'Content',
  },
  access: {
    read: () => true,
  },
  upload: {
    staticDir: mediaDir,
    mimeTypes: ['image/*'],
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
    },
  ],
}
