import ContactForm from '@/components/sections/ContactForm.jsx'
import { CONTACT } from '@/content/get-in-touch.js'

export const metadata = {
  title: 'Get in Touch',
  description: 'Discover how AI can transform your front office.',
}

/**
 * Get in Touch — Figma frame 2909:3699 (1440×1214, "30 Nov - New look"): the New dark gradient contact band with the form card, then
 * the shared footer. There is no hero and no CTA banner on this page; the header renders solid here
 * (see layout/Header). Copy lives in content/get-in-touch.js.
 */
export default function GetInTouchPage() {
  return (
    <main>
      <ContactForm {...CONTACT} />
    </main>
  )
}
