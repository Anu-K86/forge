import { Suspense, useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF, useAnimations } from '@react-three/drei'
import * as THREE from 'three'
import { useReducedMotion } from '../../hooks/useReducedMotion'

interface AnimatedModelProps {
  url: string
  position?: [number, number, number]
  rotation?: [number, number, number]
  scale?: number | [number, number, number]
  animationName?: string
  autoPlay?: boolean
  loop?: boolean
  floating?: boolean
  color?: string
}

/**
 * Component for loading and animating GLTF/GLB models with built-in animations
 * Adapted from Threlte useGltfAnimations patterns
 */
export const AnimatedModel = ({
  url,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  animationName,
  autoPlay = true,
  loop = true,
  floating = false,
  color,
}: AnimatedModelProps) => {
  const groupRef = useRef<THREE.Group>(null)
  const { scene, animations } = useGLTF(url)
  const { actions, mixer } = useAnimations(animations, groupRef)
  const prefersReducedMotion = useReducedMotion()

  // Clone the scene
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

  // Play animation
  useEffect(() => {
    if (!actions || prefersReducedMotion) return

    if (animationName && actions[animationName]) {
      const action = actions[animationName]
      if (autoPlay) {
        action.reset().fadeIn(0.5).play()
        if (loop) {
          action.setLoop(THREE.LoopRepeat, Infinity)
        }
      }
    } else if (Object.keys(actions).length > 0) {
      // Play first available animation if no name specified
      const firstAction = Object.values(actions)[0]
      if (firstAction && autoPlay) {
        firstAction.reset().fadeIn(0.5).play()
        if (loop) {
          firstAction.setLoop(THREE.LoopRepeat, Infinity)
        }
      }
    }

    return () => {
      Object.values(actions).forEach((action) => {
        if (action) {
          action.fadeOut(0.5)
        }
      })
    }
  }, [actions, animationName, autoPlay, loop, prefersReducedMotion])

  // Update animation mixer
  useFrame((state, delta) => {
    if (mixer && !prefersReducedMotion) {
      mixer.update(delta)
    }

    if (groupRef.current && floating) {
      const time = state.clock.elapsedTime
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
export const AnimatedModelWithSuspense = (props: AnimatedModelProps) => {
  return (
    <Suspense fallback={null}>
      <AnimatedModel {...props} />
    </Suspense>
  )
}

