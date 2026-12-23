import { CodeIcon } from 'lucide-react'
import { icons } from './iconMap.js'

/** Renders an icon by the name stored in a data file (see iconMap.js). */
export default function Icon({ name, strokeWidth = 1.5, ...props }) {
  const Component = icons[name] ?? CodeIcon
  return <Component aria-hidden="true" focusable="false" strokeWidth={strokeWidth} {...props} />
}
