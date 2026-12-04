import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeftRight, Radio, Server } from 'lucide-react';
import {
  LOGICAL_HEIGHT,
  LOGICAL_WIDTH,
  drawBlueprintGrid,
  drawRoundedRect,
  prepareCanvas,
} from '../../utils/canvasHelpers';

type NetworkMode = 'tv-1980s' | 'ai-datacenter';

export const DataCenterLab: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [mode, setMode] = useState<NetworkMode>('ai-datacenter');
  const modeRef = useRef<NetworkMode>(mode);
  modeRef.current = mode;

  const clockRef = useRef<number>(0);

  useEffect(() => {
    let rafId = 0;

    const render = () => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = prepareCanvas(canvas);
        if (ctx) {
          const isAi = modeRef.current === 'ai-datacenter';
          clockRef.current = (clockRef.current + 0.007) % 1;
          const t = clockRef.current;

          ctx.clearRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
          drawBlueprintGrid(ctx, 28);

          const hubX = 76;
          const hubY = 108;
          const hubW = 132;
          const hubH = 184;

          if (!isAi) {
            // 1980s One-Way TV Broadcast Tower
            drawRoundedRect(ctx, hubX, hubY + 46, hubW, 138, 10);
            ctx.fillStyle = '#111c30';
            ctx.fill();
            ctx.strokeStyle = '#fbbf24';
            ctx.lineWidth = 1.5;
            ctx.stroke();

            // Tower mast
            ctx.strokeStyle = '#fbbf24';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(hubX + 44, hubY + 46);
            ctx.lineTo(hubX + 66, hubY - 12);
            ctx.lineTo(hubX + 88, hubY + 46);
            ctx.stroke();

            ctx.fillStyle = '#fbbf24';
            ctx.beginPath();
            ctx.arc(hubX + 66, hubY - 12, 6, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#f8fafc';
            ctx.font = '600 13px "Outfit", sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('1980s TV Station', hubX + 66, hubY + 108);
            ctx.fillStyle = '#94a3b8';
            ctx.font = '10px "JetBrains Mono", monospace';
            ctx.fillText('ONE-WAY BROADCAST', hubX + 66, hubY + 128);
          } else {
            // Modern Two-Way AI Data Center GPU Racks
            drawRoundedRect(ctx, hubX, hubY, hubW, hubH, 10);
            ctx.fillStyle = '#0c192c';
            ctx.fill();
            ctx.strokeStyle = '#38bdf8';
            ctx.lineWidth = 1.5;
            ctx.stroke();

            // 3 Server Blade Racks inside Data Center
            for (let r = 0; r < 3; r++) {
              const rx = hubX + 14;
              const ry = hubY + 18 + r * 42;
              drawRoundedRect(ctx, rx, ry, hubW - 28, 30, 5);
              ctx.fillStyle = '#162844';
              ctx.fill();
              ctx.strokeStyle = '#2c4c7a';
              ctx.lineWidth = 1;
              ctx.stroke();

              // GPU blades inside rack
              for (let b = 0; b < 5; b++) {
                ctx.fillStyle = (b + r) % 2 === 0 ? '#38bdf8' : '#34d399';
                ctx.fillRect(rx + 10 + b * 17, ry + 10, 10, 10);
              }
            }

            ctx.fillStyle = '#f8fafc';
            ctx.font = '600 12px "Outfit", sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('AI Data Center', hubX + 66, hubY + 162);
            ctx.fillStyle = '#38bdf8';
            ctx.font = '10px "JetBrains Mono", monospace';
            ctx.fillText('GPU FIBER FABRIC', hubX + 66, hubY + 176);
          }

          // Right Side: 3 User Endpoints
          const userYs = [88, 200, 312];
          const userLabels = ['Laptop Prompt', 'Mobile User', 'Workstation'];
          const streamColors = ['#38bdf8', '#34d399', '#a78bfa'];

          userYs.forEach((uy, idx) => {
            const ux = 530;
            drawRoundedRect(ctx, ux, uy - 28, 126, 56, 8);
            ctx.fillStyle = '#111c30';
            ctx.fill();
            ctx.strokeStyle = isAi ? streamColors[idx] : '#fbbf24';
            ctx.lineWidth = 1.5;
            ctx.stroke();

            ctx.fillStyle = '#f8fafc';
            ctx.font = '600 11px "Plus Jakarta Sans", sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(
              isAi ? userLabels[idx] : `Home TV #${idx + 1}`,
              ux + 63,
              uy - 4,
            );
            ctx.fillStyle = '#94a3b8';
            ctx.font = '10px "JetBrains Mono", monospace';
            ctx.fillText(
              isAi ? `Custom Stream #${idx + 1}` : 'Shared Channel',
              ux + 63,
              uy + 14,
            );

            // Connection Line (Radio wave vs Fiber Optic)
            const startX = hubX + hubW;
            const startY = 200;

            ctx.strokeStyle = isAi ? 'rgba(56, 189, 248, 0.25)' : 'rgba(251, 191, 36, 0.2)';
            ctx.lineWidth = isAi ? 2.5 : 1.5;
            if (!isAi) ctx.setLineDash([5, 5]);
            ctx.beginPath();
            ctx.moveTo(startX, startY);
            ctx.lineTo(ux, uy);
            ctx.stroke();
            ctx.setLineDash([]);

            // Outbound packets (Hub -> User)
            for (let k = 0; k < 2; k++) {
              const p = (t + k * 0.5 + idx * 0.14) % 1;
              const px = startX + (ux - startX) * p;
              const py = startY + (uy - startY) * p;
              ctx.fillStyle = isAi ? streamColors[idx] : '#fbbf24';
              ctx.beginPath();
              ctx.arc(px, py, 5, 0, Math.PI * 2);
              ctx.fill();
            }

            // Inbound packets (User -> AI Data Center only)
            if (isAi) {
              const pIn = (t + 0.25 + idx * 0.22) % 1;
              const pxIn = ux - (ux - startX) * pIn;
              const pyIn = uy - (uy - startY) * pIn;
              ctx.fillStyle = '#fbbf24';
              ctx.beginPath();
              ctx.arc(pxIn, pyIn, 4, 0, Math.PI * 2);
              ctx.fill();
            }
          });

          // Top Telemetry
          ctx.textAlign = 'left';
          ctx.fillStyle = '#94a3b8';
          ctx.font = '11px "JetBrains Mono", monospace';
          ctx.fillText(
            isAi
              ? 'TOPOLOGY: TWO-WAY FIBER OPTICS · PERSONALIZED GPU INFERENCE STREAMS'
              : 'TOPOLOGY: ONE-WAY RADIO BROADCAST · IDENTICAL SIGNAL TO ALL RECEIVERS',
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

  const isAi = mode === 'ai-datacenter';

  return (
    <div className="flex flex-col gap-4">
      <div className="relative overflow-hidden rounded-xl border border-[#1e2d45] bg-[#050b15]">
        <canvas ref={canvasRef} className="block aspect-[7/4] w-full touch-none" />
      </div>

      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#1e2d45] bg-[#0c1424] p-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setMode('tv-1980s')}
            aria-pressed={!isAi}
            className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              !isAi
                ? 'border-amber-400/70 bg-amber-400/15 text-amber-300'
                : 'border-slate-700 bg-slate-800/70 text-slate-300 hover:text-white'
            }`}
          >
            <Radio className="h-3.5 w-3.5" aria-hidden="true" />
            <span>1980s One-Way TV Broadcast</span>
          </button>

          <button
            type="button"
            onClick={() => setMode('ai-datacenter')}
            aria-pressed={isAi}
            className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              isAi
                ? 'border-sky-400/70 bg-sky-400/15 text-sky-300'
                : 'border-slate-700 bg-slate-800/70 text-slate-300 hover:text-white'
            }`}
          >
            <Server className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Modern Two-Way AI Data Center</span>
          </button>
        </div>
      </div>

      {/* Dual-coded readout */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#1e2d45] bg-[#0a111f] px-4 py-3 text-xs font-mono-tabular">
        <span className={`inline-flex items-center gap-2 ${isAi ? 'text-sky-400' : 'text-amber-400'}`}>
          <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            {isAi
              ? 'ACTIVE: Two-Way Fiber Fabric — Dedicated GPU Streams per User'
              : 'ACTIVE: One-Way Broadcast — Passive Reception Only'}
          </span>
        </span>
      </div>
    </div>
  );
};
