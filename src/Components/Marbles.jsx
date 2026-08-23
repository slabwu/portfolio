import { InstancedRigidBodies } from "@react-three/rapier"
import { useMemo, useRef, useEffect } from "react"
import * as THREE from "three"
import Material from "./Material.jsx"

const RADIUS = 4

export default function Marbles() {
    const count = 200
    const random = () => Math.random() - 0.5
    const meshRef = useRef()
    
    const instances = useMemo(() => {
        const instances = []

        for (let i = 0; i < count; i++) {
            const theta = Math.random() * Math.PI * 2
            const phi = Math.acos(2 * Math.random() - 1)

            const r = RADIUS * Math.cbrt(Math.random())
            const x = r * Math.sin(phi) * Math.cos(theta)
            const y = r * Math.sin(phi) * Math.sin(theta)
            const z = r * Math.cos(phi)

            instances.push({
                key: 'instance_' + i,
                position: [ x, y, z ],
                rotation: [ 0, 0, 0 ]
            })
        }

        return instances
    }, [])

    useEffect(() => {
        if (!meshRef.current) return
        const color = new THREE.Color()
        for (let i = 0; i < count; i++) {
            color.setHSL(Math.random(), 0.8, 0.6)
            meshRef.current.setColorAt(i, color)
        }
        meshRef.current.instanceColor.needsUpdate = true
    }, [])

    return <InstancedRigidBodies instances={ instances } colliders="ball">
        <instancedMesh ref={meshRef} args={ [ undefined, undefined, count] } frustumCulled={false}>
            <sphereGeometry args={ [ 0.5, 16, 16 ] } />
            <Material type="glass" />
            {/* <Material type="matcap" option={ 3 } /> */}
        </instancedMesh>
    </InstancedRigidBodies>
}