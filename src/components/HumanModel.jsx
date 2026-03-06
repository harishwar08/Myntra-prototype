/**
 * HumanModel.jsx
 * Loads person_0.glb, normalises it to 1.8 m (feet y=0),
 * then overlays realistic PBR clothes:
 *   · Blue casual shirt  (fabric texture, collar, rolled sleeves, 5 buttons)
 *   · Grey slim trousers (twill texture, crotch gusset, waistband)
 *   · Black leather belt + gold buckle
 *   · White leather sneakers (laces, toe cap, side stripe)
 */
import { useMemo } from 'react'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'

/* ══════════════ Canvas fabric textures ══════════════════ */
function mkShirtTex() {
  const c = document.createElement('canvas'); c.width = c.height = 512
  const x = c.getContext('2d')
  // Base Oxford blue
  x.fillStyle = '#3B74C6'; x.fillRect(0, 0, 512, 512)
  // Horizontal weave rows
  for (let i = 0; i < 512; i += 3) {
    x.fillStyle = i % 6 === 0 ? 'rgba(255,255,255,0.07)' : 'rgba(0,10,60,0.09)'
    x.fillRect(0, i, 512, 1.5)
  }
  // Subtle vertical ribs
  for (let i = 0; i < 512; i += 9) {
    x.fillStyle = 'rgba(100,160,240,0.10)'; x.fillRect(i, 0, 2, 512)
  }
  const t = new THREE.CanvasTexture(c)
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(6, 10)
  return t
}

function mkPantsTex() {
  const c = document.createElement('canvas'); c.width = c.height = 512
  const x = c.getContext('2d')
  // Medium charcoal grey
  x.fillStyle = '#5E5E68'; x.fillRect(0, 0, 512, 512)
  // Fine twill diagonal weave
  for (let i = 0; i < 512; i += 2) {
    x.fillStyle = i % 4 === 0 ? 'rgba(255,255,255,0.045)' : 'rgba(0,0,0,0.075)'
    x.fillRect(0, i, 512, 1)
    x.fillRect(i, 0, 1, 512)
  }
  const t = new THREE.CanvasTexture(c)
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 8)
  return t
}

/* ══════════════ Landmark constants (at H = 1.8 m) ══════ */
// Y positions — standard 8-head fashion proportions, feet = 0
const H   = 1.8
const YA  = H * 0.068   // ankle  = 0.122
const YK  = H * 0.302   // knee   = 0.544
const YHi = H * 0.518   // hip    = 0.932
const YW  = H * 0.578   // waist  = 1.040
const YC  = H * 0.668   // chest  = 1.202
const YSh = H * 0.805   // shoulder=1.449
const YNk = H * 0.848   // neckBase=1.526

// X positions (half-widths)
const xAnk   = 0.106    // ankle/shoe centre from centreline
const xShin  = 0.118    // shin capsule centre
const xThigh = 0.142    // thigh capsule centre
const xShld  = 0.234    // shirt arm shoulder attachment
const xArm   = 0.272    // upper arm capsule centre

// Radii
const rTorso  = 0.215   // shirt torso capsule radius
const rChest  = 0.218   // chest puff sphere radius
const rShCap  = 0.094   // shoulder sphere radius
const rArm    = 0.076   // upper arm capsule radius
const rCuff   = 0.073   // rolled cuff cylinder radius
const rHip    = 0.186   // pants hip capsule radius
const rThigh  = 0.108   // thigh capsule radius
const rShin   = 0.086   // shin capsule radius
const rCrotch = 0.188   // crotch fill sphere radius

// Shoe
const shoeX = xAnk      // same as ankle centre
const shoeL = 0.272     // shoe full length
const shoeHW= 0.124     // shoe half-width → 0.248 m wide
const shoeH = 0.073     // shoe upper height
const soleH = 0.013     // outsole thickness

const SIDES = [-1, 1]

/* ══════════════ Component ═══════════════════════════════ */
export default function HumanModel() {
  const { scene } = useGLTF('/models/person_0.glb')

  const shirtTex = useMemo(mkShirtTex, [])
  const pantsTex = useMemo(mkPantsTex, [])

  /* All PBR materials — created once */
  const m = useMemo(() => ({
    shirt:  new THREE.MeshPhysicalMaterial({
      map: shirtTex, roughness: 0.80, metalness: 0,
      sheen: 0.45, sheenRoughness: 0.62,
      sheenColor: new THREE.Color('#2A5898'),
    }),
    pants:  new THREE.MeshPhysicalMaterial({
      map: pantsTex, roughness: 0.88, metalness: 0,
      sheen: 0.10, sheenRoughness: 0.84,
    }),
    sneak:  new THREE.MeshStandardMaterial({ color: '#F5F3EE', roughness: 0.44, metalness: 0.02 }),
    sole:   new THREE.MeshStandardMaterial({ color: '#C4C0B4', roughness: 0.93 }),
    belt:   new THREE.MeshStandardMaterial({ color: '#141414', roughness: 0.66, metalness: 0.20 }),
    buckle: new THREE.MeshStandardMaterial({ color: '#D4A840', roughness: 0.26, metalness: 0.95 }),
    button: new THREE.MeshStandardMaterial({ color: '#EDE8DA', roughness: 0.30, metalness: 0.14 }),
    lace:   new THREE.MeshStandardMaterial({ color: '#FFFFFF',  roughness: 0.94 }),
  }), [shirtTex, pantsTex])

  /* Normalise the GLB: scale to H=1.8, feet at y=0, centred x/z */
  const body = useMemo(() => {
    const clone = scene.clone(true)

    // Enable shadows + boost HDRI response on all meshes
    clone.traverse(obj => {
      if (!obj.isMesh) return
      obj.castShadow = true
      obj.receiveShadow = true
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material]
      mats.forEach(mat => {
        if (mat?.isMeshStandardMaterial) mat.envMapIntensity = 1.4
      })
    })

    // 1. Compute original bounding box → derive scale
    const b1 = new THREE.Box3().setFromObject(clone)
    const origH = b1.max.y - b1.min.y
    const s = H / origH
    clone.scale.multiplyScalar(s)

    // 2. After scale, recompute → translate so feet=0, x/z centred
    clone.updateMatrixWorld(true)
    const b2 = new THREE.Box3().setFromObject(clone)
    const cx = (b2.min.x + b2.max.x) / 2
    const cz = (b2.min.z + b2.max.z) / 2
    clone.position.set(
      clone.position.x - cx,
      clone.position.y - b2.min.y,
      clone.position.z - cz,
    )
    return clone
  }, [scene])

  return (
    <group position={[0, -5.9, 0]}>
      {/* ── Real 3D body (person_0.glb) ───────────────── */}
      <primitive object={body} />

      {/* ════════════════ SNEAKERS ════════════════ */}
      {SIDES.map(s => (
        <group key={s} position={[s * shoeX, 0, shoeL * 0.04]}>

          {/* Rubber outsole */}
          <mesh castShadow position={[0, soleH * 0.5, 0]} material={m.sole}>
            <boxGeometry args={[shoeHW * 2.02, soleH, shoeL]} />
          </mesh>

          {/* White EVA midsole */}
          <mesh castShadow position={[0, soleH + 0.011, 0]} material={m.sneak}>
            <boxGeometry args={[shoeHW * 1.96, 0.020, shoeL * 0.97]} />
          </mesh>

          {/* Main leather upper */}
          <mesh castShadow position={[0, soleH + shoeH * 0.5 + 0.020, 0.010]} material={m.sneak}>
            <boxGeometry args={[shoeHW * 1.88, shoeH, shoeL * 0.68]} />
          </mesh>

          {/* Rounded toe cap */}
          <mesh castShadow position={[0, soleH + 0.044, shoeL * 0.375]}>
            <sphereGeometry args={[shoeHW * 0.96, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
            <primitive object={m.sneak} attach="material" />
          </mesh>

          {/* Heel counter */}
          <mesh castShadow position={[0, soleH + shoeH * 0.52 + 0.020, -shoeL * 0.36]} material={m.sneak}>
            <boxGeometry args={[shoeHW * 1.82, shoeH * 1.08, shoeL * 0.24]} />
          </mesh>

          {/* Tongue */}
          <mesh castShadow position={[0, soleH + shoeH + 0.040, shoeL * 0.02]} material={m.sneak}>
            <boxGeometry args={[shoeHW * 1.36, 0.017, shoeL * 0.38]} />
          </mesh>

          {/* 4 lace ties */}
          {[shoeL*0.17, shoeL*0.07, -shoeL*0.03, -shoeL*0.13].map((z, i) => (
            <mesh key={i} castShadow
              position={[0, soleH + shoeH + 0.051, z]}
              rotation={[0, 0, Math.PI / 2]}
              material={m.lace}
            >
              <capsuleGeometry args={[0.0042, shoeHW * 1.60, 2, 6]} />
            </mesh>
          ))}

          {/* Side brand stripe */}
          <mesh castShadow
            position={[s > 0 ? -shoeHW * 0.95 : shoeHW * 0.95, soleH + shoeH * 0.52 + 0.020, shoeL * 0.01]}
            rotation={[0.04, 0, s * 0.12]}
            material={m.sneak}
          >
            <boxGeometry args={[0.006, 0.032, shoeL * 0.50]} />
          </mesh>
        </group>
      ))}

      {/* ════════════════ TROUSERS ════════════════ */}

      {/* Shin (ankle → knee) */}
      {SIDES.map(s => (
        <mesh key={s} castShadow
          position={[s * xShin, (YA + YK) / 2, 0]}
          material={m.pants}
        >
          <capsuleGeometry args={[rShin, YK - YA, 4, 14]} />
        </mesh>
      ))}

      {/* Thigh (knee → hip) */}
      {SIDES.map(s => (
        <mesh key={s} castShadow
          position={[s * xThigh, (YK + YHi) / 2, 0]}
          material={m.pants}
        >
          <capsuleGeometry args={[rThigh, YHi - YK, 4, 14]} />
        </mesh>
      ))}

      {/* Crotch gusset fill */}
      <mesh castShadow position={[0, YHi * 0.935, 0]} material={m.pants}>
        <sphereGeometry args={[rCrotch, 14, 10]} />
      </mesh>

      {/* Hip waistband block */}
      <mesh castShadow position={[0, YHi + 0.015, 0]} material={m.pants}>
        <capsuleGeometry args={[rHip, 0.065, 4, 22]} />
      </mesh>

      {/* ════════════════ BELT ════════════════ */}
      <mesh castShadow position={[0, YW + 0.012, 0]} material={m.belt}>
        <cylinderGeometry args={[rHip + 0.010, rHip + 0.010, 0.038, 30]} />
      </mesh>

      {/* Gold buckle plate */}
      <mesh castShadow position={[0, YW + 0.012, rHip + 0.014]} material={m.buckle}>
        <boxGeometry args={[0.062, 0.038, 0.020]} />
      </mesh>

      {/* Buckle keeper bar */}
      <mesh castShadow position={[0, YW + 0.012, rHip + 0.020]} material={m.belt}>
        <boxGeometry args={[0.036, 0.013, 0.010]} />
      </mesh>

      {/* ════════════════ SHIRT ════════════════ */}

      {/* Main torso capsule */}
      <mesh castShadow position={[0, (YW + YSh) / 2, 0]} material={m.shirt}>
        <capsuleGeometry args={[rTorso, YSh - YW, 5, 20]} />
      </mesh>

      {/* Chest puff sphere */}
      <mesh castShadow position={[0, YC, rTorso * 0.24]} material={m.shirt}>
        <sphereGeometry args={[rChest, 18, 14]} />
      </mesh>

      {/* Shoulder caps */}
      {SIDES.map(s => (
        <mesh key={s} castShadow position={[s * xShld, YSh, 0]} material={m.shirt}>
          <sphereGeometry args={[rShCap, 14, 10]} />
        </mesh>
      ))}

      {/* Upper arms (shirt-covered, rolled above elbow) */}
      {SIDES.map(s => (
        <mesh key={s} castShadow
          position={[s * xArm, YSh - 0.145, 0.014]}
          rotation={[0.065, 0, s * 0.18]}
          material={m.shirt}
        >
          <capsuleGeometry args={[rArm, 0.248, 4, 12]} />
        </mesh>
      ))}

      {/* Rolled sleeve cuff rings */}
      {SIDES.map(s => (
        <mesh key={s} castShadow
          position={[s * (xArm + 0.058), YSh - 0.348, 0.025]}
          rotation={[0.10, 0, s * 0.20]}
          material={m.shirt}
        >
          <cylinderGeometry args={[rCuff, rCuff * 0.91, 0.062, 18]} />
        </mesh>
      ))}

      {/* Collar wings */}
      {SIDES.map(s => (
        <mesh key={s} castShadow
          position={[s * 0.060, YNk + 0.026, rTorso * 0.52]}
          rotation={[0.30, s * -0.46, s * -0.22]}
          material={m.shirt}
        >
          <boxGeometry args={[0.138, 0.034, 0.162]} />
        </mesh>
      ))}

      {/* 5 shirt buttons down the placket */}
      {[YW + 0.065, YW + 0.165, YC - 0.030, YC + 0.070, YC + 0.170].map((y, i) => (
        <mesh key={i} castShadow position={[0, y, rTorso + 0.005]} material={m.button}>
          <sphereGeometry args={[0.0090, 8, 6]} />
        </mesh>
      ))}
    </group>
  )
}

useGLTF.preload('/models/person_0.glb')
