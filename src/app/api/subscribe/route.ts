import { NextResponse } from 'next/server'
import { getCms, getSiteSettings } from '@/lib/payload'

export const dynamic = 'force-dynamic'

const WAITLIST_OFFSET = 147
const MAX_BODY_BYTES = 4096
const rateBuckets = new Map<string, { start: number; count: number }>()

function isRateLimited(ip: string) {
  const now = Date.now()
  if (rateBuckets.size > 5000) {
    for (const [k, v] of rateBuckets) {
      if (now - v.start > 60_000) rateBuckets.delete(k)
    }
  }
  let b = rateBuckets.get(ip)
  if (!b || now - b.start > 60_000) {
    b = { start: now, count: 0 }
    rateBuckets.set(ip, b)
  }
  b.count++
  return b.count > 15
}

function isSameOrigin(req: Request): boolean {
  const origin = req.headers.get('origin')
  const host = req.headers.get('host')
  if (!origin) return true // non-browser curl/API calls without Origin header
  try {
    const originHost = new URL(origin).host
    if (host && originHost === host) return true
    const configured = process.env.NEXT_PUBLIC_SITE_URL
    if (configured && originHost === new URL(configured).host) return true
    return false
  } catch {
    return false
  }
}

export async function POST(req: Request) {
  // CSRF / cross-origin guard
  if (!isSameOrigin(req)) {
    return NextResponse.json({ ok: false, error: 'Cross-origin request denied.' }, { status: 403 })
  }

  // Enforce JSON Content-Type
  const contentType = req.headers.get('content-type') || ''
  if (!contentType.toLowerCase().includes('application/json')) {
    return NextResponse.json({ ok: false, error: 'Expected application/json.' }, { status: 415 })
  }

  // Rate limiting
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  if (isRateLimited(ip)) {
    return NextResponse.json({ ok: false, error: 'Too many requests. Please try again shortly.' }, { status: 429 })
  }

  // Payload size guard
  const contentLength = Number(req.headers.get('content-length') || 0)
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, error: 'Request too large.' }, { status: 413 })
  }

  let body: { email?: unknown; type?: unknown; source?: unknown }
  try {
    const raw = await req.text()
    if (raw.length > MAX_BODY_BYTES) {
      return NextResponse.json({ ok: false, error: 'Request too large.' }, { status: 413 })
    }
    body = JSON.parse(raw)
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON payload.' }, { status: 400 })
  }

  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : ''
  const type = body.type === 'newsletter' ? 'newsletter' : 'waitlist'
  const rawSource = typeof body.source === 'string' ? body.source : '/'
  const source = rawSource.startsWith('/') ? rawSource.replace(/[\r\n\t\0]/g, '').slice(0, 120) : '/'

  if (email.length < 5 || email.length > 254 || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/.test(email)) {
    return NextResponse.json({ ok: false, error: 'Please enter a valid email address.' }, { status: 400 })
  }

  const settings = await getSiteSettings()
  if (type === 'waitlist' && !settings.waitlistEnabled) {
    return NextResponse.json({ ok: false, error: settings.waitlistDisabledText }, { status: 403 })
  }
  if (type === 'newsletter' && !settings.newsletterEnabled) {
    return NextResponse.json({ ok: false, error: 'Newsletter signups are currently paused.' }, { status: 403 })
  }

  const payload = await getCms()
  const existing = await payload.find({
    collection: 'subscribers',
    where: { email: { equals: email } },
    limit: 1,
    overrideAccess: true,
  })

  if (existing.docs.length > 0) {
    const pos = existing.docs[0].position || WAITLIST_OFFSET + 1
    return NextResponse.json({
      ok: true,
      duplicate: true,
      position: pos,
      message:
        existing.docs[0].type === 'waitlist'
          ? `You're already on the waitlist. Your position: #${pos}.`
          : "You're already subscribed to seoq updates.",
    })
  }

  const total = await payload.count({ collection: 'subscribers', overrideAccess: true })
  const position = WAITLIST_OFFSET + total.totalDocs + 1

  await payload.create({
    collection: 'subscribers',
    overrideAccess: true,
    data: { email, type, source, position },
  })

  return NextResponse.json(
    {
      ok: true,
      duplicate: false,
      position,
      message:
        type === 'waitlist'
          ? `You're on the waitlist. Your position: #${position}. We'll reach out via email.`
          : "Subscribed. You'll receive the next seoq research issue.",
    },
    { status: 201 },
  )
}
