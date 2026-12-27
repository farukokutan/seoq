import React from 'react'
import { getCms, getSiteSettings } from '@/lib/payload'
import { getIconSvg } from '@/lib/icons'
import { OrbitSwarm } from '@/components/OrbitSwarm'
import { WaitlistForm } from '@/components/WaitlistForm'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const [settings, payload] = await Promise.all([getSiteSettings(), getCms()])
  const integrationsRes = await payload.find({
    collection: 'integrations',
    where: { showOnHome: { equals: true } },
    sort: 'sortOrder',
    limit: 60,
  })

  return (
    <div className="sq-home-hero">
      <OrbitSwarm initialBadge={settings.swarmBadgeText} />

      <h1 className="hero-title">
        From <span className="serif-accent">Query</span> to <span className="serif-accent">Quality.</span>
        <span className="hero-subtitle">
          The Autonomous Search &amp;<br />
          Intelligence Engine.
        </span>
      </h1>

      <p className="sq-lead" style={{ maxWidth: '42rem', marginBottom: '1.85rem' }}>
        {settings.heroSubtitle}
      </p>

      <div id="waitlist" style={{ width: '100%', maxWidth: '34rem', margin: '0 auto' }}>
        <WaitlistForm
          type="waitlist"
          placeholder={settings.waitlistPlaceholder}
          buttonText={settings.waitlistButtonText}
          helperText={settings.waitlistHelperText}
          disabled={!settings.waitlistEnabled}
          disabledText={settings.waitlistDisabledText}
        />
      </div>

      {settings.showEngineGrid && integrationsRes.docs.length > 0 && (
        <section className="sq-engine-grid-wrap">
          <p className="sq-engine-label">{settings.enginesLabel}</p>
          <div className="sq-engine-grid">
            {integrationsRes.docs.map((item) => (
              <div key={item.id} className="sq-engine-item">
                <div
                  className="sq-engine-box"
                  dangerouslySetInnerHTML={{ __html: getIconSvg(item.iconKey) }}
                />
                <span className="sq-engine-name">{item.name}</span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
