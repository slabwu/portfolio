import { Text3D, Center, Float, useTexture } from "@react-three/drei"

export default function TextObject({ position = [ 0, 0, 0 ], children, size = 1, height = 0.2 }) {
    const matcap = useTexture("/matcaps/8.png");
    const lines = children.split("\n");

    return (
        <Float position={position}>
            <group>
                {lines.map((line, index) => (
                <Center key={index} position={[0, -index * size * 2, 0]}>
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
                    {line}
                    <meshMatcapMaterial matcap={matcap} />
                    </Text3D>
                </Center>
                ))}
            </group>
        </Float>
    )
}
