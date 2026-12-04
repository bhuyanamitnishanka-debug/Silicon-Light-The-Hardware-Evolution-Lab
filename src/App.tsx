import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Download,
  Maximize2,
  ShieldCheck,
} from 'lucide-react';
import { CHAPTERS } from './data/chapters';
import { LightLab } from './components/labs/LightLab';
import { BroadcastLab } from './components/labs/BroadcastLab';
import { CrtLab } from './components/labs/CrtLab';
import { GpuRaceLab } from './components/labs/GpuRaceLab';
import { EmiLab } from './components/labs/EmiLab';
import { DataCenterLab } from './components/labs/DataCenterLab';
import { DiagramLightboxModal, NdaBriefingModal } from './components/Modals';
import { downloadStandaloneHtml } from './utils/standaloneExporter';

const DIAGRAM_IMAGE_SRC = '/assets/aistudio/image_5cf908bb.png';

export default function App() {
  const [activeChapter, setActiveChapter] = useState<number>(0);
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);
  const [ndaModalOpen, setNdaModalOpen] = useState<boolean>(false);
  const [exported, setExported] = useState<boolean>(false);
  const [imgFailed, setImgFailed] = useState<boolean>(false);

  const chapter = CHAPTERS[activeChapter];

  const handleExportHtml = () => {
    downloadStandaloneHtml();
    setExported(true);
    setTimeout(() => setExported(false), 2600);
  };

  const renderActiveLab = () => {
    switch (activeChapter) {
      case 0:
        return <LightLab />;
      case 1:
        return <BroadcastLab />;
      case 2:
        return <CrtLab />;
      case 3:
        return <GpuRaceLab />;
      case 4:
        return <EmiLab />;
      case 5:
        return <DataCenterLab />;
      default:
        return <LightLab />;
    }
  };

  return (
    <div className="min-h-screen bg-[#08101f] text-[#eaf2ff]">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="border-b border-[#1e2d45] bg-[#0a1222]">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
          {/* Zone 1: Single-element brand wordmark */}
          <button
            type="button"
            onClick={() => setActiveChapter(0)}
            className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 text-left hover:text-sky-300 transition-colors"
          >
            Silicon &amp; Light
          </button>

          {/* Zone 2: 4 concise single-line navigation links */}
          <nav
            aria-label="Section shortcuts"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300"
          >
            <button
              type="button"
              onClick={() => setActiveChapter(0)}
              className={`hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
                activeChapter <= 1 ? 'text-sky-400' : ''
              }`}
            >
              Optics &amp; Wave
            </button>
            <button
              type="button"
              onClick={() => setActiveChapter(2)}
              className={`hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
                activeChapter === 2 || activeChapter === 3 ? 'text-sky-400' : ''
              }`}
            >
              Display &amp; GPU
            </button>
            <button
              type="button"
              onClick={() => setActiveChapter(4)}
              className={`hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
                activeChapter === 4 ? 'text-sky-400' : ''
              }`}
            >
              EMI Validation
            </button>
            <button
              type="button"
              onClick={() => setActiveChapter(5)}
              className={`hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
                activeChapter === 5 ? 'text-sky-400' : ''
              }`}
            >
              Data Centers
            </button>
          </nav>

          {/* Zone 3: 1 primary CTA */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleExportHtml}
              className="inline-flex items-center gap-2 rounded-lg bg-sky-400 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-300 whitespace-nowrap shrink-0"
            >
              {exported ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Saved index.html</span>
                </>
              ) : (
                <>
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Export HTML</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Title Strip & 6-Chapter Toolbar */}
      <section className="border-b border-[#1e2d45] bg-[#091120]">
        <div className="mx-auto max-w-[1240px] px-4 py-6 sm:px-6">
          <div className="max-w-3xl">
            <h1 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl [text-wrap:balance]">
              Silicon &amp; Light: The Hardware Evolution Lab
            </h1>
            <p className="mt-1.5 text-sm text-slate-300 sm:text-base">
              From trapping electricity in early glass bulbs and mirrors to satellites, CRT picture
              tubes, parallel GPUs, and modern AI data centers.
            </p>
          </div>

          {/* 6-Chapter Horizontal Selector Toolbar */}
          <div
            role="tablist"
            aria-label="Hardware evolution chapters"
            className="no-scrollbar mt-5 flex items-center gap-2 overflow-x-auto pb-1"
          >
            {CHAPTERS.map((item) => {
              const isSelected = item.id === activeChapter;
              return (
                <button
                  key={item.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveChapter(item.id)}
                  className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'border-sky-400/70 bg-sky-400/15 text-sky-300'
                      : 'border-[#1e2d45] bg-[#101a2d] text-slate-300 hover:border-slate-600 hover:text-white'
                  }`}
                >
                  {item.shortLabel}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dual-Pane Lab Workspace */}
      <main className="mx-auto max-w-[1240px] px-4 py-6 sm:px-6 sm:py-8">
        <div
          role="tabpanel"
          aria-label={chapter.title}
          className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start"
        >
          {/* Left Pane: Engineering Story */}
          <article className="flex flex-col gap-5 rounded-2xl border border-[#1e2d45] bg-[#111827] p-6 lg:col-span-5">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-sky-400">
                <span>{chapter.chapterLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="text-slate-400">{chapter.eraLabel}</span>
              </div>
              <h2 className="mt-2 font-display text-xl font-bold text-white sm:text-2xl [text-wrap:balance]">
                {chapter.title}
              </h2>
              <p className="mt-1.5 text-sm text-slate-300">{chapter.subtitle}</p>
            </div>

            <div className="space-y-3.5 text-[15px] leading-relaxed text-slate-200">
              {chapter.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>

            {/* Bottleneck vs Breakthrough Breakdown */}
            <div className="space-y-3 border-t border-[#1e2d45] pt-4 text-sm">
              <div>
                <span className="font-semibold text-amber-300">Engineering Bottleneck: </span>
                <span className="text-slate-300">{chapter.bottleneck}</span>
              </div>
              <div>
                <span className="font-semibold text-sky-300">How Hardware Solved It: </span>
                <span className="text-slate-300">{chapter.breakthrough}</span>
              </div>
            </div>

            {/* Vivid Analogy Callout (Hairline border, no thick left stripe) */}
            <div className="rounded-xl border border-amber-400/25 bg-amber-400/[0.05] p-4 text-sm text-amber-100">
              <span className="font-semibold text-amber-300">{chapter.analogyTitle}: </span>
              <span>{chapter.analogyText}</span>
            </div>

            {/* Attached CRT vs GPU Visual Reference in Chapters 3 & 4 */}
            {chapter.showDiagram && (
              <div className="space-y-2 border-t border-[#1e2d45] pt-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-300">
                    Architecture Visual Comparison
                  </span>
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-400 hover:text-sky-300 whitespace-nowrap shrink-0"
                  >
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Expand Diagram</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="group relative block w-full overflow-hidden rounded-xl border border-[#1e2d45] bg-[#050b15] text-left transition-colors hover:border-sky-400/50"
                >
                  {imgFailed ? (
                    <div className="flex aspect-video w-full items-center justify-center bg-[#091222] p-4 text-center text-xs text-slate-400">
                      CRT Single Sweeping Beam vs. Parallel GPU Pixel Grid Diagram
                    </div>
                  ) : (
                    <img
                      src={DIAGRAM_IMAGE_SRC}
                      alt="CRT Picture Tube single sweeping electron beam compared with a modern parallel GPU and LED pixel grid"
                      referrerPolicy="no-referrer"
                      onError={() => setImgFailed(true)}
                      className="aspect-video w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                    />
                  )}
                </button>
                <p className="text-xs text-slate-400">{chapter.diagramCaption}</p>
              </div>
            )}

            {/* Private R&D NDA Card in Chapter 6 */}
            {activeChapter === 5 && (
              <div className="rounded-xl border border-amber-400/35 bg-gradient-to-br from-amber-400/[0.08] to-sky-400/[0.06] p-4">
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 text-amber-300 shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-sm font-semibold text-amber-200">
                      Private R&amp;D Hardware (NDA Protected — SelectUSA / RVO Ready)
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">
                      This open simulator covers foundational hardware evolution. Our core Hybrid
                      Electro-Mechanical Data Center and Advanced Materials R&amp;D remains private
                      under NDA for SelectUSA and RVO evaluators.
                    </p>
                    <button
                      type="button"
                      onClick={() => setNdaModalOpen(true)}
                      className="mt-3 rounded-lg bg-amber-400 px-3.5 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-300 whitespace-nowrap shrink-0"
                    >
                      Request NDA Briefing
                    </button>
                  </div>
                </div>
              </div>
            )}
          </article>

          {/* Right Pane: Live HTML5 Canvas Lab */}
          <section className="flex flex-col gap-4 rounded-2xl border border-[#1e2d45] bg-[#111827] p-5 sm:p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-base font-semibold text-white">
                  Interactive Hardware Lab
                </h2>
                <p className="text-xs text-slate-400">
                  Adjust controls or interact directly with the simulation stage below
                </p>
              </div>
              <span className="font-mono-tabular text-xs text-slate-400">
                Module {activeChapter + 1} / {CHAPTERS.length}
              </span>
            </div>

            {renderActiveLab()}

            {/* Chapter Prev/Next Footer */}
            <div className="flex items-center justify-between border-t border-[#1e2d45] pt-4">
              <button
                type="button"
                disabled={activeChapter === 0}
                onClick={() => setActiveChapter((prev) => Math.max(0, prev - 1))}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#1e2d45] bg-[#0c1424] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-sky-400/50 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Previous Chapter</span>
              </button>

              <button
                type="button"
                disabled={activeChapter === CHAPTERS.length - 1}
                onClick={() =>
                  setActiveChapter((prev) => Math.min(CHAPTERS.length - 1, prev + 1))
                }
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#1e2d45] bg-[#0c1424] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-sky-400/50 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0"
              >
                <span>Next Chapter</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </section>
        </div>
      </main>

      <footer className="border-t border-[#1e2d45] py-6 text-center text-xs text-slate-400">
        Silicon &amp; Light: The Hardware Evolution Lab · Open Educational Hardware Physics Simulator
      </footer>

      <DiagramLightboxModal
        open={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        imageSrc={DIAGRAM_IMAGE_SRC}
        caption="Comparison of a single sweeping electron beam inside a CRT Picture Tube versus a parallel GPU driving an LED pixel matrix."
      />

      <NdaBriefingModal
        open={ndaModalOpen}
        onClose={() => setNdaModalOpen(false)}
      />
    </div>
  );
}
