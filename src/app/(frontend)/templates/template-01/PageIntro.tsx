import React from 'react'
import Link from 'next/link'
import Elevation from './Elevation'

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
      <Elevation className="ed-intro__art" />
      <div className="ed-container ed-in">
        {breadcrumb}
        <h1 className="ed-h ed-h--hero">{name}</h1>
      </div>
    </div>
  )
}
