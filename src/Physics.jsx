import Twister from "./Components/Twister.jsx"
import Border from "./Components/Border.jsx"
import Marbles from "./Components/Marbles.jsx"
import Draggable from "./Components/Draggable.jsx"
import Material from "./Components/Material.jsx"
import Object from "./Components/Object.jsx"
import Text from "./Components/Text.jsx"
import ScrollIndicator from "./Components/ScrollIndicator.jsx"

export default function PhysicsObject() {
    return <>
            <Text position={ [ 0, 1.3, 5 ] } size={ 0.5 }>Theodore Ong</Text>
            <Text position={ [ 0, 0.5, 5 ] } size={ 0.2 } height={ 0.1 }>Welcome to my site :D</Text>
            <Text position={ [ -2, -5.6, 5 ] } size={ 0.2 } height={ 0.05 }>{"I'm a UX & service designer\ninterested in the intersection between\ntechnology, people, & experiences."}</Text>
            <Text position={ [ 1.5, -8, 4 ] } size={ 0.2 } height={ 0.05 }>{"I also enjoy exploring different domains,\nfrom programming (mainly in React & Three.js)\n& data visualisation to music & drawing."}</Text>
            <Text position={ [ 0, -16, 2 ] } size={ 0.5 } height={ 0.2 }>Fun stuff!</Text>

            <ScrollIndicator position={[0, -1.3, 5]} />

            <Object collider="trimesh" hollowSize={ 2 }>
                <sphereGeometry args={ [ 4.1, 32, 32 ]} />
                <Material type="transparent" />
            </Object>

            {/* <Object position={ [ 0, -1.25, 0 ] } rotation={ [ 0, 0, 0 ] }>
                <boxGeometry args={ [ 10, 0.5, 10 ] } />
                <Material />
            </Object> */}

            {/* <Draggable position={ [ 0, 5, 0 ] } rotation={ [ 0.6, 0, 0 ] }>
                <boxGeometry args={ [ 2, 0.5, 8 ] } />
                <Material />
            </Draggable> */}

            {/* <Draggable position={ [ 0, 2, 0 ] } rotation={ [ 1, 1, 0 ] } collider="ball">
                <sphereGeometry />
                <Material type="white" />
            </Draggable> */}

            <Twister speedX={ 1 } speedY={ 2 } />
            <Twister speedX={ 2 } speedY={ 1 } />
            {/* <Border /> */}
            <Marbles />
    </>
}