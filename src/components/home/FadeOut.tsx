import { ReactNode } from 'react'
import * as THREE from 'three'

interface FadeOutProps {
  progress: number
  from: number
  to: number
  children: ReactNode
}

/**
 * FadeOut component - fades out content based on scroll progress
 * Similar to Threlte's FadeOut component
 */
export const FadeOut = ({ progress, from, to, children }: FadeOutProps) => {
  const opacity = THREE.MathUtils.clamp(
    THREE.MathUtils.mapLinear(progress, from, to, 1, 0),
    0,
    1
  )

  return (
    <div style={{ opacity, pointerEvents: opacity > 0 ? 'auto' : 'none' }}>
      {opacity > 0 && children}
    </div>
  )
}

