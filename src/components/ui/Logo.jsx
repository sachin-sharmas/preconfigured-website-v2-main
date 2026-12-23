import Image from 'next/image'
import logoWhite from '../../assets/figma-home/logo-white.png'
import logoDark from '../../assets/figma-home/logo-dark.png'

/**
 * Preconfigured wordmark (454×96 PNG, scaled by `width`): 227px in the header (white wordmark on
 * the hero), 180px in the footer (dark wordmark on white).
 * `tone`: "light" (white text) | "dark" (#141413 text, the same file with the white text recoloured);
 * the icon keeps its orange gradient in both.
 */
export default function Logo({ width = 180, tone = 'light', className = '' }) {
  const height = Math.round(((width * 96) / 454) * 100) / 100
  const src = tone === 'dark' ? logoDark : logoWhite
  return (
    <a href="/" className={`inline-flex items-center ${className}`} aria-label="Preconfigured home">
      <Image src={src} alt="Preconfigured" width={width} height={height} style={{ width, height: 'auto' }} className="block" />
    </a>
  )
}
