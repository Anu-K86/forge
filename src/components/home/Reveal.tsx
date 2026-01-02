import { ReactNode } from 'react'
import * as THREE from 'three'

interface RevealProps {
  progress: number
  from: number
  to: number
  children: ReactNode
}

/**
 * Reveal component - shows content based on scroll progress
 * Similar to Threlte's Reveal component
 */
export const Reveal = ({ progress, from, to, children }: RevealProps) => {
  const opacity = THREE.MathUtils.clamp(
    THREE.MathUtils.mapLinear(progress, from, to, 0, 1),
    0,
    1
  )

  return (
    <div style={{ opacity, pointerEvents: opacity > 0 ? 'auto' : 'none' }}>
      {opacity > 0 && children}
    </div>
  )
}

