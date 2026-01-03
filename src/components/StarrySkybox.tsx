import { useMemo } from 'react'
import { BackSide, BufferGeometry, Float32BufferAttribute } from 'three'

/**
 * ランダムな星空を表示するSkybox
 */
export const StarrySkybox = ({ radius = 500, starCount = 10000 }) => {
  const starsGeometry = useMemo(() => {
    const geometry = new BufferGeometry()
    const positions: number[] = []

    // ランダムな位置に星を配置
    for (let i = 0; i < starCount; i++) {
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      const r = radius * 0.9 + Math.random() * radius * 0.1

      const x = r * Math.sin(phi) * Math.cos(theta)
      const y = r * Math.sin(phi) * Math.sin(theta)
      const z = r * Math.cos(phi)

      positions.push(x, y, z)
    }

    geometry.setAttribute('position', new Float32BufferAttribute(positions, 3))
    return geometry
  }, [radius, starCount])

  return (
    <>
      {/* 背景の球体 */}
      <mesh>
        <sphereGeometry args={[radius, 60, 40]} />
        <meshBasicMaterial color={0x000011} side={BackSide} />
      </mesh>

      {/* 星のポイントクラウド */}
      <points geometry={starsGeometry}>
        <pointsMaterial
          color={0xffffff}
          size={2}
          sizeAttenuation={true}
          transparent={true}
          opacity={0.8}
        />
      </points>
    </>
  )
}
