import React, { Suspense, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, Environment, OrbitControls } from '@react-three/drei';
import { motion } from 'framer-motion';
import {
  RotateCw,
  RotateCcw,
  Sparkles,
  Check,
  Plus,
  Wand2,
  PaintBucket,
  Pipette,
  MousePointerClick,
} from 'lucide-react';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import type {
  CustomDesignSpecs,
  PartKey,
  StudioCategoryGroup,
  StudioFastenerId,
  StudioMaterialId,
  StudioModelId,
} from '../types';
import {
  FULL_COLOR_PALETTE,
  HARDWARE_PRESETS,
  HARMONIC_COMBOS,
  getColorName,
  getPartsForModel,
} from '../data/studioPalette';
import { ProceduralAccessoryModel } from './ProceduralModels';

interface Studio3DProps {
  onAddCustomToCart: (specs: CustomDesignSpecs, price: number) => void;
}

const MODELS: {
  id: StudioModelId;
  name: string;
  group: StudioCategoryGroup;
  basePrice: number;
}[] = [
  { id: 'earring-drop', name: 'Zarcillos Gota Orgánica', group: 'bisuteria', basePrice: 28 },
  { id: 'earring-hoop', name: 'Zarcillos Aro Geométrico', group: 'bisuteria', basePrice: 30 },
  { id: 'earring-moon', name: 'Zarcillos Media Luna', group: 'bisuteria', basePrice: 29 },
  { id: 'earring-flower', name: 'Zarcillos Flores Escalonadas', group: 'bisuteria', basePrice: 32 },
  { id: 'bracelet', name: 'Pulsera / Collar Artesanal', group: 'bisuteria', basePrice: 34 },
  { id: 'bow-classic', name: 'Lazo Clásico', group: 'cabello', basePrice: 18 },
  { id: 'bow-boutique', name: 'Lazo Boutique Multicapa', group: 'cabello', basePrice: 22 },
  { id: 'headband-knot', name: 'Cintillo con Nudo / Moño', group: 'cabello', basePrice: 21 },
  { id: 'hair-clips', name: 'Par de Ganchitos / Pinzas', group: 'cabello', basePrice: 16 },
];

const MATERIALS: { id: StudioMaterialId; name: string; desc: string; extra: number }[] = [
  { id: 'clay', name: 'Arcilla Polimérica', desc: 'Mate suave texturizado', extra: 0 },
  { id: 'linen', name: 'Tela de Lino / Algodón', desc: 'Trama textil orgánica', extra: 0 },
  { id: 'grosgrain', name: 'Cinta Satinada / Grosgrain', desc: 'Brillo textil sutil', extra: 1 },
  { id: 'acrylic', name: 'Acrílico / Resina / Plástico', desc: 'Brillante o translúcido', extra: 2 },
  { id: 'beads', name: 'Cuentas / Mostacillas', desc: 'Liso o perlado artesanal', extra: 2 },
];

const FASTENERS: {
  id: StudioFastenerId;
  name: string;
  group: StudioCategoryGroup;
}[] = [
  { id: 'stainless-steel', name: 'Acero Inoxidable', group: 'bisuteria' },
  { id: 'silver-fantasy', name: 'Fantasía Plateada', group: 'bisuteria' },
  { id: 'aged-bronze', name: 'Bronce Envejecido', group: 'bisuteria' },
  { id: 'matte-painted', name: 'Acabado Mate Pintado', group: 'bisuteria' },
  { id: 'soft-elastic', name: 'Banda Elástica Suave (Bebé)', group: 'cabello' },
  { id: 'lined-clip', name: 'Pinza Forrada en Tela (Niña)', group: 'cabello' },
  { id: 'headband-arch', name: 'Diadema / Cintillo', group: 'cabello' },
];

const INITIAL_PART_COLORS: Record<PartKey, string> = {
  topPiece: '#DFB7B2',
  bodyPiece: '#C87D55',
  detailPiece: '#EAE0D2',
  hardwarePiece: '#AEB6BF',
  beadA: '#C87D55',
  beadB: '#EAE0D2',
  beadC: '#8A9A86',
  cordColor: '#8C6D46',
  bowMain: '#DFB7B2',
  bowSecondary: '#EAE0D2',
  bowKnot: '#C87D55',
  hairBacking: '#D8C8B8',
};

export const Studio3D: React.FC<Studio3DProps> = ({ onAddCustomToCart }) => {
  const [group, setGroup] = useState<StudioCategoryGroup>('cabello');
  const [modelId, setModelId] = useState<StudioModelId>('bow-boutique');
  const [materialId, setMaterialId] = useState<StudioMaterialId>('linen');
  const [partColors, setPartColors] = useState<Record<PartKey, string>>(INITIAL_PART_COLORS);
  const [customBeadColors, setCustomBeadColors] = useState<Record<number, string>>({});
  const [activePart, setActivePart] = useState<PartKey>('bowMain');
  const [hoveredPart, setHoveredPart] = useState<PartKey | null>(null);
  const [fastenerId, setFastenerId] = useState<StudioFastenerId>('lined-clip');
  const [autoRotate, setAutoRotate] = useState(true);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const controlsRef = useRef<OrbitControlsImpl | null>(null);

  const currentModel = MODELS.find((m) => m.id === modelId) ?? MODELS[0];
  const currentMaterial = MATERIALS.find((m) => m.id === materialId) ?? MATERIALS[0];
  const availableModels = MODELS.filter((m) => m.group === group);
  const availableFasteners = FASTENERS.filter((f) => f.group === group);
  const currentFastener =
    availableFasteners.find((f) => f.id === fastenerId) ?? availableFasteners[0];

  const modelParts = getPartsForModel(modelId);
  const activePartDef = modelParts.find((p) => p.key === activePart) ?? modelParts[0];
  const activeColorHex = partColors[activePartDef.key] ?? '#C87D55';

  const totalPrice = currentModel.basePrice + currentMaterial.extra;

  const handleModelChange = (nextModelId: StudioModelId) => {
    setModelId(nextModelId);
    const nextParts = getPartsForModel(nextModelId);
    setActivePart(nextParts[0].key);
    if (nextModelId !== 'bracelet') {
      setCustomBeadColors({});
    }
  };

  const handleGroupSwitch = (nextGroup: StudioCategoryGroup) => {
    setGroup(nextGroup);
    setCustomBeadColors({});
    if (nextGroup === 'bisuteria') {
      setModelId('earring-drop');
      setMaterialId('clay');
      setFastenerId('stainless-steel');
      setActivePart('bodyPiece');
    } else {
      setModelId('bow-boutique');
      setMaterialId('linen');
      setFastenerId('lined-clip');
      setActivePart('bowMain');
    }
  };

  const handleSelectColor = (hex: string) => {
    setPartColors((prev) => ({
      ...prev,
      [activePartDef.key]: hex,
    }));
  };

  const handleBeadClick = (beadIndex: number) => {
    setCustomBeadColors((prev) => ({
      ...prev,
      [beadIndex]: activeColorHex,
    }));
  };

  const handleHarmonicCombo = () => {
    const typeKey =
      modelId === 'bracelet'
        ? 'bracelet'
        : group === 'bisuteria'
          ? 'earring'
          : 'hair';
    const combos = HARMONIC_COMBOS[typeKey];
    const randomCombo = combos[Math.floor(Math.random() * combos.length)];
    setPartColors((prev) => ({
      ...prev,
      ...randomCombo,
    }));
    setCustomBeadColors({});
  };

  const handleApplyToAll = () => {
    const colorToApply = activeColorHex;
    const updates: Partial<Record<PartKey, string>> = {};
    modelParts.forEach((p) => {
      if (!p.isHardware) {
        updates[p.key] = colorToApply;
      }
    });
    setPartColors((prev) => ({
      ...prev,
      ...updates,
    }));
    setCustomBeadColors({});
  };

  const handleFastenerChange = (nextFastenerId: StudioFastenerId) => {
    setFastenerId(nextFastenerId);
    if (nextFastenerId === 'stainless-steel') {
      setPartColors((prev) => ({ ...prev, hardwarePiece: '#AEB6BF' }));
    } else if (nextFastenerId === 'silver-fantasy') {
      setPartColors((prev) => ({ ...prev, hardwarePiece: '#D8DCE0' }));
    } else if (nextFastenerId === 'aged-bronze') {
      setPartColors((prev) => ({ ...prev, hardwarePiece: '#8C6D46' }));
    } else if (nextFastenerId === 'matte-painted') {
      setPartColors((prev) => ({ ...prev, hardwarePiece: '#221E1D' }));
    }
  };

  const handleResetView = () => {
    controlsRef.current?.reset();
  };

  const handleAddCustom = () => {
    const specs: CustomDesignSpecs = {
      group,
      modelId: currentModel.id,
      modelName: currentModel.name,
      materialId: currentMaterial.id,
      materialName: currentMaterial.name,
      partColors: modelParts.map((p) => ({
        key: p.key,
        label: p.label,
        color: partColors[p.key],
        colorName: getColorName(partColors[p.key]),
      })),
      customBeadCount:
        modelId === 'bracelet' ? Object.keys(customBeadColors).length : undefined,
      fastenerId: currentFastener.id,
      fastenerName: currentFastener.name,
    };

    onAddCustomToCart(specs, totalPrice);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  const warmColors = FULL_COLOR_PALETTE.filter((c) => c.group === 'calidos');
  const coolColors = FULL_COLOR_PALETTE.filter((c) => c.group === 'frios');
  const neutralColors = FULL_COLOR_PALETTE.filter((c) => c.group === 'neutros');

  return (
    <section id="taller-3d" className="bg-[#FAF6F0] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E8DFD3] bg-[#FFFDF9] px-3.5 py-1 text-[11px] font-semibold tracking-[0.18em] text-[#C87D55] uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            Taller Interactivo 3D
          </span>
          <h2 className="font-serif-editorial mt-3 text-3xl font-medium text-[#2C221E] sm:text-5xl">
            Diseña Cada Detalle en Tiempo Real
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#6E5D55] sm:text-base">
            Pinta cada pieza por separado, explora todo el espectro cromático o elige un color a
            medida. En pulseras y collares, también puedes hacer clic directo sobre cada cuenta.
          </p>
        </motion.div>

        {/* Two-column studio */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Interactive 3D Viewport */}
          <div className="lg:col-span-6">
            <div className="relative h-[390px] w-full overflow-hidden rounded-3xl border border-[#E8DFD3] bg-gradient-to-b from-[#FFFDF9] to-[#F3ECE1] shadow-sm sm:h-[490px] lg:sticky lg:top-24 lg:h-[620px]">
              {/* Top left live label */}
              <div className="pointer-events-none absolute top-4 left-4 z-10 flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-[#E8DFD3] bg-[#FFFDF9]/90 px-3 py-1 text-[11px] font-medium text-[#2C221E] backdrop-blur-xs">
                  {currentModel.name}
                </span>
                <span className="rounded-full bg-[#2C221E]/90 px-3 py-1 text-[11px] font-medium text-[#FAF6F0]">
                  {currentMaterial.name}
                </span>
              </div>

              {/* Top right viewport controls */}
              <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setAutoRotate((prev) => !prev)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-medium transition-colors backdrop-blur-xs ${
                    autoRotate
                      ? 'border-[#C87D55] bg-[#C87D55] text-[#FFFDF9]'
                      : 'border-[#E8DFD3] bg-[#FFFDF9]/90 text-[#2C221E]'
                  }`}
                  title="Alternar rotación automática"
                >
                  <RotateCw className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Auto</span>
                </button>
                <button
                  type="button"
                  onClick={handleResetView}
                  className="inline-flex items-center gap-1 rounded-full border border-[#E8DFD3] bg-[#FFFDF9]/90 p-1.5 text-[#2C221E] transition-colors hover:border-[#C87D55] backdrop-blur-xs"
                  title="Restablecer vista"
                  aria-label="Restablecer vista 3D"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Active part indicator pill */}
              <div className="pointer-events-none absolute bottom-11 left-4 z-10 flex items-center gap-2 rounded-full border border-[#E8DFD3] bg-[#FFFDF9]/90 px-3 py-1.5 text-[11px] text-[#2C221E] shadow-xs backdrop-blur-xs">
                <span
                  className="h-3 w-3 rounded-full border border-[#2C221E]/20"
                  style={{ backgroundColor: activeColorHex }}
                />
                <span>
                  Pintando: <strong>{activePartDef.label}</strong>
                </span>
              </div>

              {/* 3D Canvas */}
              <Canvas
                dpr={[1, 2]}
                camera={{ position: [0, 0.12, 3.25], fov: 38 }}
                className="touch-none"
              >
                <ambientLight intensity={0.75} />
                <directionalLight position={[4, 6, 5]} intensity={1.15} color="#FFF8EE" />
                <directionalLight position={[-4, 2, -3]} intensity={0.45} color="#F2D7CE" />
                <Suspense fallback={null}>
                  <Environment preset="apartment" />
                  <ProceduralAccessoryModel
                    modelId={modelId}
                    materialId={materialId}
                    partColors={partColors}
                    customBeadColors={customBeadColors}
                    highlightedPart={hoveredPart ?? activePartDef.key}
                    fastenerId={currentFastener.id}
                    autoRotate={autoRotate}
                    onBeadClick={handleBeadClick}
                  />
                  <ContactShadows
                    position={[0, -1.65, 0]}
                    opacity={0.28}
                    scale={6}
                    blur={2.4}
                    far={4}
                    color="#2C221E"
                  />
                </Suspense>
                <OrbitControls
                  ref={controlsRef}
                  enablePan={false}
                  minDistance={1.9}
                  maxDistance={5.5}
                  dampingFactor={0.07}
                />
              </Canvas>

              {/* Bottom hint */}
              <div className="pointer-events-none absolute inset-x-0 bottom-3 text-center">
                <span className="rounded-full bg-[#FFFDF9]/85 px-3 py-1 text-[11px] text-[#6E5D55] backdrop-blur-xs">
                  {modelId === 'bracelet'
                    ? 'Arrastra para rotar • Haz clic sobre una pelotita para pintarla'
                    : 'Arrastra para rotar • Pellizca o usa scroll para acercar'}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Step-by-step Configurator */}
          <div className="rounded-3xl border border-[#E8DFD3] bg-[#FFFDF9] p-5 shadow-xs sm:p-7 lg:col-span-6">
            {/* Step 1: Category Group & Model */}
            <div>
              <span className="text-[11px] font-semibold tracking-[0.16em] text-[#C87D55] uppercase">
                Paso 1 • Línea & Modelo
              </span>
              <div className="mt-2.5 grid grid-cols-2 gap-2 rounded-2xl bg-[#FAF6F0] p-1.5">
                <button
                  type="button"
                  onClick={() => handleGroupSwitch('bisuteria')}
                  className={`rounded-xl py-2.5 text-xs font-semibold transition-all ${
                    group === 'bisuteria'
                      ? 'bg-[#2C221E] text-[#FAF6F0] shadow-xs'
                      : 'text-[#6E5D55] hover:text-[#2C221E]'
                  }`}
                >
                  Bisutería Artesanal
                </button>
                <button
                  type="button"
                  onClick={() => handleGroupSwitch('cabello')}
                  className={`rounded-xl py-2.5 text-xs font-semibold transition-all ${
                    group === 'cabello'
                      ? 'bg-[#2C221E] text-[#FAF6F0] shadow-xs'
                      : 'text-[#6E5D55] hover:text-[#2C221E]'
                  }`}
                >
                  Cabello (Niñas y Bebés)
                </button>
              </div>

              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {availableModels.map((m) => {
                  const active = m.id === modelId;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => handleModelChange(m.id)}
                      className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs transition-all ${
                        active
                          ? 'border-[#C87D55] bg-[#C87D55]/10 font-semibold text-[#2C221E]'
                          : 'border-[#E8DFD3] bg-[#FAF6F0]/50 text-[#6E5D55] hover:border-[#C87D55]/50'
                      }`}
                    >
                      <span className="pr-2">{m.name}</span>
                      <span className="shrink-0 text-[11px] font-semibold text-[#2C221E]">
                        ${m.basePrice}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Material & Texture */}
            <div className="mt-6 border-t border-[#E8DFD3] pt-5">
              <span className="text-[11px] font-semibold tracking-[0.16em] text-[#C87D55] uppercase">
                Paso 2 • Material y Textura
              </span>
              <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {MATERIALS.map((mat) => {
                  const active = mat.id === materialId;
                  return (
                    <button
                      key={mat.id}
                      type="button"
                      onClick={() => setMaterialId(mat.id)}
                      className={`flex items-center justify-between rounded-xl border px-3 py-2 text-left transition-all ${
                        active
                          ? 'border-[#2C221E] bg-[#2C221E] text-[#FAF6F0]'
                          : 'border-[#E8DFD3] bg-[#FAF6F0]/50 text-[#2C221E] hover:border-[#C87D55]'
                      }`}
                    >
                      <div>
                        <p className="text-xs font-semibold">{mat.name}</p>
                        <p
                          className={`text-[10px] ${
                            active ? 'text-[#FAF6F0]/75' : 'text-[#6E5D55]'
                          }`}
                        >
                          {mat.desc}
                        </p>
                      </div>
                      <span className="text-[11px] font-medium">
                        {mat.extra > 0 ? `+$${mat.extra}` : 'Incl.'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Multi-Component Part Coloring + Full Spectrum Palette */}
            <div className="mt-6 border-t border-[#E8DFD3] pt-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-semibold tracking-[0.16em] text-[#C87D55] uppercase">
                  Paso 3 • Color por Partes
                </span>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={handleHarmonicCombo}
                    className="inline-flex items-center gap-1 rounded-full border border-[#E8DFD3] bg-[#FAF6F0] px-2.5 py-1 text-[11px] font-medium text-[#2C221E] transition-colors hover:border-[#C87D55] hover:text-[#C87D55]"
                  >
                    <Wand2 className="h-3 w-3" />
                    Combinar tonos
                  </button>
                  <button
                    type="button"
                    onClick={handleApplyToAll}
                    className="inline-flex items-center gap-1 rounded-full border border-[#E8DFD3] bg-[#FAF6F0] px-2.5 py-1 text-[11px] font-medium text-[#2C221E] transition-colors hover:border-[#C87D55] hover:text-[#C87D55]"
                  >
                    <PaintBucket className="h-3 w-3" />
                    Aplicar a toda la pieza
                  </button>
                </div>
              </div>

              {/* Sub-part selector */}
              <div className="mt-3 grid grid-cols-2 gap-2">
                {modelParts.map((part) => {
                  const isActive = activePartDef.key === part.key;
                  const currentHex = partColors[part.key];
                  return (
                    <button
                      key={part.key}
                      type="button"
                      onClick={() => setActivePart(part.key)}
                      onMouseEnter={() => setHoveredPart(part.key)}
                      onMouseLeave={() => setHoveredPart(null)}
                      className={`flex items-center gap-2.5 rounded-xl border p-2.5 text-left transition-all ${
                        isActive
                          ? 'border-[#C87D55] bg-[#C87D55]/10 shadow-xs'
                          : 'border-[#E8DFD3] bg-[#FAF6F0]/60 hover:border-[#C87D55]/60'
                      }`}
                    >
                      <span
                        className="h-6 w-6 shrink-0 rounded-full border border-[#2C221E]/20 shadow-xs"
                        style={{ backgroundColor: currentHex }}
                      />
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-[#2C221E]">
                          {part.label}
                        </p>
                        <p className="truncate text-[10px] text-[#6E5D55]">
                          {getColorName(currentHex)}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {modelId === 'bracelet' && (
                <div className="mt-2.5 flex items-center justify-between gap-2 rounded-xl border border-[#8A9A86]/35 bg-[#8A9A86]/10 px-3 py-2 text-[11px] text-[#2C221E]">
                  <span className="inline-flex items-center gap-1.5">
                    <MousePointerClick className="h-3.5 w-3.5 shrink-0 text-[#8A9A86]" />
                    Haz clic en cualquier pelotita en 3D para pintarla con el color activo.
                  </span>
                  {Object.keys(customBeadColors).length > 0 && (
                    <button
                      type="button"
                      onClick={() => setCustomBeadColors({})}
                      className="shrink-0 font-semibold text-[#C87D55] underline"
                    >
                      Limpiar ({Object.keys(customBeadColors).length})
                    </button>
                  )}
                </div>
              )}

              {/* Active Color Picker Panel */}
              <div className="mt-3.5 rounded-2xl border border-[#E8DFD3] bg-[#FAF6F0]/80 p-3.5">
                <div className="mb-2.5 flex items-center justify-between">
                  <span className="text-xs font-medium text-[#2C221E]">
                    Elige tono para <strong className="text-[#C87D55]">{activePartDef.label}</strong>
                  </span>
                  <span className="text-[11px] font-medium text-[#6E5D55]">
                    {getColorName(activeColorHex)}
                  </span>
                </div>

                {/* Hardware quick presets when a hardware part is selected */}
                {activePartDef.isHardware && (
                  <div className="mb-3">
                    <p className="mb-1.5 text-[10px] font-semibold tracking-wider text-[#6E5D55] uppercase">
                      Acabados de herraje
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {HARDWARE_PRESETS.map((swatch) => {
                        const active = swatch.hex.toLowerCase() === activeColorHex.toLowerCase();
                        return (
                          <button
                            key={`hw-${swatch.hex}`}
                            type="button"
                            onClick={() => handleSelectColor(swatch.hex)}
                            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] transition-all ${
                              active
                                ? 'border-[#2C221E] bg-[#2C221E] text-[#FAF6F0]'
                                : 'border-[#E8DFD3] bg-[#FFFDF9] text-[#2C221E] hover:border-[#C87D55]'
                            }`}
                          >
                            <span
                              className="h-3 w-3 rounded-full border border-[#2C221E]/20"
                              style={{ backgroundColor: swatch.hex }}
                            />
                            {swatch.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Full chromatic spectrum swatches */}
                <div className="space-y-2.5">
                  <div>
                    <p className="mb-1 text-[10px] font-semibold tracking-wider text-[#6E5D55] uppercase">
                      Cálidos
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {warmColors.map((swatch) => {
                        const active = swatch.hex.toLowerCase() === activeColorHex.toLowerCase();
                        return (
                          <button
                            key={swatch.hex}
                            type="button"
                            onClick={() => handleSelectColor(swatch.hex)}
                            title={swatch.name}
                            aria-label={swatch.name}
                            className={`h-6 w-6 rounded-full border transition-transform ${
                              active
                                ? 'scale-115 border-2 border-[#2C221E] ring-2 ring-[#C87D55]/40'
                                : 'border-[#2C221E]/15 hover:scale-110'
                            }`}
                            style={{ backgroundColor: swatch.hex }}
                          />
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <p className="mb-1 text-[10px] font-semibold tracking-wider text-[#6E5D55] uppercase">
                      Fríos
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {coolColors.map((swatch) => {
                        const active = swatch.hex.toLowerCase() === activeColorHex.toLowerCase();
                        return (
                          <button
                            key={swatch.hex}
                            type="button"
                            onClick={() => handleSelectColor(swatch.hex)}
                            title={swatch.name}
                            aria-label={swatch.name}
                            className={`h-6 w-6 rounded-full border transition-transform ${
                              active
                                ? 'scale-115 border-2 border-[#2C221E] ring-2 ring-[#C87D55]/40'
                                : 'border-[#2C221E]/15 hover:scale-110'
                            }`}
                            style={{ backgroundColor: swatch.hex }}
                          />
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <p className="mb-1 text-[10px] font-semibold tracking-wider text-[#6E5D55] uppercase">
                      Pasteles y Neutros
                    </p>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {neutralColors.map((swatch) => {
                        const active = swatch.hex.toLowerCase() === activeColorHex.toLowerCase();
                        return (
                          <button
                            key={swatch.hex}
                            type="button"
                            onClick={() => handleSelectColor(swatch.hex)}
                            title={swatch.name}
                            aria-label={swatch.name}
                            className={`h-6 w-6 rounded-full border transition-transform ${
                              active
                                ? 'scale-115 border-2 border-[#2C221E] ring-2 ring-[#C87D55]/40'
                                : 'border-[#2C221E]/20 hover:scale-110'
                            }`}
                            style={{ backgroundColor: swatch.hex }}
                          />
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Free Custom Color Picker */}
                <div className="mt-3 flex items-center justify-between border-t border-[#E8DFD3] pt-3">
                  <label
                    htmlFor="custom-color-picker"
                    className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[#2C221E]"
                  >
                    <Pipette className="h-3.5 w-3.5 text-[#C87D55]" />
                    Color libre / a medida
                  </label>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] text-[#6E5D55]">
                      {activeColorHex.toUpperCase()}
                    </span>
                    <input
                      id="custom-color-picker"
                      type="color"
                      value={activeColorHex}
                      onChange={(e) => handleSelectColor(e.target.value)}
                      className="h-7 w-10 cursor-pointer rounded-lg border border-[#E8DFD3] bg-[#FFFDF9] p-0.5"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Step 4: Fastener / Hardware */}
            <div className="mt-6 border-t border-[#E8DFD3] pt-5">
              <span className="text-[11px] font-semibold tracking-[0.16em] text-[#C87D55] uppercase">
                Paso 4 • Acabado y Sujeción
              </span>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {availableFasteners.map((f) => {
                  const active = f.id === currentFastener.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => handleFastenerChange(f.id)}
                      className={`rounded-full border px-3.5 py-2 text-xs font-medium transition-all ${
                        active
                          ? 'border-[#8A9A86] bg-[#8A9A86] text-[#FFFDF9]'
                          : 'border-[#E8DFD3] bg-[#FAF6F0] text-[#6E5D55] hover:border-[#8A9A86]'
                      }`}
                    >
                      {f.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Summary & Add to Cart */}
            <div className="mt-7 border-t border-[#E8DFD3] pt-5">
              <div className="mb-4 flex items-baseline justify-between">
                <span className="text-xs font-medium text-[#6E5D55]">
                  Precio de tu diseño único
                </span>
                <span className="font-serif-editorial text-3xl font-semibold text-[#2C221E]">
                  ${totalPrice.toFixed(2)}
                </span>
              </div>

              <motion.button
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={handleAddCustom}
                className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-xs font-semibold tracking-[0.14em] uppercase shadow-sm transition-colors ${
                  addedFeedback
                    ? 'bg-[#8A9A86] text-[#FFFDF9]'
                    : 'bg-[#C87D55] text-[#FFFDF9] hover:bg-[#2C221E]'
                }`}
              >
                {addedFeedback ? (
                  <>
                    <Check className="h-4 w-4" />
                    ¡Diseño agregado a tu bolsa!
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4" />
                    Agregar diseño personalizado al carrito
                  </>
                )}
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
