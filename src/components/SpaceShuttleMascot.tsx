'use client'

import React from 'react'

export function SpaceShuttleMascot({
  size = 'sm',
  withStars = false,
}: {
  size?: 'sm' | 'lg'
  withStars?: boolean
}) {
  const height = size === 'lg' ? 54 : 30
  const width = size === 'lg' ? 46 : 26
  const viewBox = withStars ? '-2 -1.5 17 19.5' : '-1 -1 15 18'

  return (
    <svg
      width={width}
      height={height}
      viewBox={viewBox}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden={size === 'sm'}
      role={size === 'lg' ? 'img' : undefined}
      aria-label={size === 'lg' ? 'seoq Space Shuttle Swarm Core' : undefined}
      shapeRendering="crispEdges"
      className="sq-shuttle-mascot"
      style={{ display: 'block', width: 'auto', height: `${height}px` }}
    >
      {withStars && (
        <>
          <rect x="-1" y="2" width="1" height="1" fill="currentColor" opacity="0.35">
            <animate attributeName="opacity" dur="2.6s" repeatCount="indefinite" values="0.15;0.85;0.2;0.15" />
          </rect>
          <rect x="13" y="4" width="1" height="1" fill="currentColor" opacity="0.5">
            <animate attributeName="opacity" dur="3.1s" repeatCount="indefinite" begin="0.8s" values="0.2;0.9;0.15;0.2" />
          </rect>
          <rect x="0" y="7" width="0.8" height="0.8" fill="currentColor" opacity="0.3">
            <animate attributeName="opacity" dur="2.2s" repeatCount="indefinite" begin="1.4s" values="0.1;0.65;0.1;0.1" />
          </rect>
        </>
      )}
      <g className="sq-shuttle-body">
        <path
          d="M6 0h1v1H6zM5 1h3v1H5zM4 2h5v1H4zM3 3h7v1H3zM3 4h1v4H3zM9 4h1v4H9zM3 8h7v1H3zM2 9h9v1H2zM1 10h2v1H1zM4 10h5v1H4zM10 10h2v1h-2zM0 11h2v1H0zM4 11h5v1H4zM11 11h2v1h-2zM0 12h1v1H0zM5 12h3v1H5zM12 12h1v1h-1z"
          fill="currentColor"
        />
        <rect x="5" y="5" width="1" height="2" fill="currentColor">
          <animate attributeName="height" dur="4.2s" repeatCount="indefinite" keyTimes="0;0.88;0.92;0.96;1" values="2;2;0.35;2;2" />
          <animate attributeName="y" dur="4.2s" repeatCount="indefinite" keyTimes="0;0.88;0.92;0.96;1" values="5;5;6;5;5" />
        </rect>
        <rect x="7" y="5" width="1" height="2" fill="currentColor">
          <animate attributeName="height" dur="4.2s" repeatCount="indefinite" keyTimes="0;0.88;0.92;0.96;1" values="2;2;0.35;2;2" />
          <animate attributeName="y" dur="4.2s" repeatCount="indefinite" keyTimes="0;0.88;0.92;0.96;1" values="5;5;6;5;5" />
        </rect>
        <rect x="5" y="13" width="1" height="1" fill="currentColor" opacity="0.75">
          <animate attributeName="opacity" dur="0.38s" repeatCount="indefinite" values="0.85;0.25;0.75;0.4;0.85" />
        </rect>
        <rect x="7" y="13" width="1" height="1" fill="currentColor" opacity="0.55">
          <animate attributeName="opacity" dur="0.34s" repeatCount="indefinite" values="0.35;0.85;0.3;0.8;0.35" />
        </rect>
        <rect x="6" y="13" width="1" height="2" fill="currentColor" opacity="0.9">
          <animate attributeName="height" dur="0.28s" repeatCount="indefinite" values="2;1.2;2.6;1.5;2" />
        </rect>
        {withStars && (
          <rect x="6" y="15.5" width="1" height="1" fill="currentColor" opacity="0">
            <animate attributeName="y" dur="0.75s" repeatCount="indefinite" values="14.5;17.2" />
            <animate attributeName="opacity" dur="0.75s" repeatCount="indefinite" values="0.75;0" />
          </rect>
        )}
      </g>
    </svg>
  )
}
