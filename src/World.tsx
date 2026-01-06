import { RigidBody } from "@react-three/rapier";
import { SpawnPoint } from "@xrift/world-components";
import { Grid } from "@react-three/drei";
import { StarrySkybox } from "./components/StarrySkybox";
import { SolarSystem } from "./components/SolarSystem";

export interface WorldProps {
  position?: [number, number, number];
  scale?: number;
}

/**
 * 宇宙空間に太陽系を配置したワールド
 * - ワールドサイズ: 30x30
 * - 太陽を中央に配置
 * - 地球と月が公転・自転
 */
export const World: React.FC<WorldProps> = ({
  position = [0, 0, 0],
  scale = 1,
}) => {
  const worldSize = 60 * scale;

  return (
    <group position={position} scale={scale}>
      {/* ランダムな星空 */}
      <StarrySkybox radius={500} starCount={10000} />

      {/* 透明な床（プレイヤーが落ちないように） */}
      <RigidBody type="fixed" colliders="cuboid" restitution={0} friction={0.5}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
          <planeGeometry args={[worldSize, worldSize]} />
          <meshBasicMaterial transparent opacity={0} />
        </mesh>
      </RigidBody>

      {/* グリッド表示 */}
      <Grid
        position={[0, 0, 0]}
        args={[worldSize, worldSize]}
        cellSize={1}
        cellThickness={0.5}
        cellColor="#6495ed"
        sectionSize={5}
        sectionThickness={1}
        sectionColor="#4169e1"
        fadeDistance={100}
        fadeStrength={1}
        infiniteGrid={false}
      />

      {/* スポーン位置（太陽から少し離れた位置） */}
      <SpawnPoint position={[0, 0, 15]} yaw={Math.PI} />

      {/* 環境光（微弱） */}
      <ambientLight intensity={0.1} />

      {/* 太陽系 */}
      <SolarSystem />

    </group>
  );
};
