import { NextResponse } from 'next/server'
import { getCms } from '@/lib/payload'

export const dynamic = 'force-dynamic'

function csvCell(v: unknown) {
  let s = String(v ?? '')
  // Neutralize CSV formula injection (Excel / Google Sheets)
  if (/^[=+\-@\t\r]/.test(s)) {
    s = "'" + s
  }
  return /[",\r\n]/.test(s) ? `"${s.replaceAll('"', '""')}"` : s
}

export async function GET(req: Request) {
  const payload = await getCms()
  const { user } = await payload.auth({ headers: req.headers })
  if (!user) {
    return NextResponse.json({ error: 'Admin login required. Sign in at /admin first.' }, { status: 401 })
  }

  const res = await payload.find({
    collection: 'subscribers',
    sort: '-createdAt',
    limit: 10000,
    overrideAccess: true,
  })

  const header = 'email,type,source,position,createdAt'
  const rows = res.docs.map((r) =>
    [csvCell(r.email), csvCell(r.type), csvCell(r.source), csvCell(r.position), csvCell(r.createdAt)].join(','),
  )
  const csv = [header, ...rows].join('\r\n') + '\r\n'

  return new NextResponse(csv, {
    status: 200,
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': 'attachment; filename="seoq-subscribers.csv"',
      'Cache-Control': 'no-store',
    },
  })
}
