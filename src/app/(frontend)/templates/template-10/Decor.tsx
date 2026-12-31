import React from 'react'
import ScrollVar from './motion/ScrollVar'

/** Fine concentric rings behind an image. They open outwards with the scroll, or on load in a hero. */
export function Rings({ immediate = false }: { immediate?: boolean }) {
  const rings = [0, 1, 2].map((i) => <span key={i} style={{ '--i': i } as React.CSSProperties} />)
  return immediate ? (
    <div className="t10-rings t10-rings--load" aria-hidden="true">
      {rings}
    </div>
  ) : (
    <ScrollVar className="t10-rings" start="top 95%" end="center 45%" aria-hidden="true">
      {rings}
    </ScrollVar>
  )
}
