import { Text3D, Center, Float } from "@react-three/drei"
import Material from "./Material.jsx"

export default function TextObject({ position = [ 0, 0, 0 ], children, size = 1 }) {
    return <Float position={ position }>
        <Center>
            <Text3D
                font="/fonts/Montserrat_Medium.json"
                size={size}
                height={0.2}
                curveSegments={12}
                bevelEnabled
                bevelThickness={0.03}
                bevelSize={0.02}
                bevelSegments={5}
                >
                { children }
                <Material type="matcap" option={ 8 } />
            </Text3D>
        </Center>
    </Float>
}