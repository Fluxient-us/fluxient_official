import { ArrowDownUp, Cpu, Database, Layers, ShieldCheck, Sparkles } from 'lucide-react';

export function HeroArchitecturePanel() {
  return (
    <div
      aria-label="Fluxient continual learning and local inference architecture overview"
      className="relative rounded-2xl border border-line-strong/90 bg-card p-5 sm:p-6 md:p-7 shadow-[0_24px_60px_-28px_rgba(11,27,43,0.14)] overflow-hidden"
    >
      {/* Top status bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-line">
        <div className="flex items-center gap-2">
          <span
            className="inline-block h-2 w-2 rounded-full bg-teal"
            aria-hidden="true"
          />
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-ink">
            Fluxient Dual-Core Stack
          </span>
        </div>
        <span className="font-mono text-[11px] text-teal-strong bg-teal-soft px-2.5 py-0.5 rounded-full">
          Frozen Weights · Zero Retraining
        </span>
      </div>

      {/* Layer 1: Continual Learning Memory */}
      <div className="rounded-xl border border-line bg-sunken/85 p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-lg bg-navy text-teal flex items-center justify-center shrink-0">
              <Database size={16} aria-hidden="true" />
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-teal-strong">
                Layer 01 · Cloud, On-Prem or Edge
              </p>
              <h3 className="text-sm sm:text-[15px] font-semibold text-ink tracking-tight">
                Continual Learning Memory Engine
              </h3>
            </div>
          </div>
          <span className="font-mono text-[11px] text-muted bg-card border border-line px-2.5 py-0.5 rounded-md">
            Any LLM
          </span>
        </div>

        {/* Two-tier state boxes */}
        <div className="grid sm:grid-cols-2 gap-2.5 mb-3.5">
          <div className="rounded-lg bg-card border border-line px-3.5 py-2.5">
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="text-xs font-semibold text-ink">Hot Belief Snapshot</span>
              <span className="font-mono text-[11px] font-medium text-teal-strong">
                64–320 KB
              </span>
            </div>
            <p className="text-[11px] text-ink-3 leading-snug">
              Active working beliefs with instant stale-fact override.
            </p>
          </div>

          <div className="rounded-lg bg-card border border-line px-3.5 py-2.5">
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="text-xs font-semibold text-ink">Paged Cold Ledger</span>
              <span className="font-mono text-[11px] font-medium text-teal-strong">
                100K+ entries
              </span>
            </div>
            <p className="text-[11px] text-ink-3 leading-snug">
              Encrypted long-horizon store in a 3.23 MB RAM index.
            </p>
          </div>
        </div>

        {/* Model compatibility + metrics */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-line/80 text-[11px] font-mono">
          <span className="text-ink-3">
            OpenAI · Claude · Qwen · Gemma
          </span>
          <span className="text-ink font-medium">
            &lt; 0.55 ms CPU write · 12–17 MB RAM
          </span>
        </div>
      </div>

      {/* Relay Connector */}
      <div className="my-3 flex items-center justify-between gap-3 px-3 py-2 rounded-lg border border-dashed border-teal/45 bg-teal-soft/55">
        <div className="flex items-center gap-2 min-w-0">
          <ArrowDownUp size={14} className="text-teal-strong shrink-0" aria-hidden="true" />
          <span className="font-mono text-[11px] text-ink-2 truncate">
            Encrypted State Relay across Devices &amp; Model Swaps
          </span>
        </div>
        <span className="hidden sm:inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-teal-strong shrink-0">
          <ShieldCheck size={12} aria-hidden="true" />
          Zero Token Write
        </span>
      </div>

      {/* Layer 2: Native Multimodal Runtime (Deep Navy Accent Block) */}
      <div className="rounded-xl bg-navy text-white p-4 sm:p-5 border border-navy-line">
        <div className="flex flex-wrap items-start justify-between gap-2 mb-3.5">
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-lg bg-teal/15 border border-teal/35 text-teal flex items-center justify-center shrink-0">
              <Cpu size={16} aria-hidden="true" />
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-teal">
                Layer 02 · 100% On-Device Execution
              </p>
              <h3 className="text-sm sm:text-[15px] font-semibold text-white tracking-tight">
                Native Multimodal Inference Runtime
              </h3>
            </div>
          </div>
          <span className="font-mono text-[11px] text-teal bg-white/[0.06] border border-white/10 px-2.5 py-0.5 rounded-md">
            0.8B – 31B
          </span>
        </div>

        {/* 4 Modalities Pills */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3.5">
          {[
            { name: 'LLM', detail: 'Text & Agents' },
            { name: 'VLM', detail: 'Vision Input' },
            { name: 'ASR', detail: 'Offline Speech' },
            { name: 'TTS', detail: '0.37 s Stream' },
          ].map((mod) => (
            <div
              key={mod.name}
              className="rounded-lg bg-navy-surface border border-white/10 px-3 py-2"
            >
              <div className="font-mono text-xs font-semibold text-teal">
                {mod.name}
              </div>
              <div className="text-[11px] text-white/75">{mod.detail}</div>
            </div>
          ))}
        </div>

        {/* Hardware auto-routing footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-white/10 text-[11px] font-mono">
          <span className="text-white/75 flex items-center gap-1.5">
            <Layers size={12} className="text-teal shrink-0" aria-hidden="true" />
            Metal · CUDA · Vulkan · OpenVINO · SIMD
          </span>
          <span className="text-teal font-medium flex items-center gap-1">
            <Sparkles size={11} aria-hidden="true" />
            &lt; 2 ms Auto-Routing
          </span>
        </div>
      </div>
    </div>
  );
}
