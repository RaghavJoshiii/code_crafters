"use client"

import type React from "react"

import { Canvas } from "@react-three/fiber"
import { Suspense } from "react"
import { Environment, OrbitControls } from "@react-three/drei"
import { PhoneModel } from "./phone-model"

interface SceneProps {
  children?: React.ReactNode
  interactive?: boolean
  cameraPosition?: [number, number, number]
  enableControls?: boolean
}

export function Scene({
  children,
  interactive = false,
  cameraPosition = [0, 0, 5],
  enableControls = false,
}: SceneProps) {
  return (
    <Canvas
      camera={{ position: cameraPosition, fov: 45 }}
      className="w-full h-full"
      gl={{ antialias: true, alpha: true }}
    >
      <Suspense fallback={null}>
        <Environment preset="night" />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#7f5af0" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#00f0ff" />
        <spotLight position={[0, 0, 10]} angle={0.3} penumbra={1} intensity={1} color="#ffffff" />

        {children || <PhoneModel interactive={interactive} />}

        {enableControls && <OrbitControls enableZoom={false} />}
      </Suspense>
    </Canvas>
  )
}
