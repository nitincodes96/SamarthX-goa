import React from 'react'
import Image from 'next/image'
import type { MediaInfo } from '../../shared/media'
import { ParallaxMedia } from '../motion/Parallax'

/** A band of brand colour laid over a slowly moving photo; the plain colour when there is no photo. */
export default function PhotoBand({
  photo,
  as: Tag = 'section',
  className = '',
  children,
}: {
  photo?: MediaInfo | null
  as?: 'section' | 'header'
  className?: string
  children: React.ReactNode
}) {
  return (
    <Tag className={`t9-ink t9-photoband ${className}`}>
      {photo && (
        <div className="t9-photoband__media" aria-hidden="true">
          <ParallaxMedia amount={12}>
            <Image src={photo.url} alt="" fill sizes="100vw" className="t9-cover" />
          </ParallaxMedia>
        </div>
      )}
      {children}
    </Tag>
  )
}
