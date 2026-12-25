import {
  ArrowRight,
  Cpu,
  Database,
  HardDrive,
  Layers,
  Lock,
  Mail,
  RefreshCw,
  Server,
  Shield,
  Smartphone,
  Zap,
} from 'lucide-react';
import { SiteHeader } from '@/app/components/SiteHeader';
import { SiteFooter } from '@/app/components/SiteFooter';
import { AnimateIn } from '@/app/components/AnimateIn';
import { HeroArchitecturePanel } from '@/app/components/HeroArchitecturePanel';
import { CopyEmailButton } from '@/app/components/CopyEmailButton';
import { CONTACT_EMAIL } from '@/lib/site-config';

const CAPABILITY_PILLARS = [
  {
    no: '01',
    title: 'Continual Memory for Any Model',
    description:
      'Deploy in the cloud, on-prem, or directly on-device alongside OpenAI, Claude, Qwen, Gemma, or private models. Retains evolving context across sessions, overrides stale facts immediately, and survives model swaps.',
    meta: 'Cloud API · Docker · 12–17 MB on-device · < 0.55 ms write',
    icon: Database,
  },
  {
    no: '02',
    title: 'Native On-Device Multimodal Inference',
    description:
      'Run LLM, VLM, offline speech recognition (ASR), and streaming text-to-speech (TTS) natively on AI PCs, phones, and edge boards. Zero recurring cloud token bills, full offline availability, and strict data locality.',
    meta: '0.37 s AI PC first audio · Production-verified on edge hardware',
    icon: Cpu,
  },
  {
    no: '03',
    title: 'Cloud-Edge & Cross-Device State Relay',
    description:
      '64–320 KB hot belief snapshots and 100,000-entry paged encrypted cold ledgers (< 4 MB resident index) relay seamlessly across wearables, phones, workstations, and cloud endpoints without retraining.',
    meta: 'Cross-model · Cross-silicon · End-to-end encrypted state',
    icon: RefreshCw,
  },
] as const;

const ARCHITECTURE_BLOCKS = [
  {
    tag: 'Frozen-Weight Adaptation',
    title: 'Learn continuously without touching base weights',
    body: 'Instead of fragile LoRA fine-tuning loops or unbounded RAG prompt stuffing, Fluxient keeps foundation model weights strictly frozen. Live interactions and user corrections are distilled into compact, deterministic state—preventing catastrophic forgetting while updating outdated facts in sub-millisecond CPU time.',
    highlights: [
      'Zero external LLM token consumption during memory write',
      'Single-turn corrections immediately supersede stale records',
      'Upgrade or switch underlying foundation models with zero memory loss',
    ],
    icon: Lock,
  },
  {
    tag: 'Two-Tier Memory Hierarchy',
    title: 'Hot belief snapshots paired with paged cold storage',
    body: 'Active user, task, and domain beliefs stay ready in a 64–320 KB hot snapshot for zero-latency conditioning, while historical episodes scale to 100,000+ encrypted records backed by a 3.23 MB resident index.',
    highlights: [
      '12–17 MB total memory engine RAM footprint',
      '3.23 MB resident index for 100,000 encrypted cold entries',
      'Portable binary state syncs cleanly between cloud and constrained devices',
    ],
    icon: HardDrive,
  },
  {
    tag: 'Decoupled Dual-Engine Runtime',
    title: 'Independent memory core + heterogeneous 4-modality inference',
    body: 'The continual-learning core carries zero inference dependency—drop it in front of cloud APIs on any CPU server, or pair it in-process with our multimodal runtime across Metal, CUDA, Vulkan, OpenVINO, and ARM64/x86 SIMD.',
    highlights: [
      '< 2 ms automatic hardware capability detection and backend routing',
      'Single-process co-residency for ASR + LLM/VLM + streaming TTS',
      'Per-layer streaming and quantization tailored for 4–8 GB edge budgets',
    ],
    icon: Layers,
  },
] as const;

const BENCHMARK_METRICS = [
  {
    value: '< 0.55 ms',
    label: 'Pure-CPU Memory Write',
    detail: 'Zero LLM token burn on ingestion or fact override',
  },
  {
    value: '0.37 s',
    label: 'AI PC First-Audio Latency',
    detail: 'Co-resident ASR, 9B LLM & streaming TTS',
  },
  {
    value: '3.23 MB',
    label: '100K Cold-Ledger Index',
    detail: 'Encrypted paged store with 12–17 MB engine RAM',
  },
  {
    value: '< 2 ms',
    label: 'Hardware Auto-Routing',
    detail: 'Metal, CUDA, Vulkan, OpenVINO & SIMD',
  },
] as const;

const SILICON_PLATFORMS = [
  {
    category: 'Apple Silicon',
    hardware: 'M1–M4 Mac · A12–A19 iPhone & iPad · Watch',
    backend: 'Metal + Apple Neural Engine (ANE)',
    summary:
      'Disaggregated ANE prefill + GPU decode and zero-copy memory mapping. Frozen-weight continual learning and 4B/9B multimodal inference validated within a 6 GB mobile RAM budget; up to 31B on unified desktop memory.',
    stats: ['6 GB mobile RAM verified', '0.8B–31B model range', 'Hybrid ANE + Metal'],
  },
  {
    category: 'AI PC & Workstations',
    hardware: 'Intel Core Ultra + Arc iGPU · AMD Ryzen AI & Radeon',
    backend: 'OpenVINO · Vulkan 1.2/1.3 · AVX2 / AVX-512',
    summary:
      'Production-verified on commercial AI PCs. Co-resident speech recognition, 9B dialogue model with persistent memory, and streaming voice synthesis running concurrently on CPU + integrated GPU.',
    stats: ['0.37 s TTS first audio', '0.45 s 9B first token', 'RTF 0.73 continuous speech'],
  },
  {
    category: 'NVIDIA Data Center & Edge',
    hardware: 'NVIDIA L4 / Hopper / RTX · Jetson & TensorRT',
    backend: 'Full-Graph CUDA · TensorRT Bring-Up',
    summary:
      'Full-graph CUDA execution for high-throughput enterprise memory + inference nodes, with custom Jetson and TensorRT pipelines for robotics, industrial inspection, and autonomous edge appliances.',
    stats: ['Full-graph CUDA kernel path', 'Cloud-to-Jetson state parity', '0.8B–31B models'],
  },
  {
    category: 'Mobile SoCs & Embedded NPU',
    hardware: 'Qualcomm Snapdragon · MediaTek Dimensity · Dual-NPU ARM64 Linux',
    backend: 'ARM64 NEON / DotProd · Vulkan · Dedicated NPU',
    summary:
      'Full-duplex offline voice and 4B/9B reasoning on constrained 4 + 5 GB dual-NPU embedded boards and mobile chipsets—operating with zero cloud dependency and zero swap.',
    stats: ['37.5–40.1 tok/s 9B decode', '1.00 s edge board first audio', '< 0.23 ms barge-in stop'],
  },
] as const;

const COMMERCIAL_SOLUTIONS = [
  {
    number: '01',
    badge: '7-Day Blinded POC',
    title: 'Long-Term Memory Infrastructure',
    subtitle: 'Cloud REST API · On-Prem Docker · Embedded Runtime',
    summary:
      'Equip existing cloud or private LLM applications with persistent, self-correcting user and operational memory—without changing your base model provider.',
    points: [
      'Plugs directly into OpenAI, Claude, Qwen, Gemma, or private endpoints',
      'Sub-millisecond pure-CPU writes with zero external LLM token overhead',
      'Portable hot snapshots + encrypted cold stores survive model migrations',
      '7-day blinded POC evaluated against your live multi-session workloads',
    ],
    icon: Server,
  },
  {
    number: '02',
    badge: 'Production-Verified',
    title: 'Multimodal Edge Runtime & Silicon Adaptation',
    subtitle: 'AI PCs · Smartphones · Automotive Cockpits · Robotics',
    summary:
      'Turnkey offline ASR, LLM/VLM reasoning, and streaming TTS engineered for commercial device OEMs and heterogeneous silicon platforms.',
    points: [
      'Production-verified low-latency voice and multimodal pipelines on commercial hardware',
      'Custom graph optimization and NPU/GPU operator bring-up for target SoCs',
      'Co-resident multi-model scheduling within strict RAM and thermal envelopes',
      '100% offline capable—eliminating per-device cloud inference OpEx',
    ],
    icon: Smartphone,
  },
  {
    number: '03',
    badge: 'Custom Delivery',
    title: 'Continual-Learning Models & Edge Agents',
    subtitle: 'OS Assistants · Smart Wearables · Air-Gapped Enterprises',
    summary:
      '0.8B–31B frozen-weight continual-learning models and resident multimodal agents built for pre-installed device experiences and regulated on-prem environments.',
    points: [
      'Personalizes continuously on-device while keeping all user data local',
      'Seamless encrypted memory handoff across wearables, mobile, desktop, and private cloud',
      'Domain-specialized model compression, quantization, and tool-use conditioning',
      'Designed for privacy-critical healthcare, financial, enterprise, and consumer hardware',
    ],
    icon: Shield,
  },
] as const;

export default function FluxientHomePage() {
  const mailtoInquiry = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    'Fluxient Evaluation & Partnership Inquiry'
  )}`;

  return (
    <div className="bg-page text-ink min-h-screen flex flex-col">
      <SiteHeader />

      <main className="flex-1 pt-16">
        {/* ━━ Band 1: Hero ━━ */}
        <section className="relative bg-tech-grid border-b border-line px-6 pt-14 pb-20 md:pt-20 md:pb-28 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-40 right-0 h-[480px] w-[480px] rounded-full bg-teal/[0.07] blur-3xl"
          />

          <div className="relative max-w-[1240px] mx-auto grid lg:grid-cols-12 gap-12 lg:gap-12 items-center">
            <div className="lg:col-span-5 flex flex-col gap-6">
              <AnimateIn variant="fade" duration={600}>
                <div className="inline-flex items-center gap-2 self-start rounded-full border border-teal/30 bg-teal-soft/80 px-3.5 py-1">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-teal"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-teal-strong">
                    Continuous Learning · Local Inference
                  </span>
                </div>
              </AnimateIn>

              <AnimateIn variant="fade-up" delay={70} duration={700}>
                <h1 className="text-[2.5rem] sm:text-[3.1rem] lg:text-[3.45rem] font-semibold tracking-[-0.03em] leading-[1.06] text-ink">
                  Intelligence That Learns Continuously and Runs Locally.
                </h1>
              </AnimateIn>

              <AnimateIn variant="fade-up" delay={150} duration={700}>
                <p className="text-base md:text-[17px] text-ink-2 leading-relaxed max-w-[490px]">
                  Fluxient builds model-agnostic continual memory for any cloud or
                  local LLM—paired with native on-device text, vision, and
                  streaming speech inference across heterogeneous silicon.
                </p>
              </AnimateIn>

              <AnimateIn variant="fade-up" delay={230} duration={700}>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href="#capabilities"
                    className="group inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-on-ink bg-navy rounded-full hover:bg-navy-hover transition-colors"
                  >
                    <span>Explore Capabilities</span>
                    <ArrowRight
                      size={14}
                      className="text-teal transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-ink bg-card border border-line-strong rounded-full hover:border-ink hover:bg-sunken transition-colors"
                  >
                    <span>Request Evaluation</span>
                  </a>
                </div>
              </AnimateIn>

              <AnimateIn variant="fade" delay={320} duration={700}>
                <div className="pt-3 border-t border-line flex flex-wrap items-center gap-x-5 gap-y-1.5 font-mono text-xs text-muted">
                  <span>OpenAI · Claude · Qwen · Gemma</span>
                  <span className="text-faint" aria-hidden="true">
                    /
                  </span>
                  <span>Zero Weight Updates</span>
                </div>
              </AnimateIn>
            </div>

            <div className="lg:col-span-7">
              <AnimateIn variant="fade-up" delay={140} duration={750}>
                <HeroArchitecturePanel />
              </AnimateIn>
            </div>
          </div>
        </section>

        {/* ━━ Band 2: Core Capabilities ━━ */}
        <section
          id="capabilities"
          className="py-20 md:py-26 px-6 border-b border-line scroll-mt-16"
        >
          <div className="max-w-[1240px] mx-auto">
            <AnimateIn variant="fade-up">
              <div className="max-w-2xl mb-12">
                <p className="text-xs font-mono uppercase tracking-[0.24em] text-teal-strong mb-3">
                  Core Capabilities
                </p>
                <h2 className="text-2xl sm:text-3xl md:text-[2.35rem] font-semibold tracking-[-0.025em] leading-[1.12] text-ink mb-3.5">
                  Persistent memory across models. Native multimodal execution on device.
                </h2>
                <p className="text-sm md:text-base text-ink-3 leading-relaxed">
                  Adopt continual learning independently in the cloud, deploy multimodal inference offline at the edge, or unify both through encrypted state relay.
                </p>
              </div>
            </AnimateIn>

            <div className="grid md:grid-cols-3 gap-5">
              {CAPABILITY_PILLARS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <AnimateIn key={item.no} variant="fade-up" delay={idx * 70}>
                    <article className="h-full rounded-2xl border border-line bg-card p-7 md:p-8 flex flex-col justify-between hover:border-teal/50 hover:shadow-[0_16px_40px_-24px_rgba(11,27,43,0.12)] transition-all">
                      <div>
                        <div className="flex items-center justify-between gap-3 mb-5">
                          <span className="font-mono text-xs font-semibold text-teal-strong bg-teal-soft px-2.5 py-1 rounded-md">
                            {item.no}
                          </span>
                          <div className="h-9 w-9 rounded-xl bg-sunken border border-line flex items-center justify-center text-ink">
                            <Icon size={17} aria-hidden="true" />
                          </div>
                        </div>

                        <h3 className="text-lg md:text-xl font-semibold text-ink tracking-tight mb-3">
                          {item.title}
                        </h3>
                        <p className="text-sm text-ink-2 leading-relaxed mb-6">
                          {item.description}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-line font-mono text-xs text-muted">
                        {item.meta}
                      </div>
                    </article>
                  </AnimateIn>
                );
              })}
            </div>
          </div>
        </section>

        {/* ━━ Band 3: Technical Architecture ━━ */}
        <section
          id="architecture"
          className="py-20 md:py-26 px-6 bg-sunken border-b border-line scroll-mt-16"
        >
          <div className="max-w-[1240px] mx-auto">
            <AnimateIn variant="fade-up">
              <div className="max-w-2xl mb-12">
                <p className="text-xs font-mono uppercase tracking-[0.24em] text-teal-strong mb-3">
                  System Architecture
                </p>
                <h2 className="text-2xl sm:text-3xl md:text-[2.35rem] font-semibold tracking-[-0.025em] leading-[1.12] text-ink mb-3.5">
                  Continual adaptation without weight updates or cloud lock-in.
                </h2>
                <p className="text-sm md:text-base text-ink-3 leading-relaxed">
                  Conventional pipelines force a trade-off between stateless context windows and costly fine-tuning jobs. Fluxient separates evolving knowledge state from frozen model weights.
                </p>
              </div>
            </AnimateIn>

            {/* Pipeline Flow Bar */}
            <AnimateIn variant="fade-up" delay={60}>
              <div className="rounded-2xl border border-line bg-card p-5 md:p-6 mb-8">
                <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted mb-4">
                  End-to-End Continual State Lifecycle
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {[
                    {
                      step: '01 · Ingest',
                      title: 'Live Dialogue & Corrections',
                      desc: 'Streams user turns, preferences, and explicit fact overrides.',
                    },
                    {
                      step: '02 · Distill',
                      title: '< 0.55 ms Pure-CPU Write',
                      desc: 'Updates structured beliefs in 12–17 MB RAM with zero LLM tokens.',
                    },
                    {
                      step: '03 · Persist & Relay',
                      title: 'Hot Snapshot + Cold Ledger',
                      desc: '64–320 KB active state + 100K encrypted paged records (< 4 MB index).',
                    },
                    {
                      step: '04 · Condition',
                      title: 'Any Cloud or Local Model',
                      desc: 'Steers frozen-weight cloud APIs or native on-device 4-modality models.',
                    },
                  ].map((stage) => (
                    <div
                      key={stage.step}
                      className="rounded-xl bg-sunken/80 border border-line p-4"
                    >
                      <div className="font-mono text-[11px] font-medium text-teal-strong mb-1">
                        {stage.step}
                      </div>
                      <div className="text-sm font-semibold text-ink mb-1">
                        {stage.title}
                      </div>
                      <p className="text-xs text-ink-3 leading-relaxed">
                        {stage.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </AnimateIn>

            {/* 3 Architectural Pillars */}
            <div className="grid lg:grid-cols-3 gap-5">
              {ARCHITECTURE_BLOCKS.map((block, idx) => {
                const Icon = block.icon;
                return (
                  <AnimateIn key={block.tag} variant="fade-up" delay={100 + idx * 70}>
                    <article className="h-full rounded-2xl border border-line bg-card p-7 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-2.5 mb-4">
                          <div className="h-8 w-8 rounded-lg bg-teal-soft text-teal-strong flex items-center justify-center shrink-0">
                            <Icon size={16} aria-hidden="true" />
                          </div>
                          <span className="font-mono text-xs font-medium uppercase tracking-wider text-teal-strong">
                            {block.tag}
                          </span>
                        </div>

                        <h3 className="text-lg font-semibold text-ink tracking-tight mb-2.5 leading-snug">
                          {block.title}
                        </h3>
                        <p className="text-sm text-ink-2 leading-relaxed mb-6">
                          {block.body}
                        </p>
                      </div>

                      <ul className="space-y-2 pt-4 border-t border-line">
                        {block.highlights.map((pt) => (
                          <li key={pt} className="text-xs text-ink-3 flex items-start gap-2">
                            <span
                              className="inline-block h-1.5 w-1.5 rounded-full bg-teal mt-1.5 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  </AnimateIn>
                );
              })}
            </div>
          </div>
        </section>

        {/* ━━ Band 4: Silicon Coverage & Hardware Benchmarks ━━ */}
        <section
          id="benchmarks"
          className="py-20 md:py-26 px-6 border-b border-line scroll-mt-16"
        >
          <div className="max-w-[1240px] mx-auto">
            <AnimateIn variant="fade-up">
              <div className="max-w-2xl mb-12">
                <p className="text-xs font-mono uppercase tracking-[0.24em] text-teal-strong mb-3">
                  Heterogeneous Silicon &amp; Telemetry
                </p>
                <h2 className="text-2xl sm:text-3xl md:text-[2.35rem] font-semibold tracking-[-0.025em] leading-[1.12] text-ink mb-3.5">
                  Measured on physical silicon—from data center GPUs to 4 GB edge boards.
                </h2>
                <p className="text-sm md:text-base text-ink-3 leading-relaxed">
                  Automatic sub-2 ms hardware capability detection routes workloads across Metal, CUDA, Vulkan, OpenVINO, dedicated NPUs, and ARM64/x86 SIMD.
                </p>
              </div>
            </AnimateIn>

            {/* Key Metrics Strip */}
            <AnimateIn variant="fade-up" delay={50}>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
                {BENCHMARK_METRICS.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-2xl border border-line bg-sunken/70 p-5 md:p-6"
                  >
                    <div className="font-mono text-2xl sm:text-3xl font-semibold tracking-tight text-ink mb-1.5">
                      {m.value}
                    </div>
                    <div className="text-xs sm:text-sm font-semibold text-teal-strong mb-1">
                      {m.label}
                    </div>
                    <p className="text-xs text-ink-3 leading-snug">{m.detail}</p>
                  </div>
                ))}
              </div>
            </AnimateIn>

            {/* 2x2 Global Silicon Matrix */}
            <div className="grid md:grid-cols-2 gap-5">
              {SILICON_PLATFORMS.map((plat, idx) => (
                <AnimateIn key={plat.category} variant="fade-up" delay={80 + idx * 60}>
                  <article className="h-full rounded-2xl border border-line bg-card p-7 flex flex-col justify-between hover:border-line-strong transition-colors">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <h3 className="text-lg font-semibold text-ink tracking-tight">
                          {plat.category}
                        </h3>
                        <span className="font-mono text-[11px] text-teal-strong bg-teal-soft px-2.5 py-0.5 rounded-full">
                          {plat.backend}
                        </span>
                      </div>

                      <p className="font-mono text-xs text-muted mb-4">
                        {plat.hardware}
                      </p>

                      <p className="text-sm text-ink-2 leading-relaxed mb-6">
                        {plat.summary}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-4 border-t border-line">
                      {plat.stats.map((stat) => (
                        <span
                          key={stat}
                          className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-2 bg-sunken border border-line px-3 py-1 rounded-full"
                        >
                          <Zap
                            size={11}
                            className="text-teal-strong shrink-0"
                            aria-hidden="true"
                          />
                          {stat}
                        </span>
                      ))}
                    </div>
                  </article>
                </AnimateIn>
              ))}
            </div>
          </div>
        </section>

        {/* ━━ Band 5: Commercial Solutions & Deployment ━━ */}
        <section
          id="solutions"
          className="py-20 md:py-26 px-6 bg-sunken border-b border-line scroll-mt-16"
        >
          <div className="max-w-[1240px] mx-auto">
            <AnimateIn variant="fade-up">
              <div className="max-w-2xl mb-12">
                <p className="text-xs font-mono uppercase tracking-[0.24em] text-teal-strong mb-3">
                  Deployment &amp; Commercial Offerings
                </p>
                <h2 className="text-2xl sm:text-3xl md:text-[2.35rem] font-semibold tracking-[-0.025em] leading-[1.12] text-ink mb-3.5">
                  Built for enterprise AI teams, device OEMs, and silicon partners.
                </h2>
                <p className="text-sm md:text-base text-ink-3 leading-relaxed">
                  Flexible integration paths spanning cloud memory infrastructure, turnkey multimodal device runtimes, and custom continual-learning edge agents.
                </p>
              </div>
            </AnimateIn>

            <div className="space-y-5">
              {COMMERCIAL_SOLUTIONS.map((sol, idx) => {
                const Icon = sol.icon;
                return (
                  <AnimateIn key={sol.number} variant="fade-up" delay={idx * 70}>
                    <article className="rounded-2xl border border-line bg-card p-7 md:p-9 hover:border-line-strong transition-colors">
                      <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-start">
                        <div className="lg:col-span-5">
                          <div className="flex flex-wrap items-center gap-3 mb-3.5">
                            <span className="inline-flex items-center justify-center h-8 w-8 rounded-lg bg-navy text-teal">
                              <Icon size={16} aria-hidden="true" />
                            </span>
                            <span className="font-mono text-xs font-semibold text-muted">
                              {sol.number}
                            </span>
                            <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-teal-strong bg-teal-soft px-2.5 py-0.5 rounded-full">
                              {sol.badge}
                            </span>
                          </div>

                          <h3 className="text-xl md:text-2xl font-semibold text-ink tracking-tight mb-1.5 leading-snug">
                            {sol.title}
                          </h3>
                          <p className="font-mono text-xs text-muted mb-4">
                            {sol.subtitle}
                          </p>
                          <p className="text-sm text-ink-2 leading-relaxed">
                            {sol.summary}
                          </p>
                        </div>

                        <div className="lg:col-span-7 grid sm:grid-cols-2 gap-3">
                          {sol.points.map((pt) => (
                            <div
                              key={pt}
                              className="rounded-xl bg-sunken/80 border border-line p-4 flex items-start gap-2.5"
                            >
                              <span
                                className="inline-block h-1.5 w-1.5 rounded-full bg-teal mt-1.5 shrink-0"
                                aria-hidden="true"
                              />
                              <p className="text-xs sm:text-[13px] text-ink-2 leading-relaxed">
                                {pt}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </article>
                  </AnimateIn>
                );
              })}
            </div>
          </div>
        </section>

        {/* ━━ Band 6: Contact & Evaluation CTA ━━ */}
        <section id="contact" className="py-20 md:py-24 px-6 scroll-mt-16">
          <div className="max-w-[1240px] mx-auto">
            <AnimateIn variant="fade-up">
              <div className="relative rounded-3xl bg-navy text-white px-7 py-12 sm:px-10 md:px-14 md:py-16 overflow-hidden border border-navy-line shadow-[0_28px_70px_-30px_rgba(11,27,43,0.45)]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-teal/20 blur-3xl"
                />

                <div className="relative grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                  <div className="lg:col-span-7">
                    <p className="font-mono text-xs uppercase tracking-[0.24em] text-teal mb-3">
                      Evaluations &amp; Partnerships
                    </p>
                    <h2 className="text-2xl sm:text-3xl md:text-[2.3rem] font-semibold tracking-[-0.025em] leading-[1.14] text-white mb-4">
                      Evaluate continual learning and native edge inference on your stack.
                    </h2>
                    <p className="text-sm sm:text-base text-white/75 leading-relaxed max-w-xl mb-6">
                      Reach out directly to schedule a 7-day blinded memory POC, request silicon evaluation benchmarks, or scope custom on-device multimodal agents.
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {[
                        '7-Day Enterprise Memory POC',
                        'OEM & Custom Silicon Bring-Up',
                        'On-Device Multimodal Agents',
                      ].map((topic) => (
                        <span
                          key={topic}
                          className="font-mono text-[11px] text-white/80 bg-white/[0.06] border border-white/12 px-3 py-1 rounded-full"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3">
                    <a
                      href={mailtoInquiry}
                      className="group inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-teal text-navy font-semibold text-sm hover:brightness-105 transition-all"
                    >
                      <Mail size={16} aria-hidden="true" />
                      <span>Email Our Team</span>
                      <ArrowRight
                        size={15}
                        className="transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>

                    <CopyEmailButton email={CONTACT_EMAIL} variant="on-navy" />
                  </div>
                </div>
              </div>
            </AnimateIn>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
