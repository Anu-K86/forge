import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/**
 * Stars field component - adapted from Threlte Stars
 * Creates a beautiful starfield background
 */
export const ThrelteStars = () => {
  const starsRef = useRef<THREE.Points>(null)

  // Create stars geometry
  const starsGeometry = new THREE.BufferGeometry()
  const starsMaterial = new THREE.PointsMaterial({
    color: '#fbdb6b',
    size: 0.5,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.8,
  })

  const starsVertices: number[] = []
  const starsCount = 5000

  for (let i = 0; i < starsCount; i++) {
    const x = (Math.random() - 0.5) * 2000
    const y = (Math.random() - 0.5) * 2000
    const z = (Math.random() - 0.5) * 2000
    starsVertices.push(x, y, z)
  }

  starsGeometry.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(starsVertices, 3)
  )

  useFrame((state) => {
    if (starsRef.current) {
      // Slow rotation for depth effect
      starsRef.current.rotation.y = state.clock.elapsedTime * 0.01
    }
  })

  return (
    <points
      ref={starsRef}
      geometry={starsGeometry}
      material={starsMaterial}
    />
  )
}

