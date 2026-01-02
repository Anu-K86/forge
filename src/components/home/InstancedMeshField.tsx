import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useReducedMotion } from '../../hooks/useReducedMotion'

interface InstancedMeshFieldProps {
  count?: number
  color?: string
}

/**
 * Instanced mesh field - adapted from Threlte instanced-mesh examples
 * Creates many animated objects efficiently using instancing
 */
export const InstancedMeshField = ({
  count = 100,
  color = '#fbdb6b',
}: InstancedMeshFieldProps) => {
  const meshRef = useRef<THREE.InstancedMesh>(null)
  const prefersReducedMotion = useReducedMotion()

  // Create geometry and material
  const geometry = useMemo(() => new THREE.BoxGeometry(0.2, 0.2, 0.2), [])
  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color,
        metalness: 0.8,
        roughness: 0.2,
        emissive: color,
        emissiveIntensity: 0.2,
      }),
    [color]
  )

  // Set up instanced positions and rotations
  useMemo(() => {
    if (!meshRef.current) return

    const matrix = new THREE.Matrix4()
    const tempObject = new THREE.Object3D()

    for (let i = 0; i < count; i++) {
      // Random positions in a sphere
      const radius = Math.random() * 10 + 5
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(Math.random() * 2 - 1)

      tempObject.position.set(
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.sin(phi) * Math.sin(theta),
        radius * Math.cos(phi)
      )

      tempObject.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      )

      tempObject.scale.setScalar(Math.random() * 0.5 + 0.5)

      tempObject.updateMatrix()
      meshRef.current.setMatrixAt(i, tempObject.matrix)
    }

    meshRef.current.instanceMatrix.needsUpdate = true
  }, [count])

  useFrame((state) => {
    if (!meshRef.current || prefersReducedMotion) return

    const time = state.clock.elapsedTime
    const matrix = new THREE.Matrix4()
    const tempObject = new THREE.Object3D()

    for (let i = 0; i < count; i++) {
      meshRef.current.getMatrixAt(i, matrix)
      tempObject.position.setFromMatrixPosition(matrix)
      tempObject.rotation.setFromRotationMatrix(matrix)

      // Animate rotation
      tempObject.rotation.x += 0.01
      tempObject.rotation.y += 0.01

      // Floating animation
      tempObject.position.y += Math.sin(time + i) * 0.001

      tempObject.updateMatrix()
      meshRef.current.setMatrixAt(i, tempObject.matrix)
    }

    meshRef.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh
      ref={meshRef}
      args={[geometry, material, count]}
      frustumCulled={false}
    />
  )
}

