import { Suspense, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import { useReducedMotion } from '../../hooks/useReducedMotion'

interface ModelLoaderProps {
  url: string
  position?: [number, number, number]
  rotation?: [number, number, number]
  scale?: number | [number, number, number]
  autoRotate?: boolean
  floating?: boolean
  color?: string
}

/**
 * Component for loading and displaying GLTF/GLB models
 * Adapted from Threlte GLTF component patterns
 */
export const ModelLoader = ({
  url,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  autoRotate = false,
  floating = false,
  color,
}: ModelLoaderProps) => {
  const { scene } = useGLTF(url)
  const groupRef = useRef<THREE.Group>(null)
  const prefersReducedMotion = useReducedMotion()

  // Clone the scene to avoid issues with multiple instances
  const clonedScene = scene.clone()

  // Apply color override if provided
  if (color) {
    clonedScene.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        if (child.material instanceof THREE.MeshStandardMaterial) {
          child.material.color.set(color)
        }
      }
    })
  }

  useFrame((state) => {
    if (!groupRef.current || prefersReducedMotion) return

    const time = state.clock.elapsedTime

    if (autoRotate) {
      groupRef.current.rotation.y = time * 0.3
    }

    if (floating) {
      groupRef.current.position.y = position[1] + Math.sin(time * 0.5) * 0.3
    }
  })

  const scaleArray: [number, number, number] = Array.isArray(scale) 
    ? [scale[0], scale[1], scale[2]]
    : [scale, scale, scale]

  return (
    <group
      ref={groupRef}
      position={position}
      rotation={rotation}
      scale={scaleArray}
    >
      <primitive object={clonedScene} />
    </group>
  )
}

/**
 * Wrapper component with Suspense for async loading
 */
export const ModelLoaderWithSuspense = (props: ModelLoaderProps) => {
  return (
    <Suspense fallback={null}>
      <ModelLoader {...props} />
    </Suspense>
  )
}

