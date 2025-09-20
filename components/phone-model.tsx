"use client"

import { useRef } from "react"
import { useFrame, useThree } from "@react-three/fiber"
import { Float } from "@react-three/drei"
import type * as THREE from "three"

interface PhoneModelProps {
  rotation?: [number, number, number]
  position?: [number, number, number]
  scale?: number
  interactive?: boolean
}

export function PhoneModel({
  rotation = [0, 0, 0],
  position = [0, 0, 0],
  scale = 1,
  interactive = false,
}: PhoneModelProps) {
  const meshRef = useRef<THREE.Group>(null)
  const { mouse } = useThree()

  useFrame((state) => {
    if (meshRef.current) {
      if (meshRef.current.scale.x !== scale) {
        meshRef.current.scale.set(scale, scale, scale)
      }

      if (interactive) {
        // Interactive parallax effect based on mouse movement
        meshRef.current.rotation.y = mouse.x * 0.3
        meshRef.current.rotation.x = -mouse.y * 0.2
      } else {
        // Gentle floating animation
        meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1
      }
    }
  })

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
      <group ref={meshRef} position={position} rotation={rotation}>
        {/* Phone body */}
        <mesh>
          <boxGeometry args={[1, 2, 0.1]} />
          <meshStandardMaterial
            color="#1a1a1a"
            metalness={0.8}
            roughness={0.2}
            emissive="#7f5af0"
            emissiveIntensity={0.1}
          />
        </mesh>

        {/* Screen */}
        <mesh position={[0, 0, 0.051]}>
          <planeGeometry args={[0.8, 1.6]} />
          <meshStandardMaterial color="#000000" emissive="#00f0ff" emissiveIntensity={0.3} />
        </mesh>

        {/* Camera bump */}
        <mesh position={[-0.3, 0.7, -0.051]}>
          <cylinderGeometry args={[0.08, 0.08, 0.02, 16]} />
          <meshStandardMaterial
            color="#2a2a2a"
            metalness={0.9}
            roughness={0.1}
            emissive="#7f5af0"
            emissiveIntensity={0.2}
          />
        </mesh>

        {/* Lens */}
        <mesh position={[-0.3, 0.7, -0.04]}>
          <cylinderGeometry args={[0.05, 0.05, 0.01, 16]} />
          <meshStandardMaterial color="#000000" metalness={1} roughness={0} />
        </mesh>
      </group>
    </Float>
  )
}
