import { useRef, useState } from 'react'
import { useFrame, ThreeEvent } from '@react-three/fiber'
import * as THREE from 'three'
import { useReducedMotion } from '../../hooks/useReducedMotion'

interface FloatingObjectProps {
  position: [number, number, number]
  geometry: THREE.BufferGeometry
  color?: string
  scale?: number
}

/**
 * Floating animated object - adapted from Threlte Float component
 * Creates smooth floating and rotation animations
 */
export const FloatingObject = ({
  position,
  geometry,
  color = '#fbdb6b',
  scale: initialScale = 1,
}: FloatingObjectProps) => {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovering, setHovering] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  // Spring-like scale animation
  const targetScale = hovering ? 1.1 : initialScale
  const currentScale = useRef(initialScale)

  useFrame((state) => {
    if (!meshRef.current || prefersReducedMotion) return

    const time = state.clock.elapsedTime

    // Floating animation
    meshRef.current.position.y = position[1] + Math.sin(time * 0.5) * 0.3

    // Rotation animation
    meshRef.current.rotation.x = Math.sin(time * 0.3) * 0.1
    meshRef.current.rotation.y = time * 0.2
    meshRef.current.rotation.z = Math.cos(time * 0.4) * 0.05

    // Smooth scale interpolation
    currentScale.current += (targetScale - currentScale.current) * 0.1
    meshRef.current.scale.setScalar(currentScale.current)
  })

  const handlePointerEnter = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation()
    setHovering(true)
  }

  const handlePointerLeave = () => {
    setHovering(false)
  }

  return (
    <mesh
      ref={meshRef}
      position={position}
      geometry={geometry}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
    >
      <meshStandardMaterial
        color={hovering ? '#ffe89a' : color}
        metalness={0.9}
        roughness={0.1}
        emissive={color}
        emissiveIntensity={hovering ? 0.3 : 0.2}
        transparent
        opacity={0.8}
      />
    </mesh>
  )
}

