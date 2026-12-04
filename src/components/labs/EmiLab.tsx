import React, { useEffect, useRef, useState } from 'react';
import { AlertTriangle, CheckCircle2, RotateCcw } from 'lucide-react';
import {
  LOGICAL_HEIGHT,
  LOGICAL_WIDTH,
  drawBlueprintGrid,
  drawRoundedRect,
  getLogicalPoint,
  prepareCanvas,
} from '../../utils/canvasHelpers';

interface PcbHotspot {
  id: string;
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
  baseEmission: number;
  harmonicFreqIndex: number;
}

const PCB_HOTSPOTS: PcbHotspot[] = [
  { id: 'vrm', label: 'VRM Power', x: 60, y: 88, w: 42, h: 175, baseEmission: 44, harmonicFreqIndex: 18 },
  { id: 'gpu', label: 'GPU Die', x: 136, y: 120, w: 94, h: 94, baseEmission: 52, harmonicFreqIndex: 52 },
  { id: 'vram', label: 'GDDR6X VRAM', x: 248, y: 102, w: 36, h: 136, baseEmission: 40, harmonicFreqIndex: 68 },
  { id: 'clk', label: 'Clock Crystal', x: 146, y: 244, w: 72, h: 32, baseEmission: 56, harmonicFreqIndex: 36 },
];

const FCC_LIMIT_DBUV = 60;

function computePeakDbUv(px: number, py: number): { peakDb: number; nearestName: string } {
  let maxContribution = 28;
  let nearestName = 'Ground Plane';

  for (const spot of PCB_HOTSPOTS) {
    const cx = spot.x + spot.w / 2;
    const cy = spot.y + spot.h / 2;
    const dist = Math.hypot(px - cx, py - cy);
    const radius = Math.max(spot.w, spot.h) * 0.72;
    const falloff = Math.max(0, 1 - dist / (radius + 46));
    const emission = 28 + spot.baseEmission * Math.pow(falloff, 1.35);
    if (emission > maxContribution) {
      maxContribution = emission;
      nearestName = falloff > 0.35 ? spot.label : 'Board Edge';
    }
  }
  return { peakDb: Math.round(maxContribution), nearestName };
}

export const EmiLab: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [probe, setProbe] = useState<{ x: number; y: number }>({ x: 95, y: 315 });
  const [shieldingOn, setShieldingOn] = useState<boolean>(false);
  const isDraggingRef = useRef(false);

  const stateRef = useRef({ probe, shieldingOn });
  stateRef.current = { probe, shieldingOn };

  const { peakDb: rawDb, nearestName } = computePeakDbUv(probe.x, probe.y);
  const effectiveDb = shieldingOn ? Math.max(24, rawDb - 26) : rawDb;
  const isFail = effectiveDb > FCC_LIMIT_DBUV;

  useEffect(() => {
    let rafId = 0;

    const render = () => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = prepareCanvas(canvas);
        if (ctx) {
          const { probe: p, shieldingOn: shield } = stateRef.current;
          const t = performance.now() * 0.004;

          ctx.clearRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
          drawBlueprintGrid(ctx, 28);

          // Left Half: GPU Printed Circuit Board (x: 36..312, y: 54..332)
          drawRoundedRect(ctx, 36, 54, 276, 278, 10);
          ctx.fillStyle = '#08261f';
          ctx.fill();
          ctx.strokeStyle = '#10b981';
          ctx.lineWidth = 1.5;
          ctx.stroke();

          // Gold PCIe edge connector fingers along bottom
          for (let f = 0; f < 18; f++) {
            ctx.fillStyle = '#fbbf24';
            ctx.fillRect(68 + f * 11, 332, 7, 12);
          }

          // PCB Components
          PCB_HOTSPOTS.forEach((spot) => {
            drawRoundedRect(ctx, spot.x, spot.y, spot.w, spot.h, 5);
            if (spot.id === 'gpu') {
              ctx.fillStyle = '#1e293b';
            } else if (spot.id === 'clk') {
              ctx.fillStyle = '#312e81';
            } else {
              ctx.fillStyle = '#0f172a';
            }
            ctx.fill();
            ctx.strokeStyle = shield ? '#34d399' : '#38bdf8';
            ctx.lineWidth = 1.5;
            ctx.stroke();

            ctx.fillStyle = '#e2e8f0';
            ctx.font = '600 10px "JetBrains Mono", monospace';
            ctx.textAlign = 'center';
            ctx.fillText(spot.label, spot.x + spot.w / 2, spot.y + spot.h / 2 + 3);
          });

          // EMI Shielding Mesh overlay if enabled
          if (shield) {
            drawRoundedRect(ctx, 48, 72, 252, 240, 8);
            ctx.fillStyle = 'rgba(52, 211, 153, 0.08)';
            ctx.fill();
            ctx.strokeStyle = 'rgba(52, 211, 153, 0.55)';
            ctx.setLineDash([4, 4]);
            ctx.stroke();
            ctx.setLineDash([]);
          }

          // Near-Field Probe Crosshair on PCB
          const clampedX = Math.max(36, Math.min(312, p.x));
          const clampedY = Math.max(54, Math.min(332, p.y));
          const { peakDb: localRaw } = computePeakDbUv(clampedX, clampedY);
          const localDb = shield ? Math.max(24, localRaw - 26) : localRaw;
          const localFail = localDb > FCC_LIMIT_DBUV;

          ctx.strokeStyle = localFail ? '#fb7185' : '#fbbf24';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(clampedX, clampedY, 16, 0, Math.PI * 2);
          ctx.stroke();

          ctx.fillStyle = localFail ? 'rgba(251, 113, 133, 0.25)' : 'rgba(251, 191, 36, 0.25)';
          ctx.beginPath();
          ctx.arc(clampedX, clampedY, 9, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = '#cbd5e1';
          ctx.font = '10px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.fillText('Move probe over PCB components', 174, 368);

          // Right Half: Live Spectrum Analyzer (x: 344..670, y: 54..332)
          const gx = 348;
          const gy = 64;
          const gw = 318;
          const gh = 264;

          drawRoundedRect(ctx, gx, gy, gw, gh, 8);
          ctx.fillStyle = '#070d18';
          ctx.fill();
          ctx.strokeStyle = '#1e2d45';
          ctx.lineWidth = 1.5;
          ctx.stroke();

          // dBuV horizontal grid lines
          ctx.font = '10px "JetBrains Mono", monospace';
          ctx.textAlign = 'right';
          for (let db = 20; db <= 80; db += 20) {
            const lineY = gy + gh - ((db - 10) / 80) * gh;
            ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(gx, lineY);
            ctx.lineTo(gx + gw, lineY);
            ctx.stroke();

            ctx.fillStyle = '#64748b';
            ctx.fillText(`${db}`, gx + 24, lineY - 3);
          }

          // Red FCC / CE Compliance Limit Line at 60 dBuV
          const limitY = gy + gh - ((FCC_LIMIT_DBUV - 10) / 80) * gh;
          ctx.strokeStyle = '#fb7185';
          ctx.lineWidth = 2;
          ctx.setLineDash([6, 4]);
          ctx.beginPath();
          ctx.moveTo(gx, limitY);
          ctx.lineTo(gx + gw, limitY);
          ctx.stroke();
          ctx.setLineDash([]);

          ctx.textAlign = 'right';
          ctx.fillStyle = '#fb7185';
          ctx.fillText('FCC / CE Limit (60 dBµV)', gx + gw - 10, limitY - 6);

          // Spectrum Analyzer Curve
          ctx.strokeStyle = localFail ? '#fb7185' : '#38bdf8';
          ctx.lineWidth = 2;
          ctx.beginPath();

          const numSamples = 84;
          for (let i = 0; i <= numSamples; i++) {
            const sx = gx + (i / numSamples) * gw;
            let dbVal = 20 + Math.sin(i * 0.55 + t) * 2.5 + Math.cos(i * 1.1 - t) * 1.5;

            for (const spot of PCB_HOTSPOTS) {
              const dist = Math.hypot(
                clampedX - (spot.x + spot.w / 2),
                clampedY - (spot.y + spot.h / 2),
              );
              const prox = Math.max(0, 1 - dist / 120);
              const amp = (shield ? spot.baseEmission * 0.45 : spot.baseEmission) * Math.pow(prox, 1.3);
              const distFreq = Math.abs(i - spot.harmonicFreqIndex);
              dbVal += amp * Math.exp(-(distFreq * distFreq) / 14);
            }

            const clampedDb = Math.max(14, Math.min(86, dbVal));
            const sy = gy + gh - ((clampedDb - 10) / 80) * gh;
            if (i === 0) ctx.moveTo(sx, sy);
            else ctx.lineTo(sx, sy);
          }
          ctx.stroke();

          ctx.textAlign = 'center';
          ctx.fillStyle = '#94a3b8';
          ctx.font = '10px "JetBrains Mono", monospace';
          ctx.fillText('30 MHz ───────── Frequency Spectrum ───────── 3.0 GHz', gx + gw / 2, 352);

          // Top Telemetry Header
          ctx.textAlign = 'left';
          ctx.fillStyle = '#94a3b8';
          ctx.font = '11px "JetBrains Mono", monospace';
          ctx.fillText(
            `NEAR-FIELD PROBE · PEAK: ${localDb} dBµV · STATUS: ${localFail ? 'FAIL' : 'PASS'}`,
            36,
            28,
          );
        }
      }
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const moveProbeFromPointer = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const pt = getLogicalPoint(canvas, clientX, clientY);
    setProbe({
      x: Math.round(Math.max(40, Math.min(308, pt.x))),
      y: Math.round(Math.max(58, Math.min(328, pt.y))),
    });
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="relative overflow-hidden rounded-xl border border-[#1e2d45] bg-[#050b15]">
        <canvas
          ref={canvasRef}
          onPointerDown={(e) => {
            isDraggingRef.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            moveProbeFromPointer(e.clientX, e.clientY);
          }}
          onPointerMove={(e) => {
            // Update smoothly on hover or active touch drag
            if (e.pointerType === 'mouse' || isDraggingRef.current) {
              moveProbeFromPointer(e.clientX, e.clientY);
            }
          }}
          onPointerUp={(e) => {
            isDraggingRef.current = false;
            if (e.currentTarget.hasPointerCapture(e.pointerId)) {
              e.currentTarget.releasePointerCapture(e.pointerId);
            }
          }}
          onPointerCancel={() => {
            isDraggingRef.current = false;
          }}
          className="block aspect-[7/4] w-full cursor-crosshair touch-none"
        />
      </div>

      {/* Controls (Keyboard slider + RF Shielding toggle) */}
      <div className="flex flex-col gap-4 rounded-xl border border-[#1e2d45] bg-[#0c1424] p-4 sm:flex-row sm:items-center sm:justify-between">
        <label className="flex flex-1 flex-col gap-2">
          <div className="flex items-center justify-between text-xs font-medium text-slate-300">
            <span>Probe Horizontal Scan (or hover/drag PCB)</span>
            <span className="font-mono-tabular text-sky-400">
              {nearestName} · {effectiveDb} dBµV
            </span>
          </div>
          <input
            type="range"
            min={44}
            max={304}
            value={probe.x}
            onChange={(e) => setProbe((prev) => ({ ...prev, x: Number(e.target.value), y: 175 }))}
            className="lab-slider w-full"
          />
        </label>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setShieldingOn((s) => !s)}
            aria-pressed={shieldingOn}
            className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              shieldingOn
                ? 'border-emerald-400/60 bg-emerald-400/15 text-emerald-300'
                : 'border-slate-700 bg-slate-800/70 text-slate-300 hover:text-white'
            }`}
          >
            RF Shield Can: {shieldingOn ? 'INSTALLED' : 'OFF'}
          </button>

          <button
            type="button"
            onClick={() => {
              setProbe({ x: 95, y: 315 });
              setShieldingOn(false);
            }}
            aria-label="Reset EMI probe"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/70 px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-sky-400/50 whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Dual-coded PASS / FAIL indicator */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#1e2d45] bg-[#0a111f] px-4 py-3 text-xs font-mono-tabular">
        <span
          className={`inline-flex items-center gap-2 font-semibold ${
            isFail ? 'text-rose-400' : 'text-emerald-400'
          }`}
        >
          {isFail ? (
            <>
              <AlertTriangle className="h-4 w-4" aria-hidden="true" />
              <span>FAIL — Shielding Required ({effectiveDb} dBµV &gt; 60 dBµV FCC/CE Limit)</span>
            </>
          ) : (
            <>
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>PASS — Emissions Compliant ({effectiveDb} dBµV &le; 60 dBµV Limit)</span>
            </>
          )}
        </span>
      </div>
    </div>
  );
};
