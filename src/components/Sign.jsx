import {
  AlertTriangle,
  FileText,
  Globe,
  Home,
  IdCard,
  Landmark,
  Mail,
  Newspaper,
  Phone,
  Plane,
  Smartphone,
  Users,
} from 'lucide-react'
import { PLACES } from '../content/places'

const ICONS = {
  home: Home,
  plane: Plane,
  family: Users,
  permit: IdCard,
  phone: Phone,
  letter: Mail,
  warning: AlertTriangle,
  phoneApp: Smartphone,
  globe: Globe,
  government: Landmark,
  article: Newspaper,
}

const SIZES = {
  small: ['size-7 rounded-md', 'size-4'],
  medium: ['size-11 rounded-lg', 'size-6'],
  large: ['size-14 rounded-xl', 'size-8'],
}

/** The coloured plate with the pictogram of a place. */
function Sign({ place, size = 'medium', className = '' }) {
  const { icon, sign } = PLACES[place]
  const Icon = ICONS[icon] ?? FileText
  const [plate, glyph] = SIZES[size]
  return (
    <span className={`flex shrink-0 items-center justify-center ${plate} ${sign} ${className}`} aria-hidden>
      <Icon className={glyph} strokeWidth={2.25} />
    </span>
  )
}

/** The top of a page: the same plate and colour as the link that led here. */
export function PageHeader({ place, title, intro = '' }) {
  return (
    <header className={`flex gap-4 rounded-xl border-s-8 p-4 sm:p-5 ${intro ? 'items-start' : 'items-center'} ${PLACES[place].edge} ${PLACES[place].tint}`}>
      <Sign place={place} size="large" className="hidden sm:flex" />
      <Sign place={place} className="sm:hidden" />
      <div className="min-w-0">
        <h1 className="text-2xl font-bold leading-tight tracking-tight text-gray-950 sm:text-4xl">{title}</h1>
        {intro ? <p className="mt-2 max-w-xl text-base leading-relaxed text-gray-800">{intro}</p> : null}
      </div>
    </header>
  )
}

export default Sign
