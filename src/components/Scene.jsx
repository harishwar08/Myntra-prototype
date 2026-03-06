import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import {
  OrbitControls,
  Environment,
  ContactShadows,
  Html,
  useProgress,
  PerspectiveCamera,
} from '@react-three/drei'
import OutfitModel from './OutfitModel'

function Loader() {
  const { progress } = useProgress()
  return (
    <Html center>
      <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:8 }}>
        <div style={{
          width:38, height:38,
          border:'3px solid rgba(0,0,0,0.08)',
          borderTop:'3px solid #FF3E6C',
          borderRadius:'50%',
          animation:'spin 0.85s linear infinite',
        }}/>
        <span style={{ fontSize:10, fontWeight:700, color:'#555', letterSpacing:1.4 }}>
          Loading {Math.round(progress)}%
        </span>
        <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
      </div>
    </Html>
  )
}

export default function Scene({ onCTA }) {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      style={{ position:'absolute', inset:0, width:'100%', height:'100%', background:'#EAE7E0' }}
      gl={{ antialias:true, toneMapping:2, toneMappingExposure:1.15 }}
    >
      {/*
        Camera:
        - Model feet at y=0, height=2.8 → head at y=2.8
        - Camera at y=1.4 (chest height) looking slightly upward
        - fov=36 (tight, like a portrait lens) fills the frame
        - z=4.2 keeps full body in frame
      */}
      <PerspectiveCamera makeDefault fov={45} near={0.5} far={10} position={[0, 2.90, 2.8]} />

      {/* Key light — large soft box from top-left */}
      <directionalLight
        castShadow
        position={[5, 8, 5]}
        intensity={1.0}
        color="#FFF8F2"
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={0.5}
        shadow-camera-far={20}
        shadow-camera-left={-3}
        shadow-camera-right={3}
        shadow-camera-top={5}
        shadow-camera-bottom={-2}
        shadow-bias={-0.0003}
      />
      {/* Cool fill from left */}
      <directionalLight position={[-4, 3, 3]} intensity={0.5} color="#DDEEFF" />
      {/* Warm rim/back light */}
      <directionalLight position={[0, 2, -6]} intensity={0.8} color="#FFE8D0" />
      {/* Soft ambient */}
      <ambientLight intensity={0.4} color="#FFF5EC" />

      {/* Studio HDRI — gives realistic reflections on the material */}
      <Environment preset="studio" background={false} />

      {/*
        ContactShadows replaces the ugly ground plane.
        It renders a soft blurred shadow blob at y=0 (feet level).
        No visible geometry, no grey rectangle.
      */}
      <ContactShadows
        position={[0, 0, 0]}
        opacity={0.5}
        scale={3}
        blur={2.5}
        far={1}
        color="#604050"
      />

      <Suspense fallback={<Loader />}>
        <OutfitModel />
      </Suspense>

      <OrbitControls
        enablePan={false}
        enableZoom={false}
        enableDamping
        dampingFactor={0.08}
        minPolarAngle={Math.PI / 2}
        maxPolarAngle={Math.PI / 2}
        target={[0, 1.25, 0]}
      />
    </Canvas>
  )
}
