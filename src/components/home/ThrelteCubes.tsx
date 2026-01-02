import { useRef, useMemo, Suspense } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF, Environment, Float } from '@react-three/drei'
import * as THREE from 'three'
import { useReducedMotion } from '../../hooks/useReducedMotion'

// Cube positions matching Threlte homepage (5 cubes: 1 top, 1 middle, 4 bottom)
const cubePositions: Array<{
  position: [number, number, number]
  color: string
  metalness: number
  roughness: number
}> = [
  // Top cube
  {
    position: [0, 2, 0],
    color: '#9d4edd', // Purple
    metalness: 0.9,
    roughness: 0.1,
  },
  // Middle cube
  {
    position: [0, 1, 0],
    color: '#4cc9f0', // Teal/Blue
    metalness: 0.85,
    roughness: 0.15,
  },
  // Bottom cubes (4 total)
  {
    position: [2, 0, 0], // X+
    color: '#4361ee', // Blue
    metalness: 0.8,
    roughness: 0.2,
  },
  {
    position: [-2, 0, 0], // X-
    color: '#7209b7', // Deep Purple
    metalness: 0.8,
    roughness: 0.2,
  },
  {
    position: [0, 0, 2], // Z+
    color: '#3a0ca3', // Dark Blue
    metalness: 0.8,
    roughness: 0.2,
  },
  {
    position: [0, 0, -2], // Z-
    color: '#560bad', // Purple Blue
    metalness: 0.8,
    roughness: 0.2,
  },
]

interface CubeProps {
  position: [number, number, number]
  color: string
  metalness: number
  roughness: number
  geometry: THREE.BufferGeometry
}

function Cube({ position, color, metalness, roughness, geometry }: CubeProps) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <Float
      speed={1}
      rotationIntensity={prefersReducedMotion ? 0 : 1}
      floatIntensity={prefersReducedMotion ? 0 : 1}
      floatingRange={[-0.1, 0.1]}
    >
      <mesh position={position} geometry={geometry}>
        <meshPhysicalMaterial
          color={color}
          metalness={metalness}
          roughness={roughness}
          envMapIntensity={3}
          emissive={color}
          emissiveIntensity={0.15}
          clearcoat={1}
          clearcoatRoughness={0.1}
          transmission={0.1}
          thickness={0.5}
        />
      </mesh>
    </Float>
  )
}

interface ThrelteCubesContentProps {
  scrollProgress?: number
}

function ThrelteCubesContent({ scrollProgress = 0 }: ThrelteCubesContentProps) {
  const groupRef = useRef<THREE.Group>(null)
  const prefersReducedMotion = useReducedMotion()

  // Load the cube model
  const { scene: cubeScene } = useGLTF('/models/cube.glb')
  
  const cubeGeometry = useMemo(() => {
    // Extract geometry from the loaded model
    let geometry: THREE.BufferGeometry | null = null
    cubeScene.traverse((child) => {
      if (child instanceof THREE.Mesh && child.geometry && !geometry) {
        geometry = child.geometry
      }
    })
    // Fallback to box geometry if model not found
    return geometry || new THREE.BoxGeometry(1, 1, 1)
  }, [cubeScene])

  useFrame((state) => {
    if (!groupRef.current || prefersReducedMotion) return

    const time = state.clock.elapsedTime

    // Animation progress: 0-1 for initial animation (scroll 0-1)
    // After scroll 1, maintain final state
    const animProgress = Math.min(scrollProgress, 1)
    
    // Group rotation - smooth time-based + scroll-based
    const baseRotation = time * 0.1
    const scrollRotation = animProgress * Math.PI * 0.5
    groupRef.current.rotation.y = baseRotation + scrollRotation

    // Scale based on scroll (zoom effect) - complete at scroll 1
    const scale = 0.3 + animProgress * 0.7 // Start small, grow to full size
    groupRef.current.scale.setScalar(scale)

    // Position - move into view as animation progresses
    groupRef.current.position.y = (1 - animProgress) * -2
  })

  return (
    <group ref={groupRef}>
      {/* Environment map for iridescent reflections */}
      <Environment
        preset="city"
        environmentIntensity={3}
        background={false}
      />
      
      {/* Render all cubes */}
      {cubePositions.map((cube, index) => (
        <Cube
          key={index}
          position={cube.position}
          color={cube.color}
          metalness={cube.metalness}
          roughness={cube.roughness}
          geometry={cubeGeometry}
        />
      ))}
    </group>
  )
}

interface ThrelteCubesProps {
  scrollProgress?: number
}

export const ThrelteCubes = ({ scrollProgress = 0 }: ThrelteCubesProps) => {
  return (
    <Suspense fallback={null}>
      <ThrelteCubesContent scrollProgress={scrollProgress} />
    </Suspense>
  )
}

