import React, { useEffect, useRef, useState } from 'react';
import { Lightbulb, RotateCcw } from 'lucide-react';
import {
  LOGICAL_HEIGHT,
  LOGICAL_WIDTH,
  drawBlueprintGrid,
  drawRoundedRect,
  getLogicalPoint,
  prepareCanvas,
} from '../../utils/canvasHelpers';

export const LightLab: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [efficiency, setEfficiency] = useState<number>(35);
  const [mirrorAngle, setMirrorAngle] = useState<number>(15);
  const [sourceY, setSourceY] = useState<number>(200);
  const isDraggingRef = useRef(false);

  const stateRef = useRef({ efficiency, mirrorAngle, sourceY });
  stateRef.current = { efficiency, mirrorAngle, sourceY };

  // Compute reflection telemetry for the readout strip
  const mirrorX = 360;
  const mirrorY = 200;
  const sourceX = 115;
  const screenX = 615;

  const incomingAngleRad = Math.atan2(mirrorY - sourceY, mirrorX - sourceX);
  const mirrorNormalAngleRad = (mirrorAngle * Math.PI) / 180;
  // Incident vector is (dx, dy) pointing from source to mirror; mirror normal points left-ish (-cos, -sin)
  const incidenceDeg = ((incomingAngleRad * 180) / Math.PI - mirrorAngle);
  const reflectedRayAngleRad = mirrorNormalAngleRad - (incomingAngleRad - mirrorNormalAngleRad);
  const cosRef = Math.cos(reflectedRayAngleRad);
  const screenHitY =
    cosRef > 0.05
      ? mirrorY + Math.tan(reflectedRayAngleRad) * (screenX - mirrorX)
      : mirrorY;
  const screenHitsTarget = cosRef > 0.05 && screenHitY >= 55 && screenHitY <= 345;

  const isMicroLed = efficiency >= 68;
  const heatLossPct = isMicroLed ? Math.max(4, Math.round(22 - (efficiency - 68) * 0.5)) : Math.round(92 - efficiency * 0.45);
  const lumenEfficiency = isMicroLed ? Math.round(130 + (efficiency - 68) * 2.5) : Math.round(12 + efficiency * 0.65);

  useEffect(() => {
    let rafId = 0;

    const render = () => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = prepareCanvas(canvas);
        if (ctx) {
          const { efficiency: eff, mirrorAngle: mDeg, sourceY: srcY } = stateRef.current;
          const ledMode = eff >= 68;

          ctx.clearRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
          drawBlueprintGrid(ctx, 28);

          // Optical bench rail
          ctx.fillStyle = '#0d1729';
          ctx.fillRect(40, 358, 620, 12);
          ctx.strokeStyle = '#1e3454';
          ctx.lineWidth = 1;
          ctx.strokeRect(40, 358, 620, 12);

          // Drag hint arc along source rail
          ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.moveTo(sourceX, 75);
          ctx.lineTo(sourceX, 325);
          ctx.stroke();
          ctx.setLineDash([]);

          // Emit light glow when power > 4%
          if (eff > 4) {
            const glowRadius = 35 + eff * 1.1;
            const grad = ctx.createRadialGradient(sourceX, srcY, 6, sourceX, srcY, glowRadius);
            if (ledMode) {
              grad.addColorStop(0, `rgba(56, 189, 248, ${Math.min(0.85, eff / 100)})`);
              grad.addColorStop(0.5, 'rgba(56, 189, 248, 0.22)');
              grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
            } else {
              grad.addColorStop(0, `rgba(251, 191, 36, ${Math.min(0.9, eff / 95)})`);
              grad.addColorStop(0.45, 'rgba(249, 115, 22, 0.28)');
              grad.addColorStop(1, 'rgba(251, 191, 36, 0)');
            }
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(sourceX, srcY, glowRadius, 0, Math.PI * 2);
            ctx.fill();
          }

          // Light emitter body (Glass Bulb vs Micro-LED Package)
          if (ledMode) {
            drawRoundedRect(ctx, sourceX - 24, srcY - 24, 48, 48, 8);
            ctx.fillStyle = '#0f2942';
            ctx.fill();
            ctx.strokeStyle = '#38bdf8';
            ctx.lineWidth = 2;
            ctx.stroke();

            // Micro-LED emitter grid inside chip
            for (let gx = -1; gx <= 1; gx++) {
              for (let gy = -1; gy <= 1; gy++) {
                ctx.fillStyle = eff > 10 ? '#7dd3fc' : '#334155';
                ctx.fillRect(sourceX + gx * 10 - 3, srcY + gy * 10 - 3, 6, 6);
              }
            }
          } else {
            // Vacuum glass bulb
            ctx.fillStyle = 'rgba(15, 23, 42, 0.75)';
            ctx.beginPath();
            ctx.arc(sourceX, srcY, 30, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#94a3b8';
            ctx.lineWidth = 2;
            ctx.stroke();

            // Tungsten filament zigzag
            ctx.strokeStyle = eff > 5 ? `rgba(251, 191, 36, ${0.35 + eff / 140})` : '#475569';
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.moveTo(sourceX - 10, srcY + 12);
            ctx.lineTo(sourceX - 6, srcY - 6);
            ctx.lineTo(sourceX, srcY + 4);
            ctx.lineTo(sourceX + 6, srcY - 6);
            ctx.lineTo(sourceX + 10, srcY + 12);
            ctx.stroke();

            // Metal screw base
            ctx.fillStyle = '#475569';
            ctx.fillRect(sourceX - 11, srcY + 28, 22, 13);
          }

          // Labels under source
          ctx.fillStyle = '#cbd5e1';
          ctx.font = '600 11px "Plus Jakarta Sans", sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(ledMode ? 'Micro-LED Matrix' : 'Vacuum Glass Bulb', sourceX, srcY + 58);
          ctx.fillStyle = '#94a3b8';
          ctx.font = '11px "JetBrains Mono", monospace';
          ctx.fillText('Drag up/down', sourceX, srcY - 38);

          // Mirror mount & reflective surface
          const mRad = (mDeg * Math.PI) / 180;
          ctx.save();
          ctx.translate(mirrorX, mirrorY);
          ctx.rotate(mRad);

          // Normal reference line
          ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
          ctx.setLineDash([4, 4]);
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(-90, 0);
          ctx.lineTo(90, 0);
          ctx.stroke();
          ctx.setLineDash([]);

          // Mirror backing + silvered cyan face
          ctx.fillStyle = '#1e293b';
          ctx.fillRect(0, -68, 10, 136);
          ctx.fillStyle = '#38bdf8';
          ctx.fillRect(-4, -68, 5, 136);
          ctx.restore();

          ctx.fillStyle = '#cbd5e1';
          ctx.font = '600 11px "Plus Jakarta Sans", sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(`Optical Mirror (${mDeg > 0 ? `+${mDeg}` : mDeg}°)`, mirrorX, 294);

          // Projection Screen on right
          drawRoundedRect(ctx, screenX, 55, 14, 290, 4);
          ctx.fillStyle = '#142238';
          ctx.fill();
          ctx.strokeStyle = '#334155';
          ctx.lineWidth = 1.5;
          ctx.stroke();

          ctx.fillStyle = '#cbd5e1';
          ctx.fillText('Projection Screen', screenX - 6, 42);

          // Light Rays (Incident & Reflected)
          if (eff > 4) {
            const incRad = Math.atan2(mirrorY - srcY, mirrorX - sourceX);
            const normRad = mRad;
            const refRad = normRad - (incRad - normRad);
            const cRef = Math.cos(refRad);

            const beamColor = ledMode
              ? `rgba(56, 189, 248, ${0.35 + eff / 150})`
              : `rgba(251, 191, 36, ${0.35 + eff / 150})`;

            // Incident beam
            ctx.strokeStyle = beamColor;
            ctx.lineWidth = 3.5;
            ctx.beginPath();
            ctx.moveTo(sourceX + 26, srcY);
            ctx.lineTo(mirrorX - 2, mirrorY);
            ctx.stroke();

            // Reflected beam
            const rayLength = 300;
            let endX = mirrorX + Math.cos(refRad) * rayLength;
            let endY = mirrorY + Math.sin(refRad) * rayLength;

            if (cRef > 0.05) {
              const hitY = mirrorY + Math.tan(refRad) * (screenX - mirrorX);
              if (hitY >= 55 && hitY <= 345) {
                endX = screenX;
                endY = hitY;

                // Illuminated spot on projection screen
                const spotGrad = ctx.createRadialGradient(screenX, hitY, 2, screenX, hitY, 26);
                spotGrad.addColorStop(0, ledMode ? 'rgba(125, 211, 252, 0.95)' : 'rgba(253, 224, 71, 0.95)');
                spotGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
                ctx.fillStyle = spotGrad;
                ctx.beginPath();
                ctx.arc(screenX, hitY, 26, 0, Math.PI * 2);
                ctx.fill();
              }
            }

            ctx.strokeStyle = '#38bdf8';
            ctx.lineWidth = 3.5;
            ctx.beginPath();
            ctx.moveTo(mirrorX, mirrorY);
            ctx.lineTo(endX, endY);
            ctx.stroke();
          }

          // On-canvas legend (top left)
          ctx.textAlign = 'left';
          ctx.fillStyle = '#94a3b8';
          ctx.font = '11px "JetBrains Mono", monospace';
          ctx.fillText(`POWER: ${eff}% · WASTE HEAT: ${eff <= 4 ? 0 : heatLossPct}%`, 24, 28);
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [heatLossPct]);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const pt = getLogicalPoint(canvas, e.clientX, e.clientY);
    if (Math.abs(pt.x - sourceX) < 90) {
      isDraggingRef.current = true;
      canvas.setPointerCapture(e.pointerId);
      setSourceY(Math.round(Math.max(80, Math.min(320, pt.y))));
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDraggingRef.current || !canvasRef.current) return;
    const pt = getLogicalPoint(canvasRef.current, e.clientX, e.clientY);
    setSourceY(Math.round(Math.max(80, Math.min(320, pt.y))));
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (isDraggingRef.current && canvasRef.current) {
      isDraggingRef.current = false;
      canvasRef.current.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="relative overflow-hidden rounded-xl border border-[#1e2d45] bg-[#050b15]">
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="block aspect-[7/4] w-full cursor-ns-resize touch-none"
        />
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 gap-4 rounded-xl border border-[#1e2d45] bg-[#0c1424] p-4 sm:grid-cols-2">
        <label className="flex flex-col gap-2">
          <div className="flex items-center justify-between text-xs font-medium text-slate-300">
            <span>Voltage &amp; Semiconductor Efficiency</span>
            <span className="font-mono-tabular text-sky-400">
              {efficiency}% ({isMicroLed ? 'Micro-LED' : 'Filament'})
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={efficiency}
            onChange={(e) => setEfficiency(Number(e.target.value))}
            className="lab-slider w-full"
          />
        </label>

        <label className="flex flex-col gap-2">
          <div className="flex items-center justify-between text-xs font-medium text-slate-300">
            <span>Mirror Tilt Angle</span>
            <span className="font-mono-tabular text-amber-400">
              {mirrorAngle > 0 ? `+${mirrorAngle}°` : `${mirrorAngle}°`}
            </span>
          </div>
          <input
            type="range"
            min={-45}
            max={45}
            value={mirrorAngle}
            onChange={(e) => setMirrorAngle(Number(e.target.value))}
            className="lab-slider w-full"
          />
        </label>
      </div>

      {/* Dual-coded telemetry & reset */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#1e2d45] bg-[#0a111f] px-4 py-3 text-xs">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono-tabular">
          <span className="inline-flex items-center gap-1.5 text-emerald-400">
            <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{efficiency <= 4 ? 'STANDBY (0 lm/W)' : `${lumenEfficiency} lm/W`}</span>
          </span>
          <span className="text-slate-400">
            Incidence θi = {Math.abs(incidenceDeg).toFixed(1)}° · Reflection θr ={' '}
            {Math.abs(incidenceDeg).toFixed(1)}°
          </span>
          <span className={screenHitsTarget ? 'text-sky-400' : 'text-amber-400'}>
            {efficiency <= 4
              ? 'Beam Off'
              : screenHitsTarget
                ? `Screen Hit Y = ${Math.round(screenHitY)} px`
                : 'Beam Missed Screen'}
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            setEfficiency(35);
            setMirrorAngle(15);
            setSourceY(200);
          }}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/70 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-sky-400/50 hover:text-white whitespace-nowrap shrink-0"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reset Bench</span>
        </button>
      </div>
    </div>
  );
};
