import { Color } from "three"
import { useTexture, MeshTransmissionMaterial } from "@react-three/drei"

export default function Material({ type = "white", option = 1}) {
    switch (type) {
        case "glass":
            return <meshPhysicalMaterial
                color="#9ad7ff"
                transmission={1}     
                thickness={0.5}      
                roughness={0}         
                metalness={0}
                ior={1.45}            
                envMapIntensity={1.2}
            />
        case "coolglass":
            return <MeshTransmissionMaterial
                thickness={0.1}
                roughness={0.5}
                transmission={1}
                ior={1.5}
                chromaticAberration={0.02}
            />
        case "transparent":
            return <meshStandardMaterial transparent opacity={0}/>
        case "matcap":
            const matcapTexture = useTexture(`/matcaps/${option}.png`)
            return <meshMatcapMaterial matcap={matcapTexture} />
        default:
            let color
            try {
                color = new Color(type)
            } catch {
                console.warn(`Invalid color "${type}", defaulting to white`);
                color = new Color("white")
            }
            return <meshStandardMaterial color={ color } />
    } 
}