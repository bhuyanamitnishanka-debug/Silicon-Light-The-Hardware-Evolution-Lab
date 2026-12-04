import React, { useEffect, useRef, useState } from 'react';
import { Monitor, RotateCcw } from 'lucide-react';
import {
  LOGICAL_HEIGHT,
  LOGICAL_WIDTH,
  drawBlueprintGrid,
  drawRoundedRect,
  prepareCanvas,
} from '../../utils/canvasHelpers';

const COLS = 22;
const ROWS = 14;
const TOTAL_CELLS = COLS * ROWS;

function getTargetPixelColor(col: number, row: number): string {
  const cx = (col - (COLS - 1) / 2) / (COLS / 2);
  const cy = (row - (ROWS - 1) / 2) / (ROWS / 2);
  const dist = Math.hypot(cx, cy);

  if (dist < 0.42) {
    return '#38bdf8';
  }
  if (dist < 0.72) {
    return (col + row) % 2 === 0 ? '#fbbf24' : '#f59e0b';
  }
  return `hsl(${205 + ((col * 12 + row * 18) % 90)}, 75%, 52%)`;
}

export const CrtLab: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [beamHz, setBeamHz] = useState<number>(12);
  const [persistence, setPersistence] = useState<boolean>(true);

  const stateRef = useRef({ beamHz, persistence });
  stateRef.current = { beamHz, persistence };

  const scanIndexRef = useRef<number>(0);
  const cellGlowRef = useRef<Float32Array>(new Float32Array(TOTAL_CELLS));

  useEffect(() => {
    let rafId = 0;

    const render = () => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = prepareCanvas(canvas);
        if (ctx) {
          const { beamHz: hz, persistence: persist } = stateRef.current;
          const glows = cellGlowRef.current;

          // Decay existing phosphor glow each frame
          const decayRate = persist ? 0.94 : 0.62;
          for (let i = 0; i < TOTAL_CELLS; i++) {
            glows[i] *= decayRate;
          }

          // Advance electron beam based on Hz slider (1Hz = ~0.4 steps/frame, 60Hz = ~22 steps/frame)
          const stepsPerFrame = Math.max(1, Math.round((hz / 60) * 26));
          for (let s = 0; s < stepsPerFrame; s++) {
            scanIndexRef.current = (scanIndexRef.current + 1) % TOTAL_CELLS;
            glows[scanIndexRef.current] = 1.0;
          }

          const currentCol = scanIndexRef.current % COLS;
          const currentRow = Math.floor(scanIndexRef.current / COLS);

          ctx.clearRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
          drawBlueprintGrid(ctx, 28);

          // CRT Glass Tube Funnel (Left)
          const gunX = 56;
          const gunY = 200;
          const screenX = 215;
          const screenY = 58;
          const screenW = 440;
          const screenH = 284;

          ctx.fillStyle = 'rgba(15, 28, 48, 0.7)';
          ctx.strokeStyle = '#334c70';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(gunX - 18, gunY - 22);
          ctx.lineTo(135, gunY - 26);
          ctx.lineTo(screenX, screenY);
          ctx.lineTo(screenX, screenY + screenH);
          ctx.lineTo(135, gunY + 26);
          ctx.lineTo(gunX - 18, gunY + 22);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          // Electron Gun Cathode + Magnetic Deflection Coils
          drawRoundedRect(ctx, gunX - 14, gunY - 14, 48, 28, 4);
          ctx.fillStyle = '#475569';
          ctx.fill();
          ctx.fillStyle = '#fbbf24';
          ctx.fillRect(gunX - 10, gunY - 5, 10, 10);

          // Deflection coils
          ctx.fillStyle = '#b45309';
          ctx.fillRect(118, gunY - 30, 18, 12);
          ctx.fillRect(118, gunY + 18, 18, 12);

          ctx.fillStyle = '#cbd5e1';
          ctx.font = '600 11px "Plus Jakarta Sans", sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('Electron Gun', gunX + 12, gunY + 46);
          ctx.fillStyle = '#94a3b8';
          ctx.font = '10px "JetBrains Mono", monospace';
          ctx.fillText('Deflection', 127, gunY + 46);

          // Phosphor Glass Screen Bezel
          drawRoundedRect(ctx, screenX - 6, screenY - 6, screenW + 12, screenH + 12, 12);
          ctx.fillStyle = '#060c17';
          ctx.fill();
          ctx.strokeStyle = '#38bdf8';
          ctx.lineWidth = 2;
          ctx.stroke();

          // Render Phosphor Pixel Triads
          const padX = 16;
          const padY = 16;
          const cellW = (screenW - padX * 2) / COLS;
          const cellH = (screenH - padY * 2) / ROWS;

          for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
              const idx = r * COLS + c;
              const alpha = glows[idx];
              const px = screenX + padX + c * cellW;
              const py = screenY + padY + r * cellH;

              if (alpha > 0.04) {
                ctx.save();
                ctx.globalAlpha = Math.min(1, alpha);
                ctx.fillStyle = getTargetPixelColor(c, r);
                ctx.fillRect(px + 1.5, py + 1.5, cellW - 3, cellH - 3);
                ctx.restore();
              } else {
                ctx.fillStyle = '#0c1526';
                ctx.fillRect(px + 1.5, py + 1.5, cellW - 3, cellH - 3);
              }
            }
          }

          // Active Electron Beam Target Coordinates
          const targetX = screenX + padX + currentCol * cellW + cellW / 2;
          const targetY = screenY + padY + currentRow * cellH + cellH / 2;

          // Beam trace from Electron Gun through coils to active phosphor cell
          ctx.strokeStyle = 'rgba(56, 189, 248, 0.85)';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(gunX + 34, gunY);
          ctx.lineTo(127, gunY);
          ctx.lineTo(targetX, targetY);
          ctx.stroke();

          // Glowing beam impact dot
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(targetX, targetY, 5, 0, Math.PI * 2);
          ctx.fill();

          // Frame Buffer / Scanline telemetry
          ctx.textAlign = 'left';
          ctx.fillStyle = '#94a3b8';
          ctx.font = '11px "JetBrains Mono", monospace';
          ctx.fillText(
            `REFRESH: ${hz} Hz · LINE: ${String(currentRow + 1).padStart(2, '0')}/${ROWS} · PHOSPHOR: ${persist ? 'ON' : 'OFF'}`,
            24,
            28,
          );
        }
      }
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const isSmooth = beamHz >= 48 && persistence;

  return (
    <div className="flex flex-col gap-4">
      <div className="relative overflow-hidden rounded-xl border border-[#1e2d45] bg-[#050b15]">
        <canvas ref={canvasRef} className="block aspect-[7/4] w-full touch-none" />
      </div>

      {/* Controls */}
      <div className="flex flex-col gap-4 rounded-xl border border-[#1e2d45] bg-[#0c1424] p-4 sm:flex-row sm:items-center sm:justify-between">
        <label className="flex flex-1 flex-col gap-2">
          <div className="flex items-center justify-between text-xs font-medium text-slate-300">
            <span>Electron Beam Sweep Speed</span>
            <span className="font-mono-tabular text-sky-400">
              {beamHz} Hz ({beamHz >= 48 ? 'Smooth 60Hz-class' : 'Visible Raster Flicker'})
            </span>
          </div>
          <input
            type="range"
            min={1}
            max={60}
            value={beamHz}
            onChange={(e) => setBeamHz(Number(e.target.value))}
            className="lab-slider w-full"
          />
        </label>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setPersistence((p) => !p)}
            aria-pressed={persistence}
            className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              persistence
                ? 'border-sky-400/60 bg-sky-400/15 text-sky-300'
                : 'border-slate-700 bg-slate-800/70 text-slate-300 hover:text-white'
            }`}
          >
            Phosphor Persistence: {persistence ? 'ON' : 'OFF'}
          </button>

          <button
            type="button"
            onClick={() => {
              setBeamHz(12);
              setPersistence(true);
            }}
            aria-label="Reset CRT sweep settings"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/70 px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-sky-400/50 whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Dual-coded status */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#1e2d45] bg-[#0a111f] px-4 py-3 text-xs font-mono-tabular">
        <span
          className={`inline-flex items-center gap-2 font-medium ${
            isSmooth ? 'text-emerald-400' : 'text-amber-400'
          }`}
        >
          <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            {isSmooth
              ? 'PERSISTENCE OF VISION — Frame Buffer feeds smooth 60Hz image'
              : 'LOW SWEEP / DECAY — Eye detects single sweeping disco beam'}
          </span>
        </span>
      </div>
    </div>
  );
};
