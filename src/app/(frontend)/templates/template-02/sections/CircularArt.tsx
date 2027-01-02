import React from 'react'

/** An open file drawer, one circular lifted out of its folders. Drawn in the theme colours. */
export default function CircularArt() {
  return (
    <svg className="t2-art" viewBox="0 0 560 240" aria-hidden="true" focusable="false">
      <path className="is-deep" d="M70 240V70q0-12 12-12h86q8 0 12 7l7 13h291q12 0 12 12v150z" />
      <path className="is-tint" d="M62 240V104q0-12 12-12h250q8 0 12-7l6-10q4-7 12-7h92q12 0 12 12v160z" />
      <g className="t2-art__sheet">
        <rect className="is-paper" x="196" y="12" width="176" height="228" rx="14" />
        <circle className="is-accent" cx="226" cy="42" r="12" />
        <rect className="is-ink" x="248" y="37" width="96" height="10" rx="5" />
        <rect className="is-line" x="214" y="68" width="140" height="7" rx="3.5" />
        <rect className="is-line" x="214" y="84" width="140" height="7" rx="3.5" />
        <rect className="is-line" x="214" y="100" width="92" height="7" rx="3.5" />
      </g>
      <path className="is-accent" d="M54 240V134q0-12 12-12h34q8 0 12 7l5 9h377q12 0 12 12v90z" />
      <rect className="is-ink" x="30" y="160" width="500" height="100" rx="20" />
      <rect className="is-paper" x="62" y="182" width="104" height="36" rx="8" />
      <rect className="is-line" x="76" y="192" width="62" height="6" rx="3" />
      <rect className="is-line" x="76" y="204" width="40" height="6" rx="3" />
      <rect className="is-accent" x="226" y="192" width="108" height="16" rx="8" />
    </svg>
  )
}
