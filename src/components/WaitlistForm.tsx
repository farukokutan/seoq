'use client'

import React, { useState } from 'react'

export function WaitlistForm({
  type = 'waitlist',
  placeholder = 'Enter your work email...',
  buttonText = 'Join Waitlist',
  helperText,
  disabled = false,
  disabledText = 'Signups are currently paused. Check back soon.',
  align = 'center',
}: {
  type?: 'waitlist' | 'newsletter'
  placeholder?: string
  buttonText?: string
  helperText?: string
  disabled?: boolean
  disabledText?: string
  align?: 'center' | 'left'
}) {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [doneMsg, setDoneMsg] = useState<string | null>(null)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  if (disabled) {
    return (
      <div className="sq-paused-box" style={{ margin: align === 'left' ? '0' : '0 auto' }}>
        {disabledText}
      </div>
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg(null)
    if (!email.trim()) return
    setLoading(true)
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim(),
          type,
          source: typeof window !== 'undefined' ? window.location.pathname : '/',
        }),
      })
      const data = await res.json()
      if (!res.ok || !data?.ok) {
        throw new Error(data?.error || 'Could not save your email.')
      }
      setDoneMsg(data.message)
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ width: '100%' }}>
      <form
        className="sq-waitlist-form"
        style={{ margin: align === 'left' ? '0' : '0 auto' }}
        onSubmit={handleSubmit}
      >
        <input
          type="email"
          value={email}
          disabled={loading || Boolean(doneMsg)}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={placeholder}
          required
          aria-label="Work email"
        />
        <button
          type="submit"
          disabled={loading || Boolean(doneMsg)}
          className="sq-btn sq-btn-primary"
          style={doneMsg ? { background: '#27272a', color: '#ffffff' } : undefined}
        >
          <span>{doneMsg ? (type === 'newsletter' ? 'Subscribed' : 'Joined') : loading ? 'Saving...' : buttonText}</span>
          {!doneMsg && !loading && (
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          )}
        </button>
      </form>
      {helperText && !doneMsg && (
        <p className="sq-form-helper" style={{ textAlign: align }}>
          {helperText}
        </p>
      )}
      {doneMsg && (
        <div className="sq-waitlist-ok" style={{ display: 'block', margin: align === 'left' ? '0.75rem 0 0' : '0.75rem auto 0' }}>
          ✓ {doneMsg}
        </div>
      )}
      {errorMsg && (
        <div className="sq-waitlist-err" style={{ display: 'block', margin: align === 'left' ? '0.75rem 0 0' : '0.75rem auto 0' }}>
          {errorMsg}
        </div>
      )}
    </div>
  )
}
