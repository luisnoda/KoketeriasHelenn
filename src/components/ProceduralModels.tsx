import React, { useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import type {
  PartKey,
  StudioFastenerId,
  StudioMaterialId,
  StudioModelId,
} from '../types';

interface ProceduralModelProps {
  modelId: StudioModelId;
  materialId: StudioMaterialId;
  partColors: Record<PartKey, string>;
  customBeadColors: Record<number, string>;
  highlightedPart: PartKey | null;
  fastenerId: StudioFastenerId;
  autoRotate?: boolean;
  onBeadClick?: (beadIndex: number) => void;
}

/** Generates subtle procedural bump maps so clay, linen, and grosgrain feel tactile */
function createProceduralTexture(type: 'clay' | 'linen' | 'grosgrain'): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, size, size);

    if (type === 'clay') {
      for (let i = 0; i < 3200; i++) {
        const x = Math.random() * size;
        const y = Math.random() * size;
        const v = 110 + Math.floor(Math.random() * 40);
        ctx.fillStyle = `rgb(${v},${v},${v})`;
        ctx.fillRect(x, y, 2, 2);
      }
    } else if (type === 'linen') {
      ctx.strokeStyle = 'rgba(255,255,255,0.16)';
      ctx.lineWidth = 1;
      for (let i = 0; i < size; i += 4) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, size);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(size, i);
        ctx.stroke();
      }
    } else if (type === 'grosgrain') {
      for (let y = 0; y < size; y += 3) {
        ctx.fillStyle = y % 6 === 0 ? 'rgba(255,255,255,0.22)' : 'rgba(0,0,0,0.12)';
        ctx.fillRect(0, y, size, 1.5);
      }
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(3, 3);
  return texture;
}

/** Ear hook + jump ring component for earrings */
const EarringHook: React.FC<{
  position?: [number, number, number];
  color: string;
  highlighted: boolean;
}> = ({ position = [0, 1.15, 0], color, highlighted }) => {
  const matProps = {
    color,
    metalness: 0.86,
    roughness: 0.22,
    emissive: highlighted ? '#FFEAD5' : '#000000',
    emissiveIntensity: highlighted ? 0.35 : 0,
  };

  return (
    <group position={position}>
      <mesh rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.11, 0.022, 14, 32]} />
        <meshStandardMaterial {...matProps} />
      </mesh>
      <mesh position={[0, 0.24, -0.04]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.2, 0.02, 14, 36, Math.PI * 1.35]} />
        <meshStandardMaterial {...matProps} />
      </mesh>
    </group>
  );
};

/** Backing fastener for hair accessories */
const HairFastenerBacking: React.FC<{
  fastenerId: StudioFastenerId;
  backingColor: string;
  highlighted: boolean;
}> = ({ fastenerId, backingColor, highlighted }) => {
  const emissiveProps = {
    emissive: highlighted ? '#FFEAD5' : '#000000',
    emissiveIntensity: highlighted ? 0.3 : 0,
  };

  if (fastenerId === 'soft-elastic') {
    return (
      <mesh position={[0, -0.1, -0.35]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.92, 0.09, 18, 48]} />
        <meshStandardMaterial
          color={backingColor}
          roughness={0.92}
          metalness={0}
          {...emissiveProps}
        />
      </mesh>
    );
  }

  if (fastenerId === 'headband-arch') {
    return (
      <mesh position={[0, -0.95, -0.15]} rotation={[0, 0, -Math.PI * 0.14]}>
        <torusGeometry args={[1.05, 0.095, 18, 56, Math.PI * 1.28]} />
        <meshStandardMaterial
          color={backingColor}
          roughness={0.85}
          metalness={0.02}
          {...emissiveProps}
        />
      </mesh>
    );
  }

  // Default: lined-clip (pinza forrada)
  return (
    <group position={[0, 0, -0.22]}>
      <mesh>
        <boxGeometry args={[1.2, 0.14, 0.08]} />
        <meshStandardMaterial
          color={backingColor}
          roughness={0.8}
          metalness={0.1}
          {...emissiveProps}
        />
      </mesh>
      <mesh position={[0.45, 0.06, -0.03]}>
        <boxGeometry args={[0.35, 0.1, 0.1]} />
        <meshStandardMaterial
          color="#AEB6BF"
          roughness={0.28}
          metalness={0.82}
          {...emissiveProps}
        />
      </mesh>
    </group>
  );
};

export const ProceduralAccessoryModel: React.FC<ProceduralModelProps> = ({
  modelId,
  materialId,
  partColors,
  customBeadColors,
  highlightedPart,
  fastenerId,
  autoRotate = true,
  onBeadClick,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const [hoveredBead, setHoveredBead] = useState<number | null>(null);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    if (autoRotate) {
      groupRef.current.rotation.y += delta * 0.35;
    }
    groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.4) * 0.04;
  });

  const textures = useMemo(() => {
    return {
      clay: createProceduralTexture('clay'),
      linen: createProceduralTexture('linen'),
      grosgrain: createProceduralTexture('grosgrain'),
    };
  }, []);

  const getMaterialProps = (color: string, partKey?: PartKey) => {
    const isHighlighted = partKey !== undefined && highlightedPart === partKey;
    const emissiveProps = {
      emissive: isHighlighted ? '#FFEAD5' : '#000000',
      emissiveIntensity: isHighlighted ? 0.28 : 0,
    };

    switch (materialId) {
      case 'clay':
        return {
          color,
          roughness: 0.82,
          metalness: 0.02,
          bumpMap: textures.clay,
          bumpScale: 0.015,
          ...emissiveProps,
        };
      case 'linen':
        return {
          color,
          roughness: 0.94,
          metalness: 0.0,
          bumpMap: textures.linen,
          bumpScale: 0.025,
          sheen: 0.35,
          sheenRoughness: 0.8,
          ...emissiveProps,
        };
      case 'grosgrain':
        return {
          color,
          roughness: 0.45,
          metalness: 0.05,
          bumpMap: textures.grosgrain,
          bumpScale: 0.02,
          sheen: 0.75,
          sheenRoughness: 0.35,
          ...emissiveProps,
        };
      case 'acrylic':
        return {
          color,
          roughness: 0.08,
          metalness: 0.04,
          clearcoat: 1.0,
          clearcoatRoughness: 0.06,
          transparent: true,
          opacity: 0.88,
          ...emissiveProps,
        };
      case 'beads':
        return {
          color,
          roughness: 0.24,
          metalness: 0.08,
          clearcoat: 0.7,
          clearcoatRoughness: 0.14,
          ...emissiveProps,
        };
    }
  };

  const getHardwareProps = (color: string, partKey: PartKey) => {
    const isHighlighted = highlightedPart === partKey;
    const isMattePainted =
      fastenerId === 'matte-painted' ||
      (color.toLowerCase() !== '#aeb6bf' &&
        color.toLowerCase() !== '#d8dce0' &&
        color.toLowerCase() !== '#8c6d46');
    return {
      color,
      metalness: isMattePainted ? 0.08 : 0.82,
      roughness: isMattePainted ? 0.78 : 0.26,
      emissive: isHighlighted ? '#FFEAD5' : '#000000',
      emissiveIntensity: isHighlighted ? 0.35 : 0,
    };
  };

  // Extruded shapes memoized
  const teardropGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0.85);
    shape.bezierCurveTo(0.22, 0.45, 0.68, -0.05, 0.65, -0.45);
    shape.bezierCurveTo(0.62, -0.92, -0.62, -0.92, -0.65, -0.45);
    shape.bezierCurveTo(-0.68, -0.05, -0.22, 0.45, 0, 0.85);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.14,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.05,
      bevelSegments: 8,
    });
    geo.center();
    return geo;
  }, []);

  const crescentGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.absarc(0, 0, 0.78, Math.PI * 0.22, Math.PI * 1.78, false);
    shape.bezierCurveTo(-0.08, -0.45, -0.08, 0.45, 0.6, 0.5);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.12,
      bevelEnabled: true,
      bevelThickness: 0.05,
      bevelSize: 0.04,
      bevelSegments: 6,
    });
    geo.center();
    return geo;
  }, []);

  const bowLoopGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.bezierCurveTo(0.45, 0.52, 1.08, 0.56, 1.12, 0.05);
    shape.bezierCurveTo(1.14, -0.46, 0.48, -0.46, 0, 0);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.22,
      bevelEnabled: true,
      bevelThickness: 0.09,
      bevelSize: 0.07,
      bevelSegments: 10,
    });
    return geo;
  }, []);

  const bowTailGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.lineTo(0.42, -0.95);
    shape.lineTo(0.18, -0.78);
    shape.lineTo(0.02, -0.98);
    shape.lineTo(-0.08, 0);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.08,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.02,
      bevelSegments: 4,
    });
    return geo;
  }, []);

  return (
    <group ref={groupRef} scale={1.38}>
      {modelId === 'earring-drop' && (
        <group>
          <EarringHook
            position={[0, 1.08, 0]}
            color={partColors.hardwarePiece}
            highlighted={highlightedPart === 'hardwarePiece'}
          />
          {/* Top piece */}
          <mesh position={[0, 0.72, 0]}>
            <sphereGeometry args={[0.24, 32, 32]} />
            <meshPhysicalMaterial {...getMaterialProps(partColors.topPiece, 'topPiece')} />
          </mesh>
          {/* Connector ring */}
          <mesh position={[0, 0.46, 0]}>
            <torusGeometry args={[0.09, 0.02, 12, 24]} />
            <meshStandardMaterial
              {...getHardwareProps(partColors.hardwarePiece, 'hardwarePiece')}
            />
          </mesh>
          {/* Main teardrop */}
          <mesh geometry={teardropGeo} position={[0, -0.35, 0]}>
            <meshPhysicalMaterial {...getMaterialProps(partColors.bodyPiece, 'bodyPiece')} />
          </mesh>
          {/* Detail accent */}
          <mesh position={[0, -0.45, 0.14]}>
            <sphereGeometry args={[0.14, 24, 24]} />
            <meshPhysicalMaterial {...getMaterialProps(partColors.detailPiece, 'detailPiece')} />
          </mesh>
        </group>
      )}

      {modelId === 'earring-hoop' && (
        <group>
          <EarringHook
            position={[0, 1.05, 0]}
            color={partColors.hardwarePiece}
            highlighted={highlightedPart === 'hardwarePiece'}
          />
          {/* Top piece */}
          <mesh position={[0, 0.78, 0]}>
            <sphereGeometry args={[0.15, 24, 24]} />
            <meshPhysicalMaterial {...getMaterialProps(partColors.topPiece, 'topPiece')} />
          </mesh>
          {/* Outer sculpted hoop */}
          <mesh position={[0, 0.05, 0]}>
            <torusGeometry args={[0.72, 0.14, 24, 64]} />
            <meshPhysicalMaterial {...getMaterialProps(partColors.bodyPiece, 'bodyPiece')} />
          </mesh>
          {/* Inner contrasting geometric charm */}
          <mesh position={[0, -0.25, 0]}>
            <cylinderGeometry args={[0.26, 0.26, 0.14, 32]} />
            <meshPhysicalMaterial {...getMaterialProps(partColors.detailPiece, 'detailPiece')} />
          </mesh>
        </group>
      )}

      {modelId === 'earring-moon' && (
        <group>
          <EarringHook
            position={[0, 1.12, 0]}
            color={partColors.hardwarePiece}
            highlighted={highlightedPart === 'hardwarePiece'}
          />
          <mesh position={[0, 0.82, 0]}>
            <sphereGeometry args={[0.16, 24, 24]} />
            <meshPhysicalMaterial {...getMaterialProps(partColors.topPiece, 'topPiece')} />
          </mesh>
          <mesh geometry={crescentGeo} position={[0, 0.08, 0]} rotation={[0, 0, 0.12]}>
            <meshPhysicalMaterial {...getMaterialProps(partColors.bodyPiece, 'bodyPiece')} />
          </mesh>
          <mesh position={[0, -0.72, 0]}>
            <torusGeometry args={[0.08, 0.018, 12, 24]} />
            <meshStandardMaterial
              {...getHardwareProps(partColors.hardwarePiece, 'hardwarePiece')}
            />
          </mesh>
          <mesh position={[0, -0.95, 0]}>
            <sphereGeometry args={[0.18, 32, 32]} />
            <meshPhysicalMaterial {...getMaterialProps(partColors.detailPiece, 'detailPiece')} />
          </mesh>
        </group>
      )}

      {modelId === 'earring-flower' && (
        <group>
          <EarringHook
            position={[0, 1.15, 0]}
            color={partColors.hardwarePiece}
            highlighted={highlightedPart === 'hardwarePiece'}
          />
          {/* Top smaller flower */}
          <group position={[0, 0.62, 0]}>
            {[0, 1, 2, 3, 4].map((i) => {
              const angle = (i * Math.PI * 2) / 5;
              return (
                <mesh
                  key={`top-${i}`}
                  position={[Math.cos(angle) * 0.2, Math.sin(angle) * 0.2, 0]}
                  scale={[1, 1, 0.45]}
                >
                  <sphereGeometry args={[0.16, 24, 24]} />
                  <meshPhysicalMaterial {...getMaterialProps(partColors.topPiece, 'topPiece')} />
                </mesh>
              );
            })}
            <mesh position={[0, 0, 0.08]}>
              <sphereGeometry args={[0.1, 20, 20]} />
              <meshPhysicalMaterial {...getMaterialProps(partColors.detailPiece, 'detailPiece')} />
            </mesh>
          </group>

          {/* Bottom larger flower */}
          <group position={[0, -0.32, 0]}>
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const angle = (i * Math.PI * 2) / 6;
              return (
                <mesh
                  key={`bot-${i}`}
                  position={[Math.cos(angle) * 0.36, Math.sin(angle) * 0.36, 0]}
                  scale={[1, 1, 0.42]}
                >
                  <sphereGeometry args={[0.26, 24, 24]} />
                  <meshPhysicalMaterial {...getMaterialProps(partColors.bodyPiece, 'bodyPiece')} />
                </mesh>
              );
            })}
            <mesh position={[0, 0, 0.1]}>
              <sphereGeometry args={[0.18, 24, 24]} />
              <meshPhysicalMaterial {...getMaterialProps(partColors.detailPiece, 'detailPiece')} />
            </mesh>
          </group>
        </group>
      )}

      {modelId === 'bracelet' && (
        <group rotation={[Math.PI * 0.18, 0, 0]}>
          {/* Inner cord / chain */}
          <mesh>
            <torusGeometry args={[1.05, 0.035, 16, 64]} />
            <meshStandardMaterial {...getHardwareProps(partColors.cordColor, 'cordColor')} />
          </mesh>

          {/* 18 clickable beads split into 3 alternating groups */}
          {Array.from({ length: 18 }).map((_, i) => {
            const angle = (i * Math.PI * 2) / 18;
            const r = 1.05;
            const groupKey: PartKey =
              i % 3 === 0 ? 'beadA' : i % 3 === 1 ? 'beadB' : 'beadC';
            const beadColor = customBeadColors[i] ?? partColors[groupKey];
            const isHovered = hoveredBead === i;

            return (
              <mesh
                key={i}
                position={[Math.cos(angle) * r, Math.sin(angle) * r, 0]}
                scale={isHovered ? 1.15 : 1}
                onClick={(e) => {
                  e.stopPropagation();
                  onBeadClick?.(i);
                }}
                onPointerOver={(e) => {
                  e.stopPropagation();
                  setHoveredBead(i);
                  document.body.style.cursor = 'pointer';
                }}
                onPointerOut={() => {
                  setHoveredBead((prev) => (prev === i ? null : prev));
                  document.body.style.cursor = 'auto';
                }}
              >
                <sphereGeometry args={[groupKey === 'beadC' ? 0.16 : 0.19, 24, 24]} />
                <meshPhysicalMaterial
                  {...getMaterialProps(beadColor, groupKey)}
                  emissive={
                    isHovered || highlightedPart === groupKey ? '#FFEAD5' : '#000000'
                  }
                  emissiveIntensity={isHovered ? 0.4 : highlightedPart === groupKey ? 0.28 : 0}
                />
              </mesh>
            );
          })}

          {/* Central charm (Bead C accent) */}
          <mesh position={[0, -1.28, 0]}>
            <cylinderGeometry args={[0.21, 0.21, 0.08, 32]} />
            <meshPhysicalMaterial {...getMaterialProps(partColors.beadC, 'beadC')} />
          </mesh>

          {/* Clasp */}
          <mesh position={[0, 1.12, 0]}>
            <torusGeometry args={[0.1, 0.025, 12, 24]} />
            <meshStandardMaterial {...getHardwareProps(partColors.cordColor, 'cordColor')} />
          </mesh>
        </group>
      )}

      {modelId === 'bow-classic' && (
        <group>
          {/* Right loop */}
          <mesh geometry={bowLoopGeo} position={[0.04, 0, -0.11]} rotation={[0, 0.16, 0.04]}>
            <meshPhysicalMaterial {...getMaterialProps(partColors.bowMain, 'bowMain')} />
          </mesh>
          {/* Left loop */}
          <mesh
            geometry={bowLoopGeo}
            position={[-0.04, 0, -0.11]}
            rotation={[0, Math.PI - 0.16, -0.04]}
          >
            <meshPhysicalMaterial {...getMaterialProps(partColors.bowMain, 'bowMain')} />
          </mesh>
          {/* Center knot */}
          <mesh position={[0, 0, 0.02]}>
            <cylinderGeometry args={[0.2, 0.2, 0.44, 24]} />
            <meshPhysicalMaterial {...getMaterialProps(partColors.bowKnot, 'bowKnot')} />
          </mesh>
          {/* Two tails (bowSecondary) */}
          <mesh geometry={bowTailGeo} position={[0.08, -0.08, -0.06]} rotation={[0, 0, 0.22]}>
            <meshPhysicalMaterial {...getMaterialProps(partColors.bowSecondary, 'bowSecondary')} />
          </mesh>
          <mesh
            geometry={bowTailGeo}
            position={[-0.08, -0.08, -0.06]}
            rotation={[0, Math.PI, 0.22]}
          >
            <meshPhysicalMaterial {...getMaterialProps(partColors.bowSecondary, 'bowSecondary')} />
          </mesh>
          <HairFastenerBacking
            fastenerId={fastenerId}
            backingColor={partColors.hairBacking}
            highlighted={highlightedPart === 'hairBacking'}
          />
        </group>
      )}

      {modelId === 'bow-boutique' && (
        <group>
          {/* Outer primary loops */}
          <mesh geometry={bowLoopGeo} position={[0.05, 0.12, -0.14]} rotation={[0, 0.2, 0.25]}>
            <meshPhysicalMaterial {...getMaterialProps(partColors.bowMain, 'bowMain')} />
          </mesh>
          <mesh
            geometry={bowLoopGeo}
            position={[-0.05, 0.12, -0.14]}
            rotation={[0, Math.PI - 0.2, -0.25]}
          >
            <meshPhysicalMaterial {...getMaterialProps(partColors.bowMain, 'bowMain')} />
          </mesh>
          <mesh geometry={bowLoopGeo} position={[0.05, -0.12, -0.12]} rotation={[0, 0.2, -0.22]}>
            <meshPhysicalMaterial {...getMaterialProps(partColors.bowMain, 'bowMain')} />
          </mesh>
          <mesh
            geometry={bowLoopGeo}
            position={[-0.05, -0.12, -0.12]}
            rotation={[0, Math.PI - 0.2, 0.22]}
          >
            <meshPhysicalMaterial {...getMaterialProps(partColors.bowMain, 'bowMain')} />
          </mesh>

          {/* Inner secondary accent loops */}
          <mesh
            geometry={bowLoopGeo}
            position={[0.03, 0, 0.04]}
            scale={[0.68, 0.68, 0.72]}
            rotation={[0, 0.12, 0]}
          >
            <meshPhysicalMaterial {...getMaterialProps(partColors.bowSecondary, 'bowSecondary')} />
          </mesh>
          <mesh
            geometry={bowLoopGeo}
            position={[-0.03, 0, 0.04]}
            scale={[0.68, 0.68, 0.72]}
            rotation={[0, Math.PI - 0.12, 0]}
          >
            <meshPhysicalMaterial {...getMaterialProps(partColors.bowSecondary, 'bowSecondary')} />
          </mesh>

          {/* Center wrap */}
          <mesh position={[0, 0, 0.14]}>
            <cylinderGeometry args={[0.22, 0.22, 0.48, 24]} />
            <meshPhysicalMaterial {...getMaterialProps(partColors.bowKnot, 'bowKnot')} />
          </mesh>
          <HairFastenerBacking
            fastenerId={fastenerId}
            backingColor={partColors.hairBacking}
            highlighted={highlightedPart === 'hairBacking'}
          />
        </group>
      )}

      {modelId === 'headband-knot' && (
        <group position={[0, -0.2, 0]}>
          {/* Main headband arch */}
          <mesh rotation={[0, 0, -Math.PI * 0.16]}>
            <torusGeometry args={[1.02, 0.14, 24, 64, Math.PI * 1.32]} />
            <meshPhysicalMaterial {...getMaterialProps(partColors.hairBacking, 'hairBacking')} />
          </mesh>
          {/* Plush twisted knot at top */}
          <group position={[0, 1.08, 0.03]}>
            <mesh rotation={[0.3, 0.2, 0.4]} scale={[1.25, 0.75, 0.85]}>
              <torusGeometry args={[0.24, 0.14, 20, 36]} />
              <meshPhysicalMaterial {...getMaterialProps(partColors.bowMain, 'bowMain')} />
            </mesh>
            <mesh rotation={[-0.3, -0.2, -0.4]} scale={[1.2, 0.75, 0.85]}>
              <torusGeometry args={[0.22, 0.13, 20, 36]} />
              <meshPhysicalMaterial
                {...getMaterialProps(partColors.bowSecondary, 'bowSecondary')}
              />
            </mesh>
            <mesh position={[0, 0, 0.12]}>
              <sphereGeometry args={[0.14, 20, 20]} />
              <meshPhysicalMaterial {...getMaterialProps(partColors.bowKnot, 'bowKnot')} />
            </mesh>
          </group>
        </group>
      )}

      {modelId === 'hair-clips' && (
        <group>
          {[-0.42, 0.42].map((yOffset, idx) => (
            <group key={idx} position={[0, yOffset, 0]}>
              {/* Lined clip base */}
              <mesh>
                <boxGeometry args={[1.65, 0.24, 0.12]} />
                <meshPhysicalMaterial
                  {...getMaterialProps(partColors.hairBacking, 'hairBacking')}
                />
              </mesh>
              {/* Mini sculpted bow accent */}
              <group position={[0.42, 0.04, 0.12]} scale={0.45}>
                <mesh geometry={bowLoopGeo} position={[0.04, 0, -0.1]} rotation={[0, 0.15, 0]}>
                  <meshPhysicalMaterial
                    {...getMaterialProps(
                      idx === 0 ? partColors.bowMain : partColors.bowSecondary,
                      idx === 0 ? 'bowMain' : 'bowSecondary'
                    )}
                  />
                </mesh>
                <mesh
                  geometry={bowLoopGeo}
                  position={[-0.04, 0, -0.1]}
                  rotation={[0, Math.PI - 0.15, 0]}
                >
                  <meshPhysicalMaterial
                    {...getMaterialProps(
                      idx === 0 ? partColors.bowMain : partColors.bowSecondary,
                      idx === 0 ? 'bowMain' : 'bowSecondary'
                    )}
                  />
                </mesh>
                <mesh position={[0, 0, 0.04]}>
                  <sphereGeometry args={[0.24, 20, 20]} />
                  <meshPhysicalMaterial {...getMaterialProps(partColors.bowKnot, 'bowKnot')} />
                </mesh>
              </group>
            </group>
          ))}
        </group>
      )}
    </group>
  );
};
