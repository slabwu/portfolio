import { RigidBody } from "@react-three/rapier"
import { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import Material from "./Material.jsx"
import * as THREE from "three"

export default function Twister({ position = [0, 0, 0], speedX = 2, speedY = 3 }) {
    const twister = useRef()

    useFrame((state) => {
        const time = state.clock.elapsedTime

        const eulerRotation = new THREE.Euler(time * speedX, time * speedY, 0)
        const quaternionRotation = new THREE.Quaternion().setFromEuler(eulerRotation)
        twister.current.setNextKinematicRotation(quaternionRotation)
    })

    return <RigidBody
        ref={ twister }
        position={ position }
        friction={ 0 }
        type="kinematicPosition"
    >
        <mesh castShadow scale={ [ 0.4, 0.4, 8 ] }>
            <boxGeometry />
            <Material type="transparent" />
        </mesh>
    </RigidBody>
}