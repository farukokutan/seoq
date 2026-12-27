import path from 'node:path'
import fs from 'node:fs'
import { fileURLToPath } from 'node:url'
import { buildConfig } from 'payload'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Posts } from './collections/Posts'
import { Agents } from './collections/Agents'
import { Integrations } from './collections/Integrations'
import { PricingPlans } from './collections/PricingPlans'
import { Subscribers } from './collections/Subscribers'
import { SiteSettings } from './globals/SiteSettings'
import { seedIfEmpty } from './seed'
import { migrations } from './migrations'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

// Ensure SQLite directory exists before connecting
const dbUri = process.env.DATABASE_URI || `file:${path.resolve(dirname, '../data/seoq.db')}`
if (dbUri.startsWith('file:')) {
  const filePath = dbUri.slice(5)
  const dir = path.dirname(path.resolve(filePath))
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
}

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://seoq.net').replace(/\/$/, '')
const trustedOrigins = [
  siteUrl,
  'http://127.0.0.1:3000',
  'http://localhost:3000',
]

export default buildConfig({
  cors: trustedOrigins,
  csrf: trustedOrigins,
  admin: {
    user: Users.slug,
    meta: {
      titleSuffix: ' — seoq Admin',
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Posts, Agents, Integrations, PricingPlans, Subscribers, Media, Users],
  globals: [SiteSettings],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || 'dev-only-change-in-coolify-seoq-secret-key-2026',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: sqliteAdapter({
    client: {
      url: dbUri,
    },
    prodMigrations: migrations,
  }),
  onInit: async (payload) => {
    try {
      await seedIfEmpty(payload)
    } catch (err) {
      payload.logger.warn({ err }, 'Initial seed skipped or failed')
    }
  },
})
