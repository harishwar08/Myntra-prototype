/**
 * OutfitModel.jsx
 * Loads the Meshy AI GLB (outfit.glb), auto-scales it to TARGET_H,
 * plants feet at y=0, centres x/z, enables shadows and HDRI reflections.
 */
import { useMemo } from 'react'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'

const TARGET_H = 2.5   // metres

export default function OutfitModel() {
  const { scene } = useGLTF('/models/outfit.glb')

  // Enable shadows + HDRI on every mesh
  useMemo(() => {
    scene.traverse(obj => {
      if (!obj.isMesh) return
      obj.castShadow    = true
      obj.receiveShadow = true
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material]
      mats.forEach(mat => {
        if (!mat) return
        if (mat.isMeshStandardMaterial || mat.isMeshPhysicalMaterial) {
          mat.envMapIntensity = 1.6
          mat.needsUpdate     = true
        }
        if (mat.map) {
          mat.map.colorSpace = THREE.SRGBColorSpace
          mat.map.needsUpdate = true
        }
      })
    })
  }, [scene])

  // Force world matrix update so Box3 measurement is accurate
  const [scale, px, py, pz] = useMemo(() => {
    scene.updateMatrixWorld(true)
    const box  = new THREE.Box3().setFromObject(scene)
    const size = box.getSize(new THREE.Vector3())
    const ctr  = box.getCenter(new THREE.Vector3())
    if (size.y < 0.0001) return [1, 0, 0, 0]
    const s = TARGET_H / size.y
    // position offsets applied AFTER scale:
    // world_x = local_x * s + px  →  want centre-x = 0  →  px = -ctr.x * s
    // world_y = local_y * s + py  →  want min_y    = 0  →  py = -box.min.y * s
    // world_z = local_z * s + pz  →  want centre-z = 0  →  pz = -ctr.z * s
    return [s, -ctr.x * s, -box.min.y * s, -ctr.z * s]
  }, [scene])

  return (
    <group scale={scale} position={[px, py, pz]}>
      <primitive object={scene} />
    </group>
  )
}

useGLTF.preload('/models/outfit.glb')
