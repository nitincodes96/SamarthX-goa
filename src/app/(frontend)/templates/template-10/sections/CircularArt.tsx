import React from 'react'
import ScrollVar from '../motion/ScrollVar'

/** A sealed circular rising out of its envelope, between office files and a rubber stamp. Drawn in the theme colours. */
export default function CircularArt() {
  return (
    <ScrollVar className="t10-art" start="top top" end="bottom top" aria-hidden="true">
      <svg viewBox="0 0 560 300" focusable="false">
        <circle className="t10-art__halo" cx="280" cy="172" r="160" />

        <g className="t10-art__files">
          <rect className="is-primary" x="36" y="142" width="36" height="158" rx="5" />
          <rect className="is-paper" x="45" y="160" width="18" height="38" rx="3" />
          <circle className="is-tint" cx="54" cy="272" r="6" />
          <rect className="is-accent" x="76" y="170" width="30" height="130" rx="5" />
          <rect className="is-paper" x="84" y="186" width="14" height="30" rx="3" />
          <rect className="is-paper" x="110" y="154" width="34" height="146" rx="5" />
          <rect className="is-primary" x="118" y="172" width="18" height="36" rx="3" />
          <circle className="is-tint" cx="127" cy="272" r="6" />
        </g>

        <path className="is-deep" d="M172 158 272 88q8-6 16 0l100 70z" />
        <g className="t10-art__sheet">
          <rect className="is-paper" x="196" y="22" width="168" height="250" rx="8" />
          <circle className="is-accent" cx="280" cy="48" r="11" />
          <rect className="is-primary" x="232" y="70" width="96" height="8" rx="4" />
          <rect className="is-line" x="216" y="94" width="128" height="6" rx="3" />
          <rect className="is-line" x="216" y="110" width="128" height="6" rx="3" />
          <rect className="is-line" x="216" y="126" width="84" height="6" rx="3" />
          <rect className="is-line" x="216" y="142" width="66" height="6" rx="3" />
          <g className="t10-art__seal">
            <path className="is-deep" d="m317 154-5 27 11-6 11 6-5-27z" />
            <circle className="is-accent" cx="323" cy="147" r="17" />
            <path className="t10-art__tick" d="m315 147 6 6 10-11" />
          </g>
        </g>
        <path className="is-primary" d="M170 162q0-8 7-3l96 68q7 5 14 0l96-68q7-5 7 3v130q0 8-8 8H178q-8 0-8-8z" />
        <path className="t10-art__fold" d="m174 296 78-84m134 84-78-84" />

        <g className="t10-art__stamp">
          <circle className="is-accent" cx="470" cy="190" r="19" />
          <path className="is-accent" d="M462 204h16l5 46h-26z" />
          <rect className="is-primary" x="430" y="248" width="80" height="22" rx="6" />
          <rect className="is-deep" x="436" y="270" width="68" height="7" rx="2" />
        </g>
        <rect className="is-paper" x="416" y="278" width="108" height="11" rx="3" />
        <rect className="is-line" x="422" y="289" width="108" height="11" rx="3" />
      </svg>
    </ScrollVar>
  )
}
