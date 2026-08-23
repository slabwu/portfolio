import './style.css'
import { createRoot } from 'react-dom/client'
import { Canvas } from '@react-three/fiber'
import App from './App.jsx'
import { Suspense } from "react";
import { Loader as DreiLoader } from "@react-three/drei"

const root = createRoot(document.getElementById('root'))

root.render(
  <>
    <Canvas camera={{ position: [ 0, 3, 12 ], fov: 45 }}>
      <Suspense fallback={null}>
          <App />
        </Suspense>
    </Canvas>
    <DreiLoader />
  </>
)
