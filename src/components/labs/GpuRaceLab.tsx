import React, { useEffect, useRef, useState } from 'react';
import { Cpu, Play, RotateCcw } from 'lucide-react';
import {
  LOGICAL_HEIGHT,
  LOGICAL_WIDTH,
  drawBlueprintGrid,
  drawRoundedRect,
  prepareCanvas,
} from '../../utils/canvasHelpers';

const GRID_DIM = 16;
const TOTAL_TILES = GRID_DIM * GRID_DIM; // 256 macro-tiles representing 4K pixel clusters

export const GpuRaceLab: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [raceState, setRaceState] = useState<'idle' | 'running' | 'complete'>('idle');
  const [telemetry, setTelemetry] = useState({
    cpuTiles: 0,
    gpuTiles: 0,
    cpuMs: 0,
    gpuMs: 0,
  });

  const simRef = useRef({
    running: false,
    cpuProgress: 0,
    gpuProgress: 0,
    startTime: 0,
    cpuFinishMs: 0,
    gpuFinishMs: 0,
  });

  const startRace = () => {
    simRef.current = {
      running: true,
      cpuProgress: 0,
      gpuProgress: 0,
      startTime: performance.now(),
      cpuFinishMs: 0,
      gpuFinishMs: 0,
    };
    setRaceState('running');
    setTelemetry({ cpuTiles: 0, gpuTiles: 0, cpuMs: 0, gpuMs: 0 });
  };

  const resetRace = () => {
    simRef.current = {
      running: false,
      cpuProgress: 0,
      gpuProgress: 0,
      startTime: 0,
      cpuFinishMs: 0,
      gpuFinishMs: 0,
    };
    setRaceState('idle');
    setTelemetry({ cpuTiles: 0, gpuTiles: 0, cpuMs: 0, gpuMs: 0 });
  };

  useEffect(() => {
    let rafId = 0;

    const render = () => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = prepareCanvas(canvas);
        if (ctx) {
          const sim = simRef.current;
          const now = performance.now();

          if (sim.running) {
            // GPU completes almost instantaneously across 1,000 parallel cores
            if (sim.gpuProgress < TOTAL_TILES) {
              sim.gpuProgress = Math.min(TOTAL_TILES, sim.gpuProgress + 88);
              if (sim.gpuProgress >= TOTAL_TILES && sim.gpuFinishMs === 0) {
                sim.gpuFinishMs = Math.max(12, Math.round(now - sim.startTime));
              }
            }

            // Single CPU core steps sequentially
            if (sim.cpuProgress < TOTAL_TILES) {
              sim.cpuProgress = Math.min(TOTAL_TILES, sim.cpuProgress + 1.15);
              if (sim.cpuProgress >= TOTAL_TILES && sim.cpuFinishMs === 0) {
                sim.cpuFinishMs = Math.round(now - sim.startTime);
              }
            }

            const elapsed = Math.round(now - sim.startTime);
            setTelemetry({
              cpuTiles: Math.floor(sim.cpuProgress),
              gpuTiles: Math.floor(sim.gpuProgress),
              cpuMs: sim.cpuFinishMs > 0 ? sim.cpuFinishMs : elapsed,
              gpuMs: sim.gpuFinishMs > 0 ? sim.gpuFinishMs : elapsed,
            });

            if (sim.cpuProgress >= TOTAL_TILES && sim.gpuProgress >= TOTAL_TILES) {
              sim.running = false;
              setRaceState('complete');
            }
          }

          ctx.clearRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
          drawBlueprintGrid(ctx, 28);

          // Divider line
          ctx.strokeStyle = '#1e2d45';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(350, 32);
          ctx.lineTo(350, 372);
          ctx.stroke();

          // Left Zone: Single-Core CPU
          drawRoundedRect(ctx, 36, 46, 280, 312, 10);
          ctx.fillStyle = '#0c1424';
          ctx.fill();
          ctx.strokeStyle = '#253957';
          ctx.lineWidth = 1.5;
          ctx.stroke();

          ctx.fillStyle = '#f8fafc';
          ctx.font = '600 13px "Outfit", sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('1 Sequential CPU Core', 176, 72);
          ctx.fillStyle = '#94a3b8';
          ctx.font = '11px "JetBrains Mono", monospace';
          ctx.fillText('1 Pixel Cluster / Step', 176, 90);

          const cellSize = 14;
          const cpuOriginX = 64;
          const cpuOriginY = 108;

          for (let i = 0; i < TOTAL_TILES; i++) {
            const gx = i % GRID_DIM;
            const gy = Math.floor(i / GRID_DIM);
            const px = cpuOriginX + gx * cellSize;
            const py = cpuOriginY + gy * cellSize;

            if (i < Math.floor(sim.cpuProgress)) {
              ctx.fillStyle = '#fbbf24';
            } else if (sim.running && i === Math.floor(sim.cpuProgress)) {
              ctx.fillStyle = '#ffffff';
            } else {
              ctx.fillStyle = '#162338';
            }
            ctx.fillRect(px, py, cellSize - 2, cellSize - 2);
          }

          ctx.fillStyle = '#fbbf24';
          ctx.font = '600 11px "JetBrains Mono", monospace';
          ctx.fillText(
            `PROGRESS: ${Math.round((sim.cpuProgress / TOTAL_TILES) * 100)}%`,
            176,
            345,
          );

          // Right Zone: 1,000-Core Parallel GPU (Lichu-Lights)
          drawRoundedRect(ctx, 384, 46, 280, 312, 10);
          ctx.fillStyle = '#0c1424';
          ctx.fill();
          ctx.strokeStyle = sim.gpuProgress >= TOTAL_TILES ? '#38bdf8' : '#253957';
          ctx.lineWidth = 1.5;
          ctx.stroke();

          ctx.fillStyle = '#38bdf8';
          ctx.font = '600 13px "Outfit", sans-serif';
          ctx.fillText('1,000 Parallel GPU Cores', 524, 72);
          ctx.fillStyle = '#94a3b8';
          ctx.font = '11px "JetBrains Mono", monospace';
          ctx.fillText('ASML EUV / TSMC Silicon Matrix', 524, 90);

          const gpuOriginX = 412;
          const gpuOriginY = 108;

          for (let i = 0; i < TOTAL_TILES; i++) {
            const gx = i % GRID_DIM;
            const gy = Math.floor(i / GRID_DIM);
            const px = gpuOriginX + gx * cellSize;
            const py = gpuOriginY + gy * cellSize;

            if (i < Math.floor(sim.gpuProgress)) {
              const hue = (gx * 16 + gy * 12) % 360;
              ctx.fillStyle = `hsl(${hue}, 88%, 60%)`;
            } else {
              ctx.fillStyle = '#162338';
            }
            ctx.fillRect(px, py, cellSize - 2, cellSize - 2);
          }

          ctx.fillStyle = '#34d399';
          ctx.font = '600 11px "JetBrains Mono", monospace';
          ctx.fillText(
            `PROGRESS: ${Math.round((sim.gpuProgress / TOTAL_TILES) * 100)}%`,
            524,
            345,
          );

          // Header telemetry bar
          ctx.textAlign = 'left';
          ctx.fillStyle = '#94a3b8';
          ctx.font = '11px "JetBrains Mono", monospace';
          ctx.fillText('4K FRAME BENCHMARK (3840 × 2160 = 8.3M RGB PIXELS)', 36, 28);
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
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#1e2d45] bg-[#0c1424] p-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={startRace}
            className="inline-flex items-center gap-2 rounded-lg bg-sky-400 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-300 whitespace-nowrap shrink-0"
          >
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Render 4K Frame</span>
          </button>

          <button
            type="button"
            onClick={resetRace}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/70 px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-sky-400/50 whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-4 font-mono-tabular text-xs">
          <span className="text-amber-400">
            CPU: {(telemetry.cpuMs / 1000).toFixed(2)}s ({telemetry.cpuTiles}/{TOTAL_TILES})
          </span>
          <span className="text-sky-400">
            GPU: {telemetry.gpuMs} ms ({telemetry.gpuTiles}/{TOTAL_TILES})
          </span>
        </div>
      </div>

      {/* Dual-coded summary */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#1e2d45] bg-[#0a111f] px-4 py-3 text-xs font-mono-tabular">
        <span className="inline-flex items-center gap-2 text-slate-300">
          <Cpu className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
          <span>
            {raceState === 'idle'
              ? 'READY — Click Render 4K Frame to compare sequential vs. parallel cores'
              : raceState === 'running'
                ? 'RACING — GPU parallel Lichu-light matrix already locked while CPU scans'
                : `COMPLETE — GPU finished in ${telemetry.gpuMs} ms vs. CPU ${(telemetry.cpuMs / 1000).toFixed(2)}s`}
          </span>
        </span>
      </div>
    </div>
  );
};
