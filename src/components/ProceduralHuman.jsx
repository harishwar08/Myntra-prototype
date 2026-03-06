/**
 * ProceduralHuman.jsx
 * A detailed fashion-model figure built from Three.js primitives.
 * 8-head proportions, PBR materials, canvas fabric textures.
 * Blue casual shirt · Grey trousers · White sneakers
 */
import { useMemo } from 'react'
import * as THREE from 'three'

/* ─── Canvas fabric texture generator ─────────────────────── */
function shirtTex() {
  const c = document.createElement('canvas'); c.width = c.height = 256
  const x = c.getContext('2d')
  x.fillStyle = '#4A78B8'; x.fillRect(0,0,256,256)
  // vertical stripe (casual shirt)
  for (let i=0; i<256; i+=10) {
    x.fillStyle = i%20===0 ? 'rgba(255,255,255,0.07)' : 'rgba(20,40,80,0.07)'
    x.fillRect(i,0,5,256)
  }
  // horizontal weave
  for (let i=0; i<256; i+=2) { x.fillStyle='rgba(0,0,0,0.025)'; x.fillRect(0,i,256,1) }
  const t = new THREE.CanvasTexture(c)
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(4,6); return t
}

function pantsTex() {
  const c = document.createElement('canvas'); c.width = c.height = 256
  const x = c.getContext('2d')
  x.fillStyle = '#6A6A74'; x.fillRect(0,0,256,256)
  for (let i=0; i<256; i+=2) {
    x.fillStyle = i%4===0 ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.05)'
    x.fillRect(0,i,256,1); x.fillRect(i,0,1,256)
  }
  const t = new THREE.CanvasTexture(c)
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2,5); return t
}

/* ─── Material factories ───────────────────────────────────── */
const mkSkin    = () => new THREE.MeshPhysicalMaterial({ color:'#C07848', roughness:0.65, metalness:0, sheen:0.3, sheenRoughness:0.5, sheenColor:new THREE.Color('#D49560') })
const mkHair    = () => new THREE.MeshStandardMaterial({ color:'#1C0E06', roughness:0.88, metalness:0.04 })
const mkShirt   = () => new THREE.MeshPhysicalMaterial({ map:shirtTex(), roughness:0.82, metalness:0, sheen:0.35, sheenRoughness:0.55, sheenColor:new THREE.Color('#3A6898') })
const mkPants   = () => new THREE.MeshPhysicalMaterial({ map:pantsTex(), roughness:0.85, metalness:0, sheen:0.1, sheenRoughness:0.7 })
const mkSneak   = () => new THREE.MeshStandardMaterial({ color:'#F4F2EC', roughness:0.5, metalness:0.02, envMapIntensity:0.9 })
const mkSole    = () => new THREE.MeshStandardMaterial({ color:'#C8C4BC', roughness:0.9, metalness:0 })
const mkBelt    = () => new THREE.MeshStandardMaterial({ color:'#1A1A1A', roughness:0.7, metalness:0.15 })
const mkBuckle  = () => new THREE.MeshStandardMaterial({ color:'#C8A840', roughness:0.35, metalness:0.85 })
const mkEyeW    = () => new THREE.MeshStandardMaterial({ color:'#F6F4F0', roughness:0.15, metalness:0 })
const mkIris    = () => new THREE.MeshStandardMaterial({ color:'#2C1A0C', roughness:0.2, metalness:0.08 })
const mkPupil   = () => new THREE.MeshBasicMaterial({ color:'#050302' })
const mkShine   = () => new THREE.MeshBasicMaterial({ color:'#FFFFFF' })
const mkLip     = () => new THREE.MeshStandardMaterial({ color:'#A86858', roughness:0.55 })
const mkButton  = () => new THREE.MeshStandardMaterial({ color:'#EEEAE2', roughness:0.4, metalness:0.08 })
const mkLace    = () => new THREE.MeshStandardMaterial({ color:'#FFFFFF', roughness:0.9 })

/* ─── Main component ───────────────────────────────────────── */
export default function ProceduralHuman() {
  /* Instantiate all materials once */
  const skin   = useMemo(mkSkin,   [])
  const hair   = useMemo(mkHair,   [])
  const shirt  = useMemo(mkShirt,  [])
  const pants  = useMemo(mkPants,  [])
  const sneak  = useMemo(mkSneak,  [])
  const sole   = useMemo(mkSole,   [])
  const belt   = useMemo(mkBelt,   [])
  const buckle = useMemo(mkBuckle, [])
  const eyeW   = useMemo(mkEyeW,   [])
  const iris   = useMemo(mkIris,   [])
  const pupil  = useMemo(mkPupil,  [])
  const shine  = useMemo(mkShine,  [])
  const lip    = useMemo(mkLip,    [])
  const button = useMemo(mkButton, [])
  const lace   = useMemo(mkLace,   [])

  const S = [-1, 1] // sides

  /*
   * 8-head fashion proportions — total height ≈ 2.05
   *  y=0       feet (floor)
   *  y=0.12    ankle
   *  y=0.62    knee
   *  y=1.22    hip center
   *  y=1.38    waist
   *  y=1.60    chest center
   *  y=1.72    shoulder
   *  y=1.80    neck base
   *  y=1.88    chin
   *  y=1.96    nose
   *  y=2.07    crown
   */

  return (
    <group>

      {/* ══════════════ SHOES ══════════════ */}
      {S.map(s => (
        <group key={s} position={[s*0.125, 0, 0.04]}>
          {/* Rubber outsole */}
          <mesh castShadow position={[0,0.014,0]} material={sole}>
            <boxGeometry args={[0.154,0.028,0.38]} />
          </mesh>
          {/* Midsole */}
          <mesh castShadow position={[0,0.032,0]} material={sneak}>
            <boxGeometry args={[0.147,0.018,0.36]} />
          </mesh>
          {/* Heel block */}
          <mesh castShadow position={[0,0.065,-0.148]} material={sneak}>
            <boxGeometry args={[0.138,0.07,0.083]} />
          </mesh>
          {/* Main upper */}
          <mesh castShadow position={[0,0.068,0.008]} material={sneak}>
            <boxGeometry args={[0.133,0.072,0.22]} />
          </mesh>
          {/* Toe cap */}
          <mesh castShadow position={[0,0.057,0.162]}>
            <sphereGeometry args={[0.073,12,8,0,Math.PI*2,0,Math.PI*0.5]} />
            <primitive object={sneak} attach="material"/>
          </mesh>
          {/* Tongue */}
          <mesh castShadow position={[0,0.108,0.018]} material={sneak}>
            <boxGeometry args={[0.098,0.018,0.14]} />
          </mesh>
          {/* Laces */}
          {[0.065,0.042,0.018,-0.006].map((z,i) => (
            <mesh key={i} castShadow position={[0,0.117,z]} rotation={[0,0,Math.PI/2]} material={lace}>
              <capsuleGeometry args={[0.005,0.082,2,6]} />
            </mesh>
          ))}
          {/* Side brand stripe */}
          <mesh castShadow position={[s>0?-0.068:0.068,0.068,0.005]} rotation={[0,0,s*0.25]} material={sneak}>
            <boxGeometry args={[0.005,0.036,0.13]} />
          </mesh>
        </group>
      ))}

      {/* ══════════════ LOWER LEGS ══════════════ */}
      {S.map(s => (
        <mesh key={s} castShadow position={[s*0.115,0.38,0]} material={pants}>
          <capsuleGeometry args={[0.068,0.44,4,12]} />
        </mesh>
      ))}

      {/* KNEES */}
      {S.map(s => (
        <mesh key={s} castShadow position={[s*0.115,0.635,0.015]} material={pants}>
          <sphereGeometry args={[0.077,12,9]} />
        </mesh>
      ))}

      {/* ══════════════ UPPER LEGS / THIGHS ══════════════ */}
      {S.map(s => (
        <mesh key={s} castShadow position={[s*0.105,0.965,0]} material={pants}>
          <capsuleGeometry args={[0.095,0.48,4,12]} />
        </mesh>
      ))}

      {/* Crotch fill */}
      <mesh castShadow position={[0,1.14,0]} material={pants}>
        <sphereGeometry args={[0.132,12,8]} />
      </mesh>

      {/* ══════════════ PELVIS / HIP BLOCK ══════════════ */}
      <mesh castShadow position={[0,1.225,0]} material={pants}>
        <capsuleGeometry args={[0.193,0.1,4,14]} />
      </mesh>

      {/* ══════════════ BELT ══════════════ */}
      <mesh castShadow position={[0,1.34,0]} material={belt}>
        <cylinderGeometry args={[0.202,0.202,0.028,20]} />
      </mesh>
      <mesh castShadow position={[0,1.34,0.203]} material={buckle}>
        <boxGeometry args={[0.056,0.028,0.012]} />
      </mesh>
      {/* Buckle inner frame */}
      <mesh castShadow position={[0,1.34,0.208]} material={belt}>
        <boxGeometry args={[0.038,0.01,0.006]} />
      </mesh>

      {/* ══════════════ SHIRT TORSO ══════════════ */}
      <mesh castShadow position={[0,1.555,0]} material={shirt}>
        <capsuleGeometry args={[0.213,0.4,5,16]} />
      </mesh>
      {/* Chest volume */}
      <mesh castShadow position={[0,1.625,0.058]} material={shirt}>
        <sphereGeometry args={[0.198,14,10]} />
      </mesh>

      {/* ══════════════ SHIRT BUTTONS ══════════════ */}
      {[1.44,1.52,1.60,1.68,1.76].map((y,i) => (
        <mesh key={i} castShadow position={[0,y,0.213]} material={button}>
          <sphereGeometry args={[0.0075,7,5]} />
        </mesh>
      ))}

      {/* ══════════════ SHIRT COLLAR ══════════════ */}
      {S.map(s => (
        <mesh key={s} castShadow
          position={[s*0.062,1.758,0.092]}
          rotation={[0.28,s*-0.48,s*-0.22]}
          material={shirt}
        >
          <boxGeometry args={[0.13,0.034,0.115]} />
        </mesh>
      ))}

      {/* ══════════════ SHOULDERS ══════════════ */}
      {S.map(s => (
        <mesh key={s} castShadow position={[s*0.295,1.69,0]} material={shirt}>
          <sphereGeometry args={[0.108,12,9]} />
        </mesh>
      ))}

      {/* ══════════════ UPPER ARMS (shirt) ══════════════ */}
      {S.map(s => (
        <mesh key={s} castShadow
          position={[s*0.345,1.515,0.01]}
          rotation={[0.07,0,s*0.12]}
          material={shirt}
        >
          <capsuleGeometry args={[0.074,0.3,4,12]} />
        </mesh>
      ))}

      {/* ══════════════ ROLLED SLEEVE CUFFS ══════════════ */}
      {S.map(s => (
        <mesh key={s} castShadow
          position={[s*0.38,1.31,0.02]}
          rotation={[0.1,0,s*0.14]}
          material={shirt}
        >
          <cylinderGeometry args={[0.072,0.065,0.054,14]} />
        </mesh>
      ))}

      {/* ══════════════ FOREARMS (skin) ══════════════ */}
      {S.map(s => (
        <mesh key={s} castShadow
          position={[s*0.402,1.158,0.032]}
          rotation={[0.15,0,s*0.18]}
          material={skin}
        >
          <capsuleGeometry args={[0.053,0.24,4,12]} />
        </mesh>
      ))}

      {/* ══════════════ HANDS ══════════════ */}
      {S.map(s => (
        <group key={s} position={[s*0.422,1.018,0.04]}>
          {/* Palm */}
          <mesh castShadow material={skin}>
            <boxGeometry args={[0.096,0.112,0.036]} />
          </mesh>
          {/* Four fingers */}
          {[-0.032,-0.010,0.012,0.034].map((fx,i) => (
            <mesh key={i} castShadow position={[fx,0.065,0]} material={skin}>
              <capsuleGeometry args={[0.012,0.04,2,6]} />
            </mesh>
          ))}
          {/* Thumb */}
          <mesh castShadow position={[s*-0.052,0.018,0.01]} rotation={[0.1,0,s*0.7]} material={skin}>
            <capsuleGeometry args={[0.018,0.044,2,6]} />
          </mesh>
        </group>
      ))}

      {/* ══════════════ NECK ══════════════ */}
      <mesh castShadow position={[0,1.797,0]} material={skin}>
        <capsuleGeometry args={[0.047,0.092,4,12]} />
      </mesh>

      {/* ══════════════ HEAD ══════════════ */}
      {/* Main cranium */}
      <mesh castShadow position={[0,1.958,0]} material={skin}>
        <sphereGeometry args={[0.138,24,18]} />
      </mesh>
      {/* Cheek / jaw fill */}
      <mesh castShadow position={[0,1.882,0.016]} material={skin}>
        <sphereGeometry args={[0.112,18,14]} />
      </mesh>
      {/* Chin */}
      <mesh castShadow position={[0,1.834,0.072]} material={skin}>
        <sphereGeometry args={[0.056,10,8]} />
      </mesh>
      {/* Cheekbones */}
      {S.map(s => (
        <mesh key={s} castShadow position={[s*0.088,1.924,0.085]} material={skin}>
          <sphereGeometry args={[0.042,10,7]} />
        </mesh>
      ))}

      {/* ══════════════ HAIR ══════════════ */}
      {/* Top cap */}
      <mesh castShadow position={[0,2.022,-0.01]} material={hair}>
        <sphereGeometry args={[0.142,20,14,0,Math.PI*2,0,Math.PI*0.6]} />
      </mesh>
      {/* Side volumes */}
      {S.map(s => (
        <mesh key={s} castShadow position={[s*0.094,1.988,-0.005]} material={hair}>
          <sphereGeometry args={[0.09,12,10,0,Math.PI*2,0,Math.PI*0.72]} />
        </mesh>
      ))}
      {/* Back */}
      <mesh castShadow position={[0,1.935,-0.132]} material={hair}>
        <sphereGeometry args={[0.096,12,8]} />
      </mesh>
      {/* Front styling sweep */}
      <mesh castShadow position={[0.03,2.07,0.062]} rotation={[-0.38,0.12,0]} material={hair}>
        <capsuleGeometry args={[0.044,0.082,3,8]} />
      </mesh>
      {/* Side part definition */}
      <mesh castShadow position={[-0.045,2.052,0.048]} rotation={[-0.25,-0.2,0]} material={hair}>
        <capsuleGeometry args={[0.028,0.065,2,6]} />
      </mesh>

      {/* ══════════════ EARS ══════════════ */}
      {S.map(s => (
        <group key={s} position={[s*0.147,1.932,-0.005]}>
          <mesh castShadow material={skin}>
            <sphereGeometry args={[0.035,10,8]} />
          </mesh>
          <mesh castShadow position={[s*-0.009,0,0.01]} material={skin}>
            <sphereGeometry args={[0.021,8,6]} />
          </mesh>
        </group>
      ))}

      {/* ══════════════ EYEBROWS ══════════════ */}
      {S.map(s => (
        <mesh key={s} castShadow
          position={[s*0.052,1.977,0.128]}
          rotation={[-0.05,s*-0.12,s*0.1]}
          material={hair}
        >
          <capsuleGeometry args={[0.009,0.04,2,6]} />
        </mesh>
      ))}

      {/* ══════════════ EYES ══════════════ */}
      {S.map(s => (
        <group key={s} position={[s*0.052,1.945,0.124]}>
          {/* Eyeball */}
          <mesh castShadow material={eyeW}>
            <sphereGeometry args={[0.026,14,10]} />
          </mesh>
          {/* Iris */}
          <mesh position={[0,0,0.02]} material={iris}>
            <circleGeometry args={[0.017,14]} />
          </mesh>
          {/* Pupil */}
          <mesh position={[0,0,0.022]} material={pupil}>
            <circleGeometry args={[0.009,10]} />
          </mesh>
          {/* Catchlight */}
          <mesh position={[0.007,0.007,0.023]} material={shine}>
            <circleGeometry args={[0.004,6]} />
          </mesh>
          {/* Upper eyelid */}
          <mesh castShadow position={[0,0.013,0.022]} rotation={[0.42,0,0]} material={skin}>
            <capsuleGeometry args={[0.006,0.036,2,6]} />
          </mesh>
          {/* Lower eyelid */}
          <mesh castShadow position={[0,-0.014,0.02]} rotation={[-0.25,0,0]} material={skin}>
            <capsuleGeometry args={[0.005,0.034,2,6]} />
          </mesh>
        </group>
      ))}

      {/* ══════════════ NOSE ══════════════ */}
      {/* Bridge */}
      <mesh castShadow position={[0,1.946,0.13]} material={skin}>
        <capsuleGeometry args={[0.011,0.028,3,8]} />
      </mesh>
      {/* Tip */}
      <mesh castShadow position={[0,1.91,0.145]} material={skin}>
        <sphereGeometry args={[0.019,10,8]} />
      </mesh>
      {/* Nostrils */}
      {S.map(s => (
        <mesh key={s} castShadow position={[s*0.02,1.902,0.138]} material={skin}>
          <sphereGeometry args={[0.013,8,6]} />
        </mesh>
      ))}

      {/* ══════════════ LIPS ══════════════ */}
      {/* Upper lip */}
      <mesh castShadow position={[0,1.876,0.138]} material={lip}>
        <capsuleGeometry args={[0.014,0.052,3,8]} />
      </mesh>
      {/* Lower lip */}
      <mesh castShadow position={[0,1.862,0.141]} material={lip}>
        <sphereGeometry args={[0.02,10,7,0,Math.PI*2,0,Math.PI*0.45]} />
      </mesh>
      {/* Lip crease */}
      <mesh castShadow position={[0,1.869,0.14]} material={skin}>
        <capsuleGeometry args={[0.003,0.042,2,5]} />
      </mesh>

    </group>
  )
}
