import React from 'react'
import Link from 'next/link'
import Parallax from './Parallax'
import { DashedLoop, DashedTrail, DotGrid, Wedge } from './Decor'

/** Page title area. `compact` leaves the h1 to a page that opens with its own hero. */
export default function PageIntro({ title, compact = false }: { title: string; compact?: boolean }) {
  const name = title.trim()
  const breadcrumb = (
    <nav className="ed-crumbs" aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{name}</span>
    </nav>
  )

  if (compact) {
    return (
      <div className="ed-intro--compact">
        <div className="ed-container">{breadcrumb}</div>
      </div>
    )
  }

  return (
    <div className="ed-intro">
      <Parallax className="ed-intro__trail" speed={-0.2} fromTop decorative>
        <DashedTrail className="ed-in ed-in--left" />
      </Parallax>
      <Parallax className="ed-intro__loop" speed={0.22} fromTop decorative>
        <DashedLoop className="ed-in ed-in--corner" />
      </Parallax>
      <Parallax className="ed-intro__dots" speed={-0.1} fromTop decorative>
        <DotGrid cols={6} rows={4} />
      </Parallax>
      <Parallax className="ed-intro__wedge" speed={0.3} rotate={16} fromTop decorative>
        <Wedge className="ed-in ed-in--corner" />
      </Parallax>
      <div className="ed-container ed-in ed-in--up">
        {breadcrumb}
        <h1 className="ed-h ed-h--hero">{name}</h1>
      </div>
    </div>
  )
}
