import {
  BoxesIcon,
  BrainCircuitIcon,
  Building2Icon,
  CloudIcon,
  CodeIcon,
  CompassIcon,
  GitBranchIcon,
  GlobeIcon,
  HandshakeIcon,
  InfinityIcon,
  LayersIcon,
  LifeBuoyIcon,
  LightbulbIcon,
  MessagesSquareIcon,
  PenToolIcon,
  PlugIcon,
  ShieldCheckIcon,
  SmartphoneIcon,
  TargetIcon,
} from 'lucide-react'

/**
 * Maps icon names stored in data files to Lucide components. Explicit imports
 * keep the bundle tree-shaken (a namespace import would pull in every icon).
 */
const icons = {
  Boxes: BoxesIcon,
  BrainCircuit: BrainCircuitIcon,
  Building2: Building2Icon,
  Cloud: CloudIcon,
  Code: CodeIcon,
  Compass: CompassIcon,
  GitBranch: GitBranchIcon,
  Globe: GlobeIcon,
  Handshake: HandshakeIcon,
  Infinity: InfinityIcon,
  Layers: LayersIcon,
  LifeBuoy: LifeBuoyIcon,
  Lightbulb: LightbulbIcon,
  MessagesSquare: MessagesSquareIcon,
  PenTool: PenToolIcon,
  Plug: PlugIcon,
  ShieldCheck: ShieldCheckIcon,
  Smartphone: SmartphoneIcon,
  Target: TargetIcon,
}

export default function Icon({ name, strokeWidth = 1.5, ...props }) {
  const Component = icons[name] ?? CodeIcon
  return <Component aria-hidden="true" focusable="false" strokeWidth={strokeWidth} {...props} />
}
