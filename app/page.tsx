import {
  ArrowRight,
  Check,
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
} from 'lucide-react';
import { SiteHeader } from '@/app/components/SiteHeader';
import { SiteFooter } from '@/app/components/SiteFooter';
import { AnimateIn } from '@/app/components/AnimateIn';
import { HeroArchitecturePanel } from '@/app/components/HeroArchitecturePanel';
import { CopyEmailButton } from '@/app/components/CopyEmailButton';
import { CONTACT_EMAIL, SITE_TAGLINE } from '@/lib/site-config';

/** Shared horizontal rhythm — matches the header so every edge lines up. */
const CONTAINER = 'max-w-[1240px] mx-auto px-6 md:px-10';

const CAPABILITY_PILLARS = [
  {
    title: 'Continual Memory for Any Model',
    description:
      'Runs in the cloud, on-prem, or on-device alongside OpenAI, Claude, Qwen, Gemma, or private models. Keeps evolving context across sessions, overrides stale facts instantly, and survives model swaps.',
    meta: 'Cloud API · Docker · 12–17 MB on-device',
    icon: Database,
  },
  {
    title: 'Native On-Device Multimodal Inference',
    description:
      'LLM, VLM, offline speech recognition, and streaming text-to-speech running natively on AI PCs, phones, and edge boards—fully offline, with no recurring cloud token bills.',
    meta: '0.37 s first audio on AI PCs',
    icon: Cpu,
  },
  {
    title: 'Cloud-Edge & Cross-Device State Relay',
    description:
      'Compact 64–320 KB belief snapshots and a 100,000-entry encrypted cold ledger move between wearables, phones, workstations, and the cloud—no retraining required.',
    meta: 'Cross-model · Cross-silicon · End-to-end encrypted',
    icon: RefreshCw,
  },
] as const;

const LIFECYCLE_STEPS = [
  {
    step: 'Ingest',
    title: 'Live dialogue & corrections',
    desc: 'User turns, preferences, and explicit fact overrides.',
  },
  {
    step: 'Distill',
    title: '< 0.55 ms CPU write',
    desc: 'Structured beliefs updated in 12–17 MB RAM, zero LLM tokens.',
  },
  {
    step: 'Persist & relay',
    title: 'Hot snapshot + cold ledger',
    desc: '64–320 KB active state plus 100K encrypted records (< 4 MB index).',
  },
  {
    step: 'Condition',
    title: 'Any cloud or local model',
    desc: 'Steers frozen cloud APIs or on-device multimodal models.',
  },
] as const;

const ARCHITECTURE_BLOCKS = [
  {
    tag: 'Frozen-weight adaptation',
    title: 'Learn continuously without touching base weights',
    body: 'Instead of fragile LoRA fine-tuning or unbounded RAG prompt stuffing, Fluxient keeps foundation weights frozen. Interactions and corrections are distilled into compact, deterministic state—no catastrophic forgetting, and outdated facts update in sub-millisecond CPU time.',
    highlights: [
      'Zero LLM tokens consumed on memory write',
      'Single-turn corrections supersede stale records',
      'Swap or upgrade base models with no memory loss',
    ],
    icon: Lock,
  },
  {
    tag: 'Two-tier memory',
    title: 'Hot belief snapshots with paged cold storage',
    body: 'Active user, task, and domain beliefs live in a 64–320 KB hot snapshot for instant conditioning, while history scales to 100,000+ encrypted records behind a 3.23 MB resident index.',
    highlights: [
      '12–17 MB total engine RAM',
      '3.23 MB index for 100K encrypted entries',
      'Portable binary state syncs cloud ↔ device',
    ],
    icon: HardDrive,
  },
  {
    tag: 'Decoupled dual engine',
    title: 'Independent memory core, 4-modality runtime',
    body: 'The memory core has no inference dependency—place it in front of cloud APIs on any CPU server, or pair it in-process with our multimodal runtime across Metal, CUDA, Vulkan, OpenVINO, and ARM64/x86 SIMD.',
    highlights: [
      '< 2 ms hardware detection and backend routing',
      'ASR + LLM/VLM + streaming TTS in one process',
      'Per-layer streaming & quantization for 4–8 GB devices',
    ],
    icon: Layers,
  },
] as const;

const BENCHMARK_METRICS = [
  {
    value: '< 0.55',
    unit: 'ms',
    label: 'Pure-CPU memory write',
    detail: 'Zero LLM token burn on ingestion or fact override',
  },
  {
    value: '0.37',
    unit: 's',
    label: 'AI PC first audio',
    detail: 'Co-resident ASR, 9B LLM & streaming TTS',
  },
  {
    value: '3.23',
    unit: 'MB',
    label: '100K cold-ledger index',
    detail: 'Encrypted paged store, 12–17 MB engine RAM',
  },
  {
    value: '< 2',
    unit: 'ms',
    label: 'Hardware auto-routing',
    detail: 'Metal, CUDA, Vulkan, OpenVINO & SIMD',
  },
] as const;

const SILICON_PLATFORMS = [
  {
    category: 'Apple Silicon',
    hardware: 'M1–M4 Mac · A12–A19 iPhone & iPad · Watch',
    backend: 'Metal + Apple Neural Engine',
    summary:
      'Disaggregated ANE prefill with GPU decode and zero-copy memory mapping. Continual learning plus 4B/9B multimodal inference validated within a 6 GB mobile RAM budget; up to 31B on desktop unified memory.',
    stats: [
      { value: '6 GB', label: 'Mobile RAM verified' },
      { value: '0.8B–31B', label: 'Model range' },
      { value: 'ANE + Metal', label: 'Hybrid execution' },
    ],
  },
  {
    category: 'AI PC & Workstations',
    hardware: 'Intel Core Ultra + Arc iGPU · AMD Ryzen AI & Radeon',
    backend: 'OpenVINO · Vulkan 1.2/1.3 · AVX2 / AVX-512',
    summary:
      'Production-verified on commercial AI PCs: speech recognition, a 9B dialogue model with persistent memory, and streaming voice synthesis running concurrently on CPU + integrated GPU.',
    stats: [
      { value: '0.37 s', label: 'TTS first audio' },
      { value: '0.45 s', label: '9B first token' },
      { value: '0.73 RTF', label: 'Continuous speech' },
    ],
  },
  {
    category: 'NVIDIA Data Center & Edge',
    hardware: 'NVIDIA L4 / Hopper / RTX · Jetson & TensorRT',
    backend: 'Full-graph CUDA · TensorRT bring-up',
    summary:
      'Full-graph CUDA execution for high-throughput enterprise memory and inference nodes, plus custom Jetson and TensorRT pipelines for robotics, industrial inspection, and autonomous edge appliances.',
    stats: [
      { value: 'Full-graph', label: 'CUDA kernel path' },
      { value: 'Cloud ↔ Jetson', label: 'State parity' },
      { value: '0.8B–31B', label: 'Model range' },
    ],
  },
  {
    category: 'Mobile SoCs & Embedded NPU',
    hardware: 'Qualcomm Snapdragon · MediaTek Dimensity · Dual-NPU ARM64 Linux',
    backend: 'ARM64 NEON / DotProd · Vulkan · Dedicated NPU',
    summary:
      'Full-duplex offline voice and 4B/9B reasoning on 4 + 5 GB dual-NPU embedded boards and mobile chipsets—no cloud dependency, no swap.',
    stats: [
      { value: '37.5–40.1 tok/s', label: '9B decode' },
      { value: '1.00 s', label: 'Edge board first audio' },
      { value: '< 0.23 ms', label: 'Barge-in stop' },
    ],
  },
] as const;

const COMMERCIAL_SOLUTIONS = [
  {
    number: '01',
    badge: '7-day blinded POC',
    title: 'Long-Term Memory Infrastructure',
    subtitle: 'Cloud REST API · On-prem Docker · Embedded runtime',
    summary:
      'Give existing cloud or private LLM applications persistent, self-correcting user and operational memory—without changing your model provider.',
    points: [
      'Plugs into OpenAI, Claude, Qwen, Gemma, or private endpoints',
      'Sub-millisecond CPU writes, zero external LLM token overhead',
      'Portable hot snapshots + encrypted cold stores survive model migrations',
      '7-day blinded POC on your live multi-session workloads',
    ],
    icon: Server,
  },
  {
    number: '02',
    badge: 'Production-verified',
    title: 'Multimodal Edge Runtime & Silicon Adaptation',
    subtitle: 'AI PCs · Smartphones · Automotive cockpits · Robotics',
    summary:
      'Turnkey offline ASR, LLM/VLM reasoning, and streaming TTS engineered for device OEMs and heterogeneous silicon platforms.',
    points: [
      'Low-latency voice and multimodal pipelines verified on commercial hardware',
      'Graph optimization and NPU/GPU operator bring-up for your target SoC',
      'Co-resident multi-model scheduling within strict RAM and thermal envelopes',
      'Fully offline—no per-device cloud inference OpEx',
    ],
    icon: Smartphone,
  },
  {
    number: '03',
    badge: 'Custom delivery',
    title: 'Continual-Learning Models & Edge Agents',
    subtitle: 'OS assistants · Smart wearables · Air-gapped enterprises',
    summary:
      '0.8B–31B frozen-weight continual-learning models and resident multimodal agents for pre-installed device experiences and regulated on-prem environments.',
    points: [
      'Personalizes on-device while keeping all user data local',
      'Encrypted memory handoff across wearables, mobile, desktop, and private cloud',
      'Domain-specialized compression, quantization, and tool-use conditioning',
      'Built for privacy-critical healthcare, finance, enterprise, and consumer hardware',
    ],
    icon: Shield,
  },
] as const;

function SectionHeader({
  id,
  eyebrow,
  title,
  lede,
  tinted = false,
}: {
  id: string;
  eyebrow: string;
  title: string;
  lede: string;
  tinted?: boolean;
}) {
  return (
    <AnimateIn>
      <div className="max-w-[800px] mb-12 md:mb-16">
        <p
          className={`font-mono text-xs font-medium uppercase tracking-[0.18em] mb-4 ${
            tinted ? 'text-teal-ink' : 'text-teal-strong'
          }`}
        >
          {eyebrow}
        </p>
        <h2
          id={id}
          className="text-[1.85rem] sm:text-4xl md:text-[2.75rem] font-semibold tracking-[-0.03em] leading-[1.1] text-ink text-balance mb-5"
        >
          {title}
        </h2>
        <p className="text-base md:text-lg text-ink-3 leading-relaxed text-pretty">{lede}</p>
      </div>
    </AnimateIn>
  );
}

export default function FluxientHomePage() {
  const mailtoInquiry = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    'Fluxient Evaluation & Partnership Inquiry'
  )}`;

  return (
    <div className="bg-page text-ink min-h-screen flex flex-col">
      <SiteHeader />

      <main id="main" className="flex-1 pt-16">
        {/* ━━ Hero ━━ */}
        <section
          aria-label="Introduction"
          className="relative isolate overflow-hidden border-b border-line"
        >
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-tech-grid bg-tech-grid-fade" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -z-10 -top-48 right-[-10%] h-[560px] w-[560px] rounded-full bg-teal/[0.09] blur-3xl"
          />

          <div
            className={`${CONTAINER} grid lg:grid-cols-12 gap-14 lg:gap-12 items-center pt-16 pb-20 md:pt-24 md:pb-28`}
          >
            <div className="lg:col-span-6 flex flex-col">
              <p className="animate-rise inline-flex items-center gap-2 self-start rounded-full border border-teal/30 bg-teal-soft px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-teal-ink">
                <span className="h-1.5 w-1.5 rounded-full bg-teal" aria-hidden="true" />
                {SITE_TAGLINE}
              </p>

              <h1
                className="animate-rise mt-6 text-[2.6rem] sm:text-[3.4rem] xl:text-[3.85rem] font-semibold tracking-[-0.035em] leading-[1.02] text-ink text-balance"
                style={{ animationDelay: '60ms' }}
              >
                Intelligence that learns continuously and runs{' '}
                <span className="text-teal-strong">locally.</span>
              </h1>

              <p
                className="animate-rise mt-6 text-[17px] md:text-lg text-ink-3 leading-relaxed max-w-[520px] text-pretty"
                style={{ animationDelay: '120ms' }}
              >
                Fluxient builds model-agnostic continual memory for any cloud or local LLM—paired
                with native on-device text, vision, and streaming speech inference across
                heterogeneous silicon.
              </p>

              <div
                className="animate-rise mt-9 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3"
                style={{ animationDelay: '180ms' }}
              >
                <a
                  href="#contact"
                  className="group inline-flex items-center justify-center gap-2 pl-5 pr-4 py-3 text-sm font-medium text-on-ink bg-navy rounded-full hover:bg-navy-hover transition-colors shadow-[0_8px_20px_-10px_rgba(11,27,43,0.6)]"
                >
                  Request Evaluation
                  <ArrowRight
                    size={15}
                    className="text-teal transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href="#capabilities"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-ink rounded-full border border-line-strong bg-card hover:border-ink/40 hover:bg-sunken transition-colors"
                >
                  Explore Capabilities
                </a>
              </div>

              <dl
                className="animate-rise mt-12 pt-6 border-t border-line grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 max-w-[520px]"
                style={{ animationDelay: '240ms' }}
              >
                <div>
                  <dt className="text-xs text-muted mb-1">Works with</dt>
                  <dd className="text-sm font-medium text-ink">OpenAI · Claude · Qwen · Gemma</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted mb-1">Base model weights</dt>
                  <dd className="text-sm font-medium text-ink">Frozen — zero updates</dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-6 animate-rise" style={{ animationDelay: '160ms' }}>
              <HeroArchitecturePanel />
            </div>
          </div>
        </section>

        {/* ━━ Core Capabilities ━━ */}
        <section
          id="capabilities"
          aria-labelledby="capabilities-title"
          className="py-24 md:py-32 scroll-mt-16"
        >
          <div className={CONTAINER}>
            <SectionHeader
              id="capabilities-title"
              eyebrow="Core capabilities"
              title="Persistent memory across models. Native multimodal execution on device."
              lede="Adopt continual learning on its own in the cloud, deploy multimodal inference offline at the edge, or unify both through encrypted state relay."
            />

            <div className="grid md:grid-cols-3 gap-5">
              {CAPABILITY_PILLARS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <AnimateIn key={item.title} delay={idx * 80} className="h-full">
                    <article className="group h-full rounded-2xl border border-line bg-card p-7 md:p-8 flex flex-col transition-[border-color,box-shadow,translate] duration-300 hover:-translate-y-0.5 hover:border-teal/40 hover:shadow-[0_24px_48px_-28px_rgba(11,27,43,0.22)]">
                      <div className="h-11 w-11 rounded-xl bg-teal-soft text-teal-strong flex items-center justify-center mb-7 transition-colors group-hover:bg-navy group-hover:text-teal">
                        <Icon size={20} aria-hidden="true" />
                      </div>
                      <h3 className="text-xl font-semibold text-ink tracking-tight leading-snug mb-3 text-balance">
                        {item.title}
                      </h3>
                      <p className="text-[15px] text-ink-3 leading-relaxed mb-8">
                        {item.description}
                      </p>
                      <p className="mt-auto pt-5 border-t border-line text-[13px] font-medium text-ink-2">
                        {item.meta}
                      </p>
                    </article>
                  </AnimateIn>
                );
              })}
            </div>
          </div>
        </section>

        {/* ━━ Technical Architecture ━━ */}
        <section
          id="architecture"
          aria-labelledby="architecture-title"
          className="py-24 md:py-32 bg-sunken border-y border-line scroll-mt-16"
        >
          <div className={CONTAINER}>
            <SectionHeader
              id="architecture-title"
              tinted
              eyebrow="System architecture"
              title="Continual adaptation without weight updates or cloud lock-in."
              lede="Conventional pipelines force a trade-off between stateless context windows and costly fine-tuning jobs. Fluxient separates evolving knowledge state from frozen model weights."
            />

            {/* Lifecycle flow */}
            <AnimateIn>
              <ol
                aria-label="Continual state lifecycle"
                className="relative grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10 mb-16 md:mb-20"
              >
                <span
                  aria-hidden="true"
                  className="hidden lg:block absolute top-4 left-4 right-[12%] h-px bg-gradient-to-r from-teal/60 via-line-strong to-line-strong"
                />
                {LIFECYCLE_STEPS.map((stage, idx) => (
                  <li key={stage.step} className="relative">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full bg-navy font-mono text-xs font-semibold text-teal ring-4 ring-sunken">
                        {idx + 1}
                      </span>
                      <span className="font-mono text-xs uppercase tracking-[0.14em] text-teal-ink bg-sunken pr-2">
                        {stage.step}
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-ink mb-1.5">{stage.title}</h3>
                    <p className="text-sm text-ink-3 leading-relaxed max-w-[260px]">{stage.desc}</p>
                  </li>
                ))}
              </ol>
            </AnimateIn>

            {/* Architectural pillars — one surface, three columns */}
            <AnimateIn>
              <div className="grid lg:grid-cols-3 rounded-2xl border border-line bg-card divide-y lg:divide-y-0 lg:divide-x divide-line overflow-hidden">
                {ARCHITECTURE_BLOCKS.map((block) => {
                  const Icon = block.icon;
                  return (
                    <article key={block.tag} className="p-7 md:p-9 flex flex-col">
                      <div className="flex items-center gap-2.5 mb-5">
                        <Icon size={16} className="text-teal-strong" aria-hidden="true" />
                        <span className="font-mono text-xs uppercase tracking-[0.12em] text-teal-strong">
                          {block.tag}
                        </span>
                      </div>
                      <h3 className="text-xl font-semibold text-ink tracking-tight leading-snug mb-3 text-balance">
                        {block.title}
                      </h3>
                      <p className="text-[15px] text-ink-3 leading-relaxed mb-7">{block.body}</p>
                      <ul className="mt-auto space-y-2.5">
                        {block.highlights.map((pt) => (
                          <li key={pt} className="flex items-start gap-2.5 text-sm text-ink-2">
                            <Check
                              size={15}
                              className="text-teal-strong mt-0.5 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  );
                })}
              </div>
            </AnimateIn>
          </div>
        </section>

        {/* ━━ Silicon Coverage & Benchmarks ━━ */}
        <section
          id="benchmarks"
          aria-labelledby="benchmarks-title"
          className="py-24 md:py-32 scroll-mt-16"
        >
          <div className={CONTAINER}>
            <SectionHeader
              id="benchmarks-title"
              eyebrow="Heterogeneous silicon"
              title="Measured on physical silicon—from data center GPUs to 4 GB edge boards."
              lede="Sub-2 ms hardware detection routes every workload across Metal, CUDA, Vulkan, OpenVINO, dedicated NPUs, and ARM64/x86 SIMD."
            />

            {/* Headline metrics — the page's mid-scroll navy accent */}
            <AnimateIn>
              <dl className="relative overflow-hidden rounded-3xl bg-navy text-white grid grid-cols-2 lg:grid-cols-4 mb-6">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-24 -bottom-32 h-72 w-72 rounded-full bg-teal/20 blur-3xl"
                />
                {BENCHMARK_METRICS.map((m, idx) => (
                  <div
                    key={m.label}
                    className={`relative flex flex-col p-6 sm:p-8 ${
                      idx % 2 === 1 ? 'border-l border-white/10' : ''
                    } ${idx >= 2 ? 'border-t lg:border-t-0 border-white/10' : ''} ${
                      idx === 2 ? 'lg:border-l' : ''
                    }`}
                  >
                    <dt className="order-2 mt-4 text-sm font-semibold text-white">{m.label}</dt>
                    <dd className="order-1 whitespace-nowrap font-mono text-[1.6rem] sm:text-[2.6rem] font-semibold tracking-[-0.04em] leading-none text-white">
                      {m.value}
                      <span className="ml-1.5 text-base sm:text-xl font-medium tracking-normal text-teal">
                        {m.unit}
                      </span>
                    </dd>
                    <dd className="order-3 mt-1 text-xs sm:text-[13px] text-white/60 leading-snug">
                      {m.detail}
                    </dd>
                  </div>
                ))}
              </dl>
            </AnimateIn>

            {/* Silicon matrix */}
            <div className="grid md:grid-cols-2 gap-6">
              {SILICON_PLATFORMS.map((plat, idx) => (
                <AnimateIn key={plat.category} delay={(idx % 2) * 80} className="h-full">
                  <article className="h-full rounded-2xl border border-line bg-card p-7 md:p-8 flex flex-col transition-colors hover:border-line-strong">
                    <h3 className="text-xl font-semibold text-ink tracking-tight">
                      {plat.category}
                    </h3>
                    <p className="mt-1.5 text-sm text-ink-3">{plat.hardware}</p>
                    <p className="mt-3 self-start font-mono text-[11px] text-teal-ink bg-teal-soft rounded-md px-2 py-1">
                      {plat.backend}
                    </p>
                    <p className="mt-5 mb-8 text-[15px] text-ink-3 leading-relaxed">
                      {plat.summary}
                    </p>
                    <dl className="mt-auto grid sm:grid-cols-3 gap-x-4 gap-y-3 pt-5 border-t border-line">
                      {plat.stats.map((stat) => (
                        <div
                          key={stat.label}
                          className="flex flex-row-reverse items-baseline justify-between gap-3 sm:flex-col-reverse sm:justify-end sm:gap-1"
                        >
                          <dt className="text-xs text-muted">{stat.label}</dt>
                          <dd className="font-mono text-[15px] font-semibold tracking-tight text-ink">
                            {stat.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </article>
                </AnimateIn>
              ))}
            </div>
          </div>
        </section>

        {/* ━━ Commercial Solutions ━━ */}
        <section
          id="solutions"
          aria-labelledby="solutions-title"
          className="py-24 md:py-32 bg-sunken border-y border-line scroll-mt-16"
        >
          <div className={CONTAINER}>
            <SectionHeader
              id="solutions-title"
              tinted
              eyebrow="Deployment & engagement"
              title="Built for enterprise AI teams, device OEMs, and silicon partners."
              lede="Three integration paths: cloud memory infrastructure, turnkey multimodal device runtimes, and custom continual-learning edge agents."
            />

            <AnimateIn>
              <div className="rounded-2xl border border-line bg-card divide-y divide-line">
                {COMMERCIAL_SOLUTIONS.map((sol) => {
                  const Icon = sol.icon;
                  return (
                    <article
                      key={sol.number}
                      className="grid lg:grid-cols-12 gap-7 lg:gap-12 p-7 md:p-10"
                    >
                      <div className="lg:col-span-5">
                        <div className="flex items-center gap-3 mb-5">
                          <span className="inline-flex items-center justify-center h-10 w-10 rounded-xl bg-navy text-teal">
                            <Icon size={18} aria-hidden="true" />
                          </span>
                          <span className="font-mono text-xs text-muted">{sol.number}</span>
                          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-teal-ink bg-teal-soft px-2 py-0.5 rounded-full">
                            {sol.badge}
                          </span>
                        </div>
                        <h3 className="text-2xl font-semibold text-ink tracking-tight leading-snug text-balance">
                          {sol.title}
                        </h3>
                        <p className="mt-2 text-sm text-muted">{sol.subtitle}</p>
                        <p className="mt-4 text-[15px] text-ink-3 leading-relaxed">{sol.summary}</p>
                      </div>

                      <ul className="lg:col-span-7 grid sm:grid-cols-2 gap-x-8 gap-y-4 content-start lg:pt-[3.75rem]">
                        {sol.points.map((pt) => (
                          <li
                            key={pt}
                            className="flex items-start gap-3 text-[15px] text-ink-2 leading-relaxed"
                          >
                            <span className="mt-[3px] flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-soft text-teal-strong">
                              <Check size={12} strokeWidth={3} aria-hidden="true" />
                            </span>
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  );
                })}
              </div>
            </AnimateIn>
          </div>
        </section>

        {/* ━━ Contact ━━ */}
        <section
          id="contact"
          aria-labelledby="contact-title"
          className="py-24 md:py-32 scroll-mt-16"
        >
          <div className={CONTAINER}>
            <AnimateIn variant="scale">
              <div className="relative isolate overflow-hidden rounded-[28px] bg-navy text-white px-7 py-12 sm:px-12 md:px-16 md:py-20">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -z-10 -right-24 -top-24 h-96 w-96 rounded-full bg-teal/25 blur-3xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -z-10 inset-0 opacity-[0.07] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:32px_32px] [mask-image:radial-gradient(ellipse_at_top_right,#000,transparent_65%)]"
                />

                <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-end">
                  <div className="lg:col-span-7">
                    <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-teal mb-4">
                      Evaluations & partnerships
                    </p>
                    <h2
                      id="contact-title"
                      className="text-[1.85rem] sm:text-4xl md:text-[2.75rem] font-semibold tracking-[-0.03em] leading-[1.1] text-white text-balance mb-5"
                    >
                      Evaluate continual learning and native edge inference on your stack.
                    </h2>
                    <p className="text-base md:text-lg text-white/70 leading-relaxed max-w-xl">
                      Schedule a 7-day blinded memory POC, request silicon evaluation benchmarks, or
                      scope custom on-device multimodal agents.
                    </p>

                    <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5">
                      {[
                        '7-day enterprise memory POC',
                        'OEM & custom silicon bring-up',
                        'On-device multimodal agents',
                      ].map((topic) => (
                        <li key={topic} className="flex items-center gap-2 text-sm text-white/80">
                          <Check size={14} className="text-teal" aria-hidden="true" />
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3">
                    <a
                      href={mailtoInquiry}
                      className="group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-teal text-navy font-semibold text-sm hover:bg-[#2cc5b6] transition-colors"
                    >
                      <Mail size={16} aria-hidden="true" />
                      Email Our Team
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
