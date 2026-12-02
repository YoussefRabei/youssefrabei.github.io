import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import { useEffect, useRef } from 'react'
import { Group, MathUtils } from 'three'

function Knot({ animation, scroll }: { animation: boolean; scroll: React.RefObject<number> }) {
  const sculpture = useRef<Group>(null)
  const phase = useRef(0)
  useFrame(({ pointer, camera }, delta) => {
    if (!sculpture.current || !animation) return
    phase.current += Math.min(delta, .05)
    const time = phase.current
    const group = sculpture.current
    group.position.y = Math.sin(time * .72) * .085
    group.rotation.x = MathUtils.damp(group.rotation.x, -.42 + pointer.y * .27 + scroll.current * .12, 3.2, delta)
    group.rotation.y = MathUtils.damp(group.rotation.y, .27 + pointer.x * .48 + Math.sin(time * .22) * .30, 3.2, delta)
    group.rotation.z = .12 + Math.sin(time * .28) * .13
    camera.position.x = MathUtils.damp(camera.position.x, pointer.x * .30, 2.7, delta)
    camera.position.y = MathUtils.damp(camera.position.y, pointer.y * .22 - scroll.current * .33, 2.7, delta)
    camera.lookAt(0, 0, 0)
  })
  return <>
    <Environment resolution={128} frames={1} environmentIntensity={.94}>
      <Lightformer intensity={3.4} color="#fff2cc" position={[-3, 4, 4]} rotation={[0, 0, -.4]} scale={[5, 2, 1]}/>
      <Lightformer intensity={2.1} color="#dce6b5" position={[3, 1, -3]} rotation={[0, Math.PI, .42]} scale={[2, 5, 1]}/>
      <Lightformer intensity={1.35} color="#ccd5ba" position={[4, -2, 2]} rotation={[0, -.9, 0]} scale={[2, 4, 1]}/>
      <Lightformer intensity={.45} color="#c9c6ad" position={[-2, -4, 1]} rotation={[Math.PI / 2, 0, 0]} scale={5}/>
    </Environment>
    <directionalLight position={[-3, 6, 6]} intensity={2.1} color="#f0efcb" />
    <directionalLight position={[4, -1, -4]} intensity={1.25} color="#bac69d" />
    <group ref={sculpture} rotation={[-.42, .27, .12]}>
      <mesh scale={1.12}>
        <torusKnotGeometry args={[1.16, .32, 144, 24, 2, 3]} />
        <meshPhysicalMaterial color="#a7ad86" metalness={.77} roughness={.40} anisotropy={.67} anisotropyRotation={.15} flatShading />
      </mesh>
    </group>
  </>
}

function WatchContext({ onLoss }: { onLoss: () => void }) {
  const canvas = useThree(state => state.gl.domElement)
  useEffect(() => {
    canvas.addEventListener('webglcontextlost', onLoss)
    return () => canvas.removeEventListener('webglcontextlost', onLoss)
  }, [canvas, onLoss])
  return null
}

export default function Studio({ animation, active, scroll, onLoss }: { animation: boolean; active: boolean; scroll: React.RefObject<number>; onLoss: () => void }) {
  return <Canvas
    frameloop={animation && active ? 'always' : 'demand'}
    dpr={[1, 1.45]}
    camera={{ position: [0, 0, 8.2], fov: 38 }}
    gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
  >
    <WatchContext onLoss={onLoss}/>
    <Knot animation={animation} scroll={scroll}/>
  </Canvas>
}
