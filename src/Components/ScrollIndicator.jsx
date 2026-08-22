import { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import { Text } from "@react-three/drei"

export default function ScrollIndicator({ position = [0, -2, 0] }) {
  const groupRef = useRef()

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    groupRef.current.position.y = position[1] + Math.sin(t * 2) * 0.15
    const opacity = 0.5 + Math.sin(t * 2) * 0.5
    groupRef.current.children.forEach((child) => {
      if (child.material) child.material.opacity = opacity
    })
  })

  return (
    <group ref={groupRef} position={position}>
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 0.4, 8]} />
        <meshStandardMaterial color="white" transparent opacity={0.8} />
      </mesh>

      <mesh position={[0, 0, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.1, 0.2, 16]} />
        <meshStandardMaterial color="white" transparent opacity={0.8} />
      </mesh>
    </group>
  )
}