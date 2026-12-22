'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Icon from './icons'
import Reveal from './Reveal'
import Parallax from './Parallax'
import Dialog from './Dialog'
import { DashedLoop, DashedTrail, DotGrid } from './Decor'
import { getMedia } from './shared'

export default function Screens(block: any) {
  const [open, setOpen] = useState<number | null>(null)
  const shots = (block.screenshots || []).flatMap((shot: any) => {
    const media = getMedia(shot.image, (shot.title || block.sectionHeading || 'Screenshot').trim())
    return media ? [{ ...shot, media }] : []
  })
  if (!shots.length) return null

  const device = block.showDeviceFrame ? block.deviceType || 'laptop' : 'none'
  const zoomable = block.enableLightbox !== false
  const active = open === null ? null : shots[open]

  return (
    <section className="ed-screens" style={{ backgroundColor: block.backgroundColor || undefined }}>
      <Parallax className="ed-screens__trail" speed={-0.14} decorative>
        <DashedTrail />
      </Parallax>
      <Parallax className="ed-screens__loop" speed={0.16} decorative>
        <DashedLoop />
      </Parallax>

      <div className="ed-container">
        {(block.sectionHeading || block.sectionDescription) && (
          <Reveal className={`ed-head ed-head--${block.headingAlignment || 'center'}`}>
            {block.sectionHeading && <h2 className="ed-h ed-h--h1">{block.sectionHeading}</h2>}
            {block.sectionDescription && <p className="ed-head__text">{block.sectionDescription}</p>}
          </Reveal>
        )}

        <ul
          className={`ed-screens__grid ed-screens__grid--${device}`}
          style={{ '--cols': Number(block.columns) || 3 } as React.CSSProperties}
        >
          {shots.map((shot: any, i: number) => {
            const screen = (
              <>
                <span className="ed-device__screen">
                  <Image src={shot.media.url} alt={shot.media.alt} fill sizes="(min-width: 1024px) 480px, 90vw" />
                </span>
                {zoomable && (
                  <span className="ed-device__zoom">
                    <Icon name="ZoomIn" size={22} />
                  </span>
                )}
              </>
            )
            return (
              <li key={shot.id || i}>
                {i % 2 === 0 && (
                  <Parallax className="ed-screens__dots" speed={-0.16} decorative>
                    <DotGrid cols={6} rows={7} />
                  </Parallax>
                )}
                <Parallax speed={i % 2 ? -0.05 : 0.03}>
                  <Reveal delay={i * 130}>
                    {zoomable ? (
                      <button
                        type="button"
                        className={`ed-device ed-device--${device}`}
                        onClick={() => setOpen(i)}
                        aria-label={`Enlarge image: ${shot.media.alt}`}
                      >
                        {screen}
                      </button>
                    ) : (
                      <div className={`ed-device ed-device--${device}`}>{screen}</div>
                    )}
                    {(shot.title || shot.caption) && (
                      <div className="ed-screens__caption">
                        {shot.title && <h3>{shot.title}</h3>}
                        {shot.caption && <p>{shot.caption}</p>}
                      </div>
                    )}
                  </Reveal>
                </Parallax>
              </li>
            )
          })}
        </ul>
      </div>

      {active && (
        <Dialog label={active.media.alt} onClose={() => setOpen(null)} className="ed-dialog--image">
          <button type="button" className="ed-dialog__close" onClick={() => setOpen(null)} aria-label="Close">
            <Icon name="X" size={22} />
          </button>
          <Image
            src={active.media.url}
            alt={active.media.alt}
            width={active.media.width || 1200}
            height={active.media.height || 800}
          />
          {(active.title || active.caption) && (
            <p className="ed-dialog__caption">
              <strong>{active.title}</strong> {active.caption}
            </p>
          )}
        </Dialog>
      )}
    </section>
  )
}
