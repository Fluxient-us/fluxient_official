import { ArrowDownUp, Cpu, Database } from 'lucide-react';

const MODALITIES = [
  { name: 'LLM', detail: 'Text & agents' },
  { name: 'VLM', detail: 'Vision input' },
  { name: 'ASR', detail: 'Offline speech' },
  { name: 'TTS', detail: 'Streaming voice' },
] as const;

export function HeroArchitecturePanel() {
  return (
    <figure
      aria-label="Fluxient architecture: a continual learning memory engine relaying encrypted state to a native on-device multimodal runtime"
      className="relative rounded-[20px] border border-line bg-card/95 p-4 sm:p-6 shadow-[0_1px_0_rgba(11,27,43,0.04),0_32px_64px_-32px_rgba(11,27,43,0.22)]"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-3 px-1 pb-4 sm:pb-5">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full rounded-full bg-teal opacity-60 motion-safe:animate-ping" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-teal" />
          </span>
          <span className="text-[13px] font-semibold text-ink">Fluxient Dual-Core Stack</span>
        </div>
        <span className="hidden sm:inline font-mono text-[11px] text-muted">
          Frozen weights · zero retraining
        </span>
      </div>

      {/* Layer 01 — Continual Learning Memory */}
      <div className="rounded-2xl border border-line bg-sunken p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-[10px] bg-navy text-teal flex items-center justify-center shrink-0">
              <Database size={17} aria-hidden="true" />
            </div>
            <div>
              <p className="font-mono text-[11px] text-teal-ink">Layer 01 · Cloud, on-prem or edge</p>
              <h3 className="text-[15px] font-semibold text-ink tracking-tight">
                Continual Learning Memory
              </h3>
            </div>
          </div>
          <span className="hidden sm:inline-flex font-mono text-[11px] text-ink-3 bg-card border border-line px-2 py-0.5 rounded-md">
            Any LLM
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded-xl bg-card border border-line px-3.5 py-3">
            <div className="font-mono text-lg sm:text-xl font-semibold tracking-tight text-ink">
              64–320 KB
            </div>
            <div className="text-xs text-ink-3 mt-0.5">Hot belief snapshot</div>
          </div>
          <div className="rounded-xl bg-card border border-line px-3.5 py-3">
            <div className="font-mono text-lg sm:text-xl font-semibold tracking-tight text-ink">
              100K+
            </div>
            <div className="text-xs text-ink-3 mt-0.5">Encrypted cold entries</div>
          </div>
        </div>

        <p className="mt-3.5 font-mono text-[11px] text-ink-3">
          <span className="text-ink font-medium">&lt; 0.55 ms</span> CPU write ·{' '}
          <span className="text-ink font-medium">12–17 MB</span> RAM · zero LLM tokens
        </p>
      </div>

      {/* Relay */}
      <div className="relative flex items-center justify-center py-3">
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-[linear-gradient(to_bottom,var(--line-strong)_50%,transparent_50%)] bg-[length:1px_6px]"
        />
        <span className="relative inline-flex items-center gap-1.5 rounded-full border border-teal/40 bg-card px-3 py-1 font-mono text-[11px] text-teal-ink">
          <ArrowDownUp size={12} aria-hidden="true" />
          Encrypted state relay
          <span className="hidden sm:inline">· survives model swaps</span>
        </span>
      </div>

      {/* Layer 02 — Native Multimodal Runtime */}
      <div className="rounded-2xl bg-navy text-white p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-[10px] bg-teal/15 ring-1 ring-inset ring-teal/35 text-teal flex items-center justify-center shrink-0">
              <Cpu size={17} aria-hidden="true" />
            </div>
            <div>
              <p className="font-mono text-[11px] text-teal">Layer 02 · 100% on-device</p>
              <h3 className="text-[15px] font-semibold text-white tracking-tight">
                Native Multimodal Runtime
              </h3>
            </div>
          </div>
          <span className="hidden sm:inline-flex font-mono text-[11px] text-white/80 bg-white/[0.06] border border-white/10 px-2 py-0.5 rounded-md">
            0.8B–31B
          </span>
        </div>

        <div className="grid grid-cols-4 gap-2">
          {MODALITIES.map((mod) => (
            <div
              key={mod.name}
              className="rounded-xl bg-navy-surface ring-1 ring-inset ring-white/[0.08] px-2.5 py-2.5 sm:px-3"
            >
              <div className="font-mono text-[13px] font-semibold text-teal">{mod.name}</div>
              <div className="text-[11px] leading-tight text-white/70 mt-0.5">{mod.detail}</div>
            </div>
          ))}
        </div>

        <p className="mt-3.5 font-mono text-[11px] text-white/65">
          Metal · CUDA · Vulkan · OpenVINO · SIMD{' '}
          <span className="text-teal">· &lt; 2 ms auto-routing</span>
        </p>
      </div>
    </figure>
  );
}
