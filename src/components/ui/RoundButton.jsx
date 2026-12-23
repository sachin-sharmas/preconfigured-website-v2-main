import { ArrowLeft, ArrowRight } from './Icons.jsx'

/**
 * RoundButton — the 44px round prev/next buttons from Figma v2 (case studies, workflows).
 * Enabled (Figma 2909:4732): solid plum #2C0E37 with a 1px #DBDBD8 border and a white 18px arrow (Figma "Button - Next story");
 * hover lightens it slightly. Disabled (first / last item): #F6F6F6 with a #DBDBD8 border and a faded
 * arrow (Figma "Button - Previous story"; not opacity, so the dot grid behind never shows through).
 * So at the start the next arrow is filled, at the end the previous one is. Used by both sliders.
 */
export default function RoundButton({ direction = 'next', className = '', ...rest }) {
  const Icon = direction === 'prev' ? ArrowLeft : ArrowRight
  return (
    <button
      type="button"
      className={`flex size-[44px] shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#dbdbd8] bg-plum text-white transition-[filter,color] duration-200 hover:brightness-125 disabled:cursor-default disabled:border-[#dbdbd8] disabled:bg-[#f6f6f6] disabled:bg-none disabled:text-[#b5b5b3] disabled:hover:brightness-100 ${className}`}
      {...rest}
    >
      <Icon size={18} strokeWidth={1.5} />
    </button>
  )
}
