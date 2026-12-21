/**
 * Contextual illustrations for service cards. Each is drawn with SVG or
 * plain elements so it inherits the theme, and animates only while its card
 * is hovered, focused or in view (large cards, and every card on touch
 * screens) — see `.visual-anim`.
 */
const anim = (name, duration, delay = 0, extra = '') => ({
  animation: `${name} ${duration}s ${extra || 'var(--ease-out-expo)'} ${delay}s infinite alternate`,
})

const flow = { animation: 'visual-flow 2.4s linear infinite' }

function CodeVisual() {
  const lines = [
    { w: '42%', indent: 0, tone: 'bg-electric' },
    { w: '58%', indent: 1, tone: 'bg-fg/25' },
    { w: '36%', indent: 2, tone: 'bg-violet' },
    { w: '64%', indent: 2, tone: 'bg-fg/25' },
    { w: '28%', indent: 1, tone: 'bg-electric/70' },
    { w: '50%', indent: 1, tone: 'bg-fg/25' },
    { w: '22%', indent: 0, tone: 'bg-fg/25' },
  ]
  return (
    <div className="flex h-full flex-col justify-center gap-3 rounded-2xl border border-line bg-bg/50 p-5 font-mono text-[10px]">
      {lines.map((line, index) => (
        <div key={index} className="flex items-center gap-4">
          <span className="w-3 text-right text-faint">{index + 1}</span>
          <span
            className={`visual-anim h-2 rounded-full ${line.tone}`}
            style={{
              width: line.w,
              marginLeft: line.indent * 16,
              animation: `visual-type 0.9s var(--ease-out-expo) ${index * 0.12}s both`,
            }}
          />
          {index === lines.length - 1 ? (
            <span
              className="visual-anim h-3.5 w-px bg-accent"
              style={{ animation: 'visual-blink 1s steps(1) infinite' }}
            />
          ) : null}
        </div>
      ))}
    </div>
  )
}

function BrowserVisual() {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-bg/50">
      <div className="flex gap-1 border-b border-line px-3 py-2">
        {[0, 1, 2].map((dot) => (
          <span key={dot} className="size-1.5 rounded-full bg-fg/20" />
        ))}
      </div>
      <div className="grid flex-1 grid-cols-3 gap-2 p-3">
        <div
          className="visual-anim col-span-3 rounded-lg bg-gradient-to-r from-electric/40 to-violet/30"
          style={anim('visual-float', 2.4)}
        />
        {[0, 1, 2].map((card) => (
          <div
            key={card}
            className="visual-anim rounded-lg border border-line bg-surface-2"
            style={anim('visual-float', 2.4, 0.2 + card * 0.15)}
          />
        ))}
      </div>
    </div>
  )
}

function PhoneVisual() {
  return (
    <div className="flex h-full items-center justify-center">
      <div className="relative flex h-full max-h-[22rem] min-h-[12rem] w-[46%] min-w-[8.5rem] flex-col gap-2 rounded-[1.6rem] border border-line-strong bg-bg/60 p-2.5">
        <span className="mx-auto h-1 w-8 rounded-full bg-fg/20" />
        <div
          className="visual-anim h-[30%] rounded-xl bg-gradient-to-br from-electric/50 to-violet/40"
          style={anim('visual-float', 2.6)}
        />
        {[0, 1, 2].map((row) => (
          <div
            key={row}
            className="visual-anim flex items-center gap-2 rounded-lg border border-line p-1.5"
            style={anim('visual-float', 2.6, 0.15 * (row + 1))}
          >
            <span className="size-4 rounded-md bg-fg/15" />
            <span className="h-1.5 flex-1 rounded-full bg-fg/15" />
          </div>
        ))}
        <div className="mt-auto flex justify-around border-t border-line pt-2">
          {[0, 1, 2, 3].map((tab) => (
            <span
              key={tab}
              className={`size-1.5 rounded-full ${tab === 0 ? 'bg-accent' : 'bg-fg/20'}`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

function LayersVisual() {
  return (
    <div className="relative mx-auto h-full w-[70%] min-h-[7rem]">
      {[0, 1, 2].map((layer) => (
        <div
          key={layer}
          className="visual-anim absolute h-[38%] rounded-xl border border-line-strong bg-surface-2"
          style={{
            top: `${10 + layer * 20}%`,
            left: `${layer * 8}%`,
            right: `${-layer * 8}%`,
            opacity: 1 - layer * 0.25,
            ...anim('visual-float', 2.2, layer * 0.2),
          }}
        >
          <span className="absolute left-3 top-3 h-1.5 w-1/3 rounded-full bg-accent/70" />
        </div>
      ))}
    </div>
  )
}

function BezierVisual() {
  return (
    <svg viewBox="0 0 200 110" className="h-full w-full" fill="none">
      <path
        d="M20 90 C 60 10, 140 10, 180 90"
        stroke="var(--c-line-strong)"
        strokeDasharray="3 4"
      />
      <path
        className="visual-anim"
        d="M20 90 C 60 10, 140 10, 180 90"
        stroke="#4388FF"
        strokeWidth="2"
        strokeDasharray="4 9"
        style={flow}
      />
      <line x1="20" y1="90" x2="60" y2="10" stroke="var(--c-faint)" />
      <line x1="180" y1="90" x2="140" y2="10" stroke="var(--c-faint)" />
      {[
        [20, 90],
        [180, 90],
      ].map(([x, y]) => (
        <rect
          key={x}
          x={x - 5}
          y={y - 5}
          width="10"
          height="10"
          fill="var(--c-bg)"
          stroke="#4388FF"
          strokeWidth="1.5"
        />
      ))}
      {[
        [60, 10],
        [140, 10],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="4" fill="#7C3AED" />
      ))}
    </svg>
  )
}

function AgentsVisual() {
  const nodes = [
    [40, 60],
    [130, 22],
    [130, 98],
    [230, 60],
    [320, 30],
    [320, 92],
  ]
  const edges = [
    [0, 1],
    [0, 2],
    [1, 3],
    [2, 3],
    [3, 4],
    [3, 5],
  ]
  return (
    <svg viewBox="0 0 360 120" className="h-full w-full" fill="none">
      {edges.map(([a, b]) => {
        const d = `M${nodes[a][0]} ${nodes[a][1]} L${nodes[b][0]} ${nodes[b][1]}`
        return (
          <g key={`${a}-${b}`}>
            <path d={d} stroke="var(--c-line-strong)" />
            <path
              className="visual-anim"
              d={d}
              stroke="#4388FF"
              strokeWidth="1.5"
              strokeDasharray="3 10"
              style={flow}
            />
          </g>
        )
      })}
      {nodes.map(([x, y], index) => (
        <g key={index}>
          <circle
            cx={x}
            cy={y}
            r={index === 3 ? 15 : 9}
            fill="var(--c-surface-2)"
            stroke={index === 3 ? '#7C3AED' : 'var(--c-line-strong)'}
            strokeWidth="1.5"
          />
          {index === 3 ? <circle cx={x} cy={y} r="5" fill="#7C3AED" /> : null}
        </g>
      ))}
    </svg>
  )
}

function PipelineVisual() {
  const stages = ['build', 'test', 'deploy']
  return (
    <div className="flex h-full items-center gap-2">
      {stages.map((stage, index) => (
        <div key={stage} className="flex flex-1 items-center gap-2">
          <div className="flex flex-1 flex-col items-center gap-2 rounded-xl border border-line bg-bg/50 px-2 py-4">
            <span className="relative flex size-2.5">
              <span
                className="visual-anim absolute inset-0 rounded-full bg-accent"
                style={{ animation: `pulse-dot 2s var(--ease-out-expo) ${index * 0.4}s infinite` }}
              />
              <span className="relative size-2.5 rounded-full bg-accent" />
            </span>
            <span className="font-mono text-[10px] text-muted">{stage}</span>
          </div>
          {index < stages.length - 1 ? (
            <svg viewBox="0 0 30 4" className="w-6 shrink-0" fill="none">
              <path
                className="visual-anim"
                d="M0 2 H30"
                stroke="#4388FF"
                strokeWidth="2"
                strokeDasharray="3 5"
                style={flow}
              />
            </svg>
          ) : null}
        </div>
      ))}
    </div>
  )
}

function ModulesVisual() {
  return (
    <div className="mx-auto grid h-full max-w-[12rem] grid-cols-3 gap-2 py-2">
      {Array.from({ length: 6 }, (_, index) => (
        <span
          key={index}
          className="visual-anim rounded-lg border border-line bg-surface-2"
          style={{
            animation: `visual-blink 2.4s steps(1) ${index * 0.4}s infinite`,
            minHeight: '2.25rem',
          }}
        />
      ))}
    </div>
  )
}

function EndpointsVisual() {
  const rows = [
    ['GET', '/orders', 'text-electric'],
    ['POST', '/invoices', 'text-violet'],
    ['200', 'OK', 'text-accent'],
  ]
  return (
    <div className="flex h-full flex-col justify-center gap-2 font-mono text-[11px]">
      {rows.map(([method, route, tone], index) => (
        <div
          key={route}
          className="visual-anim flex items-center gap-3 rounded-lg border border-line bg-bg/50 px-3 py-2"
          style={anim('visual-float', 2, index * 0.2)}
        >
          <span className={`w-9 font-semibold ${tone}`}>{method}</span>
          <span className="text-muted">{route}</span>
        </div>
      ))}
    </div>
  )
}

function ShieldVisual() {
  return (
    <div className="relative mx-auto h-full w-[45%] min-w-[6rem] overflow-hidden">
      <svg viewBox="0 0 100 120" className="h-full w-full" fill="none">
        <path
          d="M50 6 L90 22 V58 C90 84 72 104 50 114 C28 104 10 84 10 58 V22 Z"
          stroke="var(--c-line-strong)"
          strokeWidth="1.5"
        />
        <path
          d="M50 22 L76 32 V58 C76 76 64 90 50 97 C36 90 24 76 24 58 V32 Z"
          fill="var(--c-glow)"
          stroke="#4388FF"
          strokeWidth="1.5"
        />
        <path
          d="M38 60 L47 69 L64 50"
          stroke="#4388FF"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className="visual-anim absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-transparent via-electric/25 to-transparent"
        style={{ animation: 'visual-scan 2.2s linear infinite' }}
      />
    </div>
  )
}

function RoadmapVisual() {
  const points = [
    [20, 80],
    [80, 40],
    [140, 70],
    [190, 24],
  ]
  const d = `M${points.map((p) => p.join(' ')).join(' L')}`
  return (
    <svg viewBox="0 0 210 100" className="h-full w-full" fill="none">
      <path d={d} stroke="var(--c-line-strong)" strokeWidth="1.5" />
      <path
        className="visual-anim"
        d={d}
        stroke="#4388FF"
        strokeWidth="2"
        strokeDasharray="4 10"
        style={flow}
      />
      {points.map(([x, y], index) => (
        <circle
          key={x}
          cx={x}
          cy={y}
          r={index === points.length - 1 ? 7 : 4.5}
          fill={index === points.length - 1 ? '#7C3AED' : 'var(--c-bg)'}
          stroke="#4388FF"
          strokeWidth="1.5"
        />
      ))}
    </svg>
  )
}

function UptimeVisual() {
  return (
    <div className="flex h-full flex-col justify-center gap-4">
      <svg viewBox="0 0 400 60" className="h-14 w-full" fill="none" preserveAspectRatio="none">
        <path
          d="M0 30 H120 L135 8 L150 52 L165 30 H260 L272 16 L284 30 H400"
          stroke="var(--c-line-strong)"
          strokeWidth="1.5"
        />
        <path
          className="visual-anim"
          d="M0 30 H120 L135 8 L150 52 L165 30 H260 L272 16 L284 30 H400"
          stroke="#4388FF"
          strokeWidth="2"
          strokeDasharray="6 14"
          style={flow}
        />
      </svg>
      <div className="flex gap-[3px]">
        {Array.from({ length: 40 }, (_, index) => (
          <span
            key={index}
            className={`visual-anim h-6 flex-1 origin-bottom rounded-[2px] ${index % 13 === 7 ? 'bg-fg/15' : 'bg-accent/60'}`}
            style={anim('visual-grow', 1.6, (index % 10) * 0.08)}
          />
        ))}
      </div>
    </div>
  )
}

const visuals = {
  code: CodeVisual,
  browser: BrowserVisual,
  phone: PhoneVisual,
  layers: LayersVisual,
  bezier: BezierVisual,
  agents: AgentsVisual,
  pipeline: PipelineVisual,
  modules: ModulesVisual,
  endpoints: EndpointsVisual,
  shield: ShieldVisual,
  roadmap: RoadmapVisual,
  uptime: UptimeVisual,
}

export default function ServiceVisual({ variant }) {
  const Visual = visuals[variant] ?? CodeVisual
  return (
    <div aria-hidden="true" className="h-full w-full">
      <Visual />
    </div>
  )
}
