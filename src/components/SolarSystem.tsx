import { useXRift } from '@xrift/world-components'
import { useFrame } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import { useRef } from 'react'
import type { Group, Mesh } from 'three'

/**
 * 太陽系コンポーネント
 * 太陽、地球、月の自転と公転をアニメーション
 * 
 * アニメーション速度:
 * - 1年（地球の公転周期）= 10分 = 600秒
 * - 1フレームあたりの角度増加 = (2π / 600) / 60 ≈ 0.000174 rad/frame (60fps想定)
 */
export const SolarSystem = () => {
  const { baseUrl } = useXRift()
  
  // テクスチャ読み込み
  const [sunTexture, earthTexture, moonTexture] = useTexture([
    `${baseUrl}textures/sun.jpg`,
    `${baseUrl}textures/earth.jpg`,
    `${baseUrl}textures/moon.jpg`,
  ])

  // 参照
  const sunRef = useRef<Mesh>(null)
  const earthGroupRef = useRef<Group>(null)
  const earthRef = useRef<Mesh>(null)
  const moonGroupRef = useRef<Group>(null)
  const moonRef = useRef<Mesh>(null)

  // アニメーション
  // 1年 = 10分 = 600秒
  // 60fps想定で 600 * 60 = 36000フレーム
  // 1周 = 2π なので、1フレームあたり 2π / 36000 ≈ 0.000174 rad
  const FPS = 60
  const YEAR_SECONDS = 600
  const FRAMES_PER_YEAR = YEAR_SECONDS * FPS
  const DEG2RAD = Math.PI / 180
  const MOON_ORBIT_INCLINATION = 5.145 * DEG2RAD
  const MOON_INITIAL_ROTATION = Math.PI / 0.8
  const EARTH_ORBIT_SPEED = (Math.PI * 2) / FRAMES_PER_YEAR // 地球の公転速度（フレーム基準）
  const MOON_ORBIT_SPEED = EARTH_ORBIT_SPEED * 13.37 // 月の公転速度（地球の約13.37倍速）
  const SUN_ROTATION_SPEED = EARTH_ORBIT_SPEED * 0.15 // 太陽の自転速度（実際の約25日周期に近似）
  const EARTH_ROTATION_SPEED = (Math.PI * 2) / (10 * FPS) // 地球の自転（1日=10秒）
  const EARTH_AXIAL_TILT = 23.44 * DEG2RAD // 地球の自転軸傾斜（約23.44°）

  useFrame((_state, delta) => {
    // 太陽の自転
    if (sunRef.current) {
      sunRef.current.rotation.y += SUN_ROTATION_SPEED * delta * FPS
    }

    // 地球の公転
    if (earthGroupRef.current) {
      earthGroupRef.current.rotation.y += EARTH_ORBIT_SPEED * delta * FPS
    }

    // 地球の自転
    if (earthRef.current) {
      earthRef.current.rotation.y += EARTH_ROTATION_SPEED * delta * FPS
    }

    // 月の公転
    if (moonGroupRef.current) {
      moonGroupRef.current.rotation.y += MOON_ORBIT_SPEED * delta * FPS
    }

    // 月の自転（公転と同期して常に地球に同じ面を向ける = 自転させない）
    // moonRef の回転は更新しない
  })

  return (
    <group>
      {/* 太陽（中央） */}
      <mesh ref={sunRef} position={[0, 2, 0]}>
        <sphereGeometry args={[3, 64, 64]} />
        <meshStandardMaterial
          map={sunTexture}
          emissive={0xffaa00}
          emissiveIntensity={0.5}
        />
      </mesh>

      {/* 太陽光源 */}
      <pointLight 
        position={[0, 2, 0]} 
        intensity={100} 
        distance={100} 
        decay={2}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={0.5}
        shadow-camera-far={50}
      />

      {/* 地球の公転グループ */}
      <group ref={earthGroupRef}>
        {/* 地球 */}
        <mesh 
          ref={earthRef} 
          position={[12, 2, 0]} 
          rotation={[EARTH_AXIAL_TILT, 0, 0]} 
          castShadow 
          receiveShadow
        >
          <sphereGeometry args={[1, 64, 64]} />
          <meshStandardMaterial
            map={earthTexture}
            emissive="#111111"
            emissiveIntensity={0.9}
          />
        </mesh>

        {/* 月の公転グループ（軌道傾斜 5.145°） */}
        <group
          ref={moonGroupRef}
          position={[12, 2, 0]}
          rotation={[MOON_ORBIT_INCLINATION, 0, 0]}
        >
          {/* 月 */}
          <mesh 
            ref={moonRef} 
            position={[2.5, 0, 0]} 
            rotation={[0, MOON_INITIAL_ROTATION, 0]}
            castShadow 
            receiveShadow
          >
            <sphereGeometry args={[0.27, 32, 32]} />
            <meshStandardMaterial map={moonTexture} />
          </mesh>
        </group>
      </group>
    </group>
  )
}
