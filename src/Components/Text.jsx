import { Text3D, Center, Float, useTexture } from "@react-three/drei"

export default function TextObject({ position = [ 0, 0, 0 ], children, size = 1, height = 0.2 }) {
    return <Float position={ position }>
        <Center>
            <Text3D
                font="/fonts/Montserrat_Medium.json"
                size={size}
                height={height}
                curveSegments={12}
                bevelEnabled
                bevelThickness={0.03}
                bevelSize={0.02}
                bevelSegments={5}
                >
                { children }
                <meshMatcapMaterial matcap={useTexture("/matcaps/8.png")} />
            </Text3D>
        </Center>
    </Float>
}