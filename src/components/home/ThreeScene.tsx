import { Suspense, useEffect, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { ThrelteStars } from './ThrelteStars'
import { ThrelteCubes } from './ThrelteCubes'
import './ThreeScene.css'

// Scroll-based camera controller with smooth interpolation
function ScrollCameraController({ scrollProgress }: { scrollProgress: number }) {
  const { camera } = useThree()
  const prefersReducedMotion = useReducedMotion()

  useFrame(() => {
    if (prefersReducedMotion) return

    // Animation phase: 0-1 (initial animation)
    // Content phase: 1+ (scrolling through content)
    const animProgress = Math.min(scrollProgress, 1)
    const contentProgress = Math.max(0, scrollProgress - 1)

    // During animation (0-1): Camera moves into position
    if (scrollProgress <= 1) {
      const baseZ = 15
      const targetZ = 10
      const z = baseZ - (animProgress * (baseZ - targetZ))

      const baseY = 8
      const targetY = 5
      const y = baseY - (animProgress * (baseY - targetY))

      // Smooth interpolation to prevent twitchiness
      camera.position.z += (z - camera.position.z) * 0.08
      camera.position.y += (y - camera.position.y) * 0.08
      camera.position.x = 10 - animProgress * 2
    } else {
      // During content scroll: Camera moves further (smoothly)
      const z = 10 - contentProgress * 2
      const y = 5 - contentProgress * 1
      camera.position.z += (z - camera.position.z) * 0.08
      camera.position.y += (y - camera.position.y) * 0.08
      camera.position.x = 8 - contentProgress * 1
    }

    camera.lookAt(0, 0, 0)
  })

  return null
}

interface ThreeSceneProps {
  isVisible: boolean
  onLoad?: () => void
  scrollProgress?: number
}

const ThreeScene = ({ isVisible, onLoad, scrollProgress = 0 }: ThreeSceneProps) => {
  const [webglSupported, setWebglSupported] = useState(true)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    // Check WebGL support
    const canvas = document.createElement('canvas')
    const gl =
      canvas.getContext('webgl') || canvas.getContext('experimental-webgl')
    setWebglSupported(!!gl)

    if (onLoad) {
      onLoad()
    }
  }, [onLoad])

  if (!isVisible || prefersReducedMotion || !webglSupported) {
    return null
  }

  // Use scroll progress directly for animation
  const animationProgress = scrollProgress

  return (
    <div className="three-scene-container">
      <Canvas
        camera={{ position: [10, 10, 10], fov: 40 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        dpr={Math.min(window.devicePixelRatio, 2)}
        performance={{ min: 0.5 }}
      >
        <ScrollCameraController scrollProgress={scrollProgress} />
        <ambientLight intensity={0.3} />
        <directionalLight position={[5, 5, 5]} intensity={0.8} />
        <pointLight position={[-5, -5, -5]} intensity={0.6} color="#fbdb6b" />
        <pointLight position={[5, -5, 5]} intensity={0.6} color="#fbdb6b" />
        <pointLight position={[0, 5, 0]} intensity={0.4} color="#fbdb6b" />
        
        <Suspense fallback={null}>
          {/* Stars field from Threlte */}
          <ThrelteStars />
          
          {/* Threlte homepage cubes - animated by scroll */}
          <ThrelteCubes scrollProgress={animationProgress} />
        </Suspense>
      </Canvas>
    </div>
  )
}

export default ThreeScene
