import { useEffect } from 'react'
import { useLoader } from '@react-three/fiber'
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader'
import { MTLLoader } from 'three/examples/jsm/loaders/MTLLoader'
import * as THREE from 'three'

export default function ShirtModel() {
  const materials = useLoader(MTLLoader, '/models/shirt.mtl')
  const obj = useLoader(OBJLoader, '/models/shirt.obj', (loader) => {
    materials.preload()
    loader.setMaterials(materials)
  })

  useEffect(() => {
    if (!obj) return

    // 1. Compute actual bounding box
    const box = new THREE.Box3().setFromObject(obj)
    const size = new THREE.Vector3()
    box.getSize(size)

    // 2. Scale so the model's HEIGHT fills ~2.8 units
    const scale = 2.8 / size.y
    obj.scale.setScalar(scale)

    // 3. Re-compute box after scaling
    const box2 = new THREE.Box3().setFromObject(obj)

    // 4. Shift X so model is horizontally centered
    const cx = (box2.min.x + box2.max.x) / 2
    obj.position.x = -cx

    // 5. Shift Y so feet sit exactly at y = 0
    obj.position.y = -box2.min.y

    // 6. Shift Z to center depth
    const cz = (box2.min.z + box2.max.z) / 2
    obj.position.z = -cz

    // 7. Upgrade every mesh to PBR MeshStandardMaterial
    obj.traverse((child) => {
      if (!child.isMesh) return
      child.castShadow = true
      child.receiveShadow = false // avoid self-shadow artefacts

      const old = Array.isArray(child.material) ? child.material[0] : child.material
      child.material = new THREE.MeshStandardMaterial({
        map:              old?.map    ?? null,
        normalMap:        old?.normalMap ?? null,
        roughnessMap:     old?.roughnessMap ?? null,
        color:            old?.map ? new THREE.Color(1, 1, 1) : new THREE.Color('#3A6EA5'),
        roughness:        0.72,
        metalness:        0.02,
        envMapIntensity:  1.1,
        side:             THREE.FrontSide,
      })
    })
  }, [obj])

  // Camera looks at ~chest height (model is 2.8 units tall, feet at 0, chest ≈ 1.7)
  return <primitive object={obj} />
}
