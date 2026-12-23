'use client'

import DotGrid from '@/components/ui/DotGrid.jsx'

// grey dots exactly like the CTA banner: none top-left, fading in towards the right and the bottom
const DOT_MASK = 'linear-gradient(to right, transparent 64%, black 100%), linear-gradient(to top, black 10%, transparent 38%)'

export default function Testimonial({
  quote = 'For years, companies bought software and then hired consultants to make it fit the business. With AI, software is no longer a starting point for solving problems. It can directly solve the problem. Preconfigured is changing the way the commercial side of a business operates. Their work with leading manufacturers is showing exactly this.',
  name = 'Jim Moffatt',
  role = 'Global CEO, Deloitte Consulting (Retired)',
}) {

  return (
    <section className="relative flex w-full justify-center overflow-hidden bg-plum bg-[linear-gradient(95deg,#2c0e37_30%,#14061a_94%,#000_101%)] px-[20px] py-[88px] md:px-[64px] md:py-[100px]">
      <div className="pointer-events-none absolute inset-0" style={{ maskImage: DOT_MASK, WebkitMaskImage: DOT_MASK }} aria-hidden="true">
        <DotGrid interactive color="rgba(255,255,255,0.32)" className="absolute inset-0 h-full w-full" />
      </div>
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[4px] bg-[linear-gradient(90deg,#cb429f_0%,#f4893b_50%,#690375_100%)]" />
      <figure className="relative flex w-full max-w-[1061px] flex-col items-start">
        <blockquote className="w-full font-display text-[16px] leading-[26px] font-medium text-white md:text-[24px] md:leading-[45px]">{quote}</blockquote>

        <figcaption className="flex w-full flex-col pt-[24px] md:pt-[36px]">
          <span className="block font-display text-[28px] leading-[34px] font-normal text-white md:text-[40px] md:leading-[48px]">{name}</span>
          <span className="block pt-[5px] font-display text-[18px] leading-[26px] font-normal text-white md:text-[30px] md:leading-[36px]">{role}</span>
        </figcaption>
      </figure>
    </section>
  )
}
