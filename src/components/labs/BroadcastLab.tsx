import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play, Radio, RotateCcw } from 'lucide-react';
import {
  LOGICAL_HEIGHT,
  LOGICAL_WIDTH,
  drawBlueprintGrid,
  drawRoundedRect,
  prepareCanvas,
} from '../../utils/canvasHelpers';

export const BroadcastLab: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isBroadcasting, setIsBroadcasting] = useState<boolean>(true);
  const [alignment, setAlignment] = useState<number>(88);
  const phaseRef = useRef<number>(0);

  const stateRef = useRef({ isBroadcasting, alignment });
  stateRef.current = { isBroadcasting, alignment };

  const isSignalLocked = alignment >= 45;

  useEffect(() => {
    let rafId = 0;

    const render = () => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = prepareCanvas(canvas);
        if (ctx) {
          const { isBroadcasting: live, alignment: sig } = stateRef.current;
          const locked = sig >= 45;

          if (live) {
            phaseRef.current = (phaseRef.current + 0.008 + (sig / 100) * 0.006) % 1;
          }
          const t = phaseRef.current;

          ctx.clearRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
          drawBlueprintGrid(ctx, 28);

          // Earth / Atmosphere horizon arc
          ctx.strokeStyle = 'rgba(56, 189, 248, 0.14)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(350, 610, 405, Math.PI * 1.15, Math.PI * 1.85);
          ctx.stroke();

          // 1. TV Broadcast Studio + Tower (Left)
          const towerX = 92;
          const towerTipY = 175;
          drawRoundedRect(ctx, 42, 260, 100, 76, 8);
          ctx.fillStyle = '#111c30';
          ctx.fill();
          ctx.strokeStyle = '#294063';
          ctx.lineWidth = 1.5;
          ctx.stroke();

          // Studio antenna mast
          ctx.strokeStyle = '#38bdf8';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(towerX - 16, 260);
          ctx.lineTo(towerX, towerTipY);
          ctx.lineTo(towerX + 16, 260);
          ctx.stroke();

          ctx.fillStyle = live ? '#fbbf24' : '#475569';
          ctx.beginPath();
          ctx.arc(towerX, towerTipY, 6, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = '#e2e8f0';
          ctx.font = '600 12px "Plus Jakarta Sans", sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('TV Station', towerX, 302);
          ctx.fillStyle = '#94a3b8';
          ctx.font = '10px "JetBrains Mono", monospace';
          ctx.fillText('VIDEO + AUDIO', towerX, 320);

          // 2. Orbiting Satellite (Top Center)
          const satX = 350;
          const satY = 76;

          // Solar wings
          ctx.fillStyle = '#0ea5e9';
          ctx.fillRect(satX - 58, satY - 8, 34, 16);
          ctx.fillRect(satX + 24, satY - 8, 34, 16);
          ctx.strokeStyle = '#bae6fd';
          ctx.lineWidth = 1;
          ctx.strokeRect(satX - 58, satY - 8, 34, 16);
          ctx.strokeRect(satX + 24, satY - 8, 34, 16);

          // Satellite core
          drawRoundedRect(ctx, satX - 16, satY - 12, 32, 24, 5);
          ctx.fillStyle = '#fbbf24';
          ctx.fill();

          // Dish reflector under satellite
          ctx.strokeStyle = '#cbd5e1';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(satX, satY + 18, 12, 0.2 * Math.PI, 0.8 * Math.PI);
          ctx.stroke();

          ctx.fillStyle = '#e2e8f0';
          ctx.font = '600 12px "Plus Jakarta Sans", sans-serif';
          ctx.fillText('Orbiting Satellite', satX, satY - 24);

          // 3. Home Rooftop Antenna + Drawing Room TV (Right)
          const dishX = 562;
          const dishY = 185;
          const dishTilt = ((100 - sig) / 100) * 0.45;

          // House silhouette / Drawing room frame
          drawRoundedRect(ctx, 515, 215, 148, 125, 10);
          ctx.fillStyle = '#111c30';
          ctx.fill();
          ctx.strokeStyle = '#294063';
          ctx.lineWidth = 1.5;
          ctx.stroke();

          // Rooftop dish mast
          ctx.strokeStyle = '#94a3b8';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(dishX, 215);
          ctx.lineTo(dishX, dishY + 6);
          ctx.stroke();

          ctx.save();
          ctx.translate(dishX, dishY);
          ctx.rotate(-0.65 + dishTilt);
          ctx.strokeStyle = locked ? '#34d399' : '#fb7185';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(0, 0, 18, Math.PI * 0.65, Math.PI * 1.45);
          ctx.stroke();
          ctx.restore();

          // Living Room TV Screen inside house
          drawRoundedRect(ctx, 532, 238, 76, 56, 6);
          ctx.fillStyle = '#070d18';
          ctx.fill();
          ctx.strokeStyle = '#475569';
          ctx.lineWidth = 1.5;
          ctx.stroke();

          if (!live) {
            ctx.fillStyle = '#64748b';
            ctx.font = '10px "JetBrains Mono", monospace';
            ctx.fillText('OFFLINE', 570, 270);
          } else if (locked) {
            // Color-bar test / crisp picture simulation
            const barColors = ['#38bdf8', '#34d399', '#fbbf24', '#fb7185', '#a78bfa'];
            barColors.forEach((col, i) => {
              ctx.fillStyle = col;
              ctx.fillRect(538 + i * 12.8, 244, 11, 28);
            });
            ctx.fillStyle = '#e2e8f0';
            ctx.font = '600 9px "JetBrains Mono", monospace';
            ctx.fillText('LIVE TV LOCKED', 570, 286);
          } else {
            // Static snow noise
            for (let s = 0; s < 38; s++) {
              const nx = 537 + Math.random() * 64;
              const ny = 243 + Math.random() * 44;
              ctx.fillStyle = Math.random() > 0.5 ? '#94a3b8' : '#334155';
              ctx.fillRect(nx, ny, 3, 3);
            }
          }

          // Audio speaker + live sound waveform bars
          drawRoundedRect(ctx, 616, 238, 36, 56, 6);
          ctx.fillStyle = '#0b1322';
          ctx.fill();
          ctx.strokeStyle = '#334155';
          ctx.stroke();

          for (let b = 0; b < 4; b++) {
            const amp =
              live && locked
                ? 8 + Math.abs(Math.sin(t * Math.PI * 8 + b * 1.4)) * 22
                : live
                  ? 3 + Math.random() * 6
                  : 2;
            ctx.fillStyle = locked && live ? '#38bdf8' : '#475569';
            ctx.fillRect(622 + b * 6, 284 - amp, 4, amp);
          }

          ctx.fillStyle = '#e2e8f0';
          ctx.font = '600 12px "Plus Jakarta Sans", sans-serif';
          ctx.fillText('Home Drawing Room', 589, 326);

          // Signal Guide Paths (Uplink + Downlink)
          ctx.strokeStyle = 'rgba(148, 163, 184, 0.2)';
          ctx.setLineDash([5, 5]);
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(towerX, towerTipY);
          ctx.lineTo(satX, satY + 24);
          ctx.lineTo(dishX, dishY);
          ctx.stroke();
          ctx.setLineDash([]);

          // Animated Electromagnetic Carrier Pulses
          if (live) {
            for (let i = 0; i < 4; i++) {
              const p = (t + i * 0.25) % 1;

              // Uplink packet (Station -> Satellite)
              const ux = towerX + (satX - towerX) * p;
              const uy = towerTipY + (satY + 24 - towerTipY) * p;
              ctx.fillStyle = '#38bdf8';
              ctx.beginPath();
              ctx.arc(ux, uy, 4.5, 0, Math.PI * 2);
              ctx.fill();

              // Concentric radio wave arc on uplink
              ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
              ctx.lineWidth = 1.5;
              ctx.beginPath();
              ctx.arc(ux, uy, 10, -Math.PI * 0.75, -Math.PI * 0.1);
              ctx.stroke();

              // Downlink packet (Satellite -> Home Dish)
              const scatter = locked ? 0 : (1 - sig / 100) * 34;
              const dx = satX + (dishX - satX) * p + Math.sin(p * 12) * scatter;
              const dy = satY + 24 + (dishY - (satY + 24)) * p;
              ctx.fillStyle = locked ? '#34d399' : '#fb7185';
              ctx.beginPath();
              ctx.arc(dx, dy, 4.5, 0, Math.PI * 2);
              ctx.fill();
            }
          }

          // Top telemetry label
          ctx.textAlign = 'left';
          ctx.fillStyle = '#94a3b8';
          ctx.font = '11px "JetBrains Mono", monospace';
          ctx.fillText(
            `UPLINK: 14.2 GHz · DOWNLINK: 11.7 GHz · DISH LOCK: ${sig}%`,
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

  return (
    <div className="flex flex-col gap-4">
      <div className="relative overflow-hidden rounded-xl border border-[#1e2d45] bg-[#050b15]">
        <canvas ref={canvasRef} className="block aspect-[7/4] w-full touch-none" />
      </div>

      {/* Controls */}
      <div className="flex flex-col gap-4 rounded-xl border border-[#1e2d45] bg-[#0c1424] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsBroadcasting((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-lg bg-sky-400 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-300 whitespace-nowrap shrink-0"
          >
            {isBroadcasting ? (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Pause Broadcast</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Start Live Broadcast</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setAlignment(88);
              setIsBroadcasting(true);
            }}
            aria-label="Reset broadcast parameters"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/70 px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-sky-400/50 whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>

        <label className="flex flex-1 flex-col gap-2">
          <div className="flex items-center justify-between text-xs font-medium text-slate-300">
            <span>Rooftop Dish Signal Alignment</span>
            <span className="font-mono-tabular text-amber-400">{alignment}%</span>
          </div>
          <input
            type="range"
            min={10}
            max={100}
            value={alignment}
            onChange={(e) => setAlignment(Number(e.target.value))}
            className="lab-slider w-full"
          />
        </label>
      </div>

      {/* Dual-coded status bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#1e2d45] bg-[#0a111f] px-4 py-3 text-xs font-mono-tabular">
        <span
          className={`inline-flex items-center gap-2 font-medium ${
            !isBroadcasting
              ? 'text-slate-400'
              : isSignalLocked
                ? 'text-emerald-400'
                : 'text-rose-400'
          }`}
        >
          <Radio className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            {!isBroadcasting
              ? 'STANDBY — Press Start Live Broadcast'
              : isSignalLocked
                ? 'SIGNAL LOCKED — Synchronized Video & Audio Active'
                : 'WEAK SIGNAL — Align Dish Above 45% to Clear Static'}
          </span>
        </span>
      </div>
    </div>
  );
};
