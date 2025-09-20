"use client"

import { useRef } from "react"
import { useFrame, useThree } from "@react-three/fiber"
import * as THREE from "three"

interface RealisticPhoneModelProps {
  position?: [number, number, number]
  rotation?: [number, number, number]
  scale?: number
  animationState?: "idle" | "camera" | "display" | "battery" | "performance"
  mousePosition?: { x: number; y: number }
}

export function RealisticPhoneModel({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  animationState = "idle",
  mousePosition = { x: 0, y: 0 },
}: RealisticPhoneModelProps) {
  const meshRef = useRef<THREE.Group>(null)
  const { viewport } = useThree()

  // Create a realistic phone geometry since we don't have a GLTF model
  const phoneGeometry = new THREE.BoxGeometry(0.8, 1.6, 0.1)
  const screenGeometry = new THREE.PlaneGeometry(0.7, 1.4)
  const cameraGeometry = new THREE.CylinderGeometry(0.05, 0.05, 0.02, 16)

  // Materials with realistic properties
  const phoneMaterial = new THREE.MeshPhysicalMaterial({
    color: "#1a1a1a",
    metalness: 0.9,
    roughness: 0.1,
    clearcoat: 1,
    clearcoatRoughness: 0.1,
  })

  const screenMaterial = new THREE.MeshPhysicalMaterial({
    color: "#000000",
    metalness: 0,
    roughness: 0,
    transmission: 0.1,
    thickness: 0.1,
  })

  const cameraMaterial = new THREE.MeshPhysicalMaterial({
    color: "#333333",
    metalness: 0.8,
    roughness: 0.2,
  })

  useFrame((state) => {
    if (!meshRef.current) return

    const time = state.clock.getElapsedTime()

    // Base rotation with subtle parallax
    const targetRotationY = (mousePosition.x * 0.3 * Math.PI) / 180
    const targetRotationX = (-mousePosition.y * 0.2 * Math.PI) / 180

    // Animation states
    switch (animationState) {
      case "camera":
        meshRef.current.rotation.y = THREE.MathUtils.lerp(
          meshRef.current.rotation.y,
          Math.PI * 0.75 + targetRotationY,
          0.05,
        )
        meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, -0.2 + targetRotationX, 0.05)
        break
      case "display":
        meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, targetRotationY, 0.05)
        meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, targetRotationX, 0.05)
        break
      case "battery":
        meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, Math.PI + targetRotationY, 0.05)
        meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, targetRotationX, 0.05)
        break
      case "performance":
        meshRef.current.rotation.y = THREE.MathUtils.lerp(
          meshRef.current.rotation.y,
          Math.PI * 0.25 + targetRotationY,
          0.05,
        )
        meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, targetRotationX, 0.05)
        break
      default:
        meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, targetRotationY, 0.05)
        meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, targetRotationX, 0.05)
    }

    // Subtle floating animation
    meshRef.current.position.y = position[1] + Math.sin(time * 0.5) * 0.05
  })

  return (
    <group ref={meshRef} position={position} scale={scale}>
      {/* Phone body */}
      <mesh geometry={phoneGeometry} material={phoneMaterial} />

      {/* Screen */}
      <mesh position={[0, 0, 0.051]} geometry={screenGeometry} material={screenMaterial}>
        {animationState === "display" && <meshBasicMaterial color="#ffffff" opacity={0.1} transparent />}
      </mesh>

      {/* Camera lenses */}
      <group position={[-0.25, 0.6, 0.051]}>
        <mesh geometry={cameraGeometry} material={cameraMaterial} />
        <mesh position={[0.1, 0, 0]} geometry={cameraGeometry} material={cameraMaterial} />
        <mesh position={[0.05, -0.1, 0]} geometry={cameraGeometry} material={cameraMaterial} />

        {animationState === "camera" && <pointLight color="#00f0ff" intensity={2} distance={2} />}
      </group>

      {/* Battery indicator glow */}
      {animationState === "battery" && (
        <mesh position={[0, -0.7, -0.051]}>
          <planeGeometry args={[0.6, 0.1]} />
          <meshBasicMaterial color="#00ff88" opacity={0.8} transparent />
        </mesh>
      )}

      {/* Performance glow */}
      {animationState === "performance" && (
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[1.2, 32, 32]} />
          <meshBasicMaterial color="#7f5af0" opacity={0.1} transparent />
        </mesh>
      )}
    </group>
  )
}
