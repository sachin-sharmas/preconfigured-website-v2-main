'use client'

import { useState } from 'react'
import { Container } from '@/components/ui/Section.jsx'
import CornerDots from '@/components/ui/CornerDots.jsx'
import Reveal from '@/components/ui/Reveal.jsx'
import Button from '@/components/ui/Button.jsx'

export default function ContactForm({ title, intro, formTitle, fields = [], submitLabel = 'Submit', successTitle, successBody }) {
  const [sent, setSent] = useState(false)

  const onSubmit = (event) => {
    event.preventDefault()
    // TODO: post `new FormData(event.currentTarget)` to the CRM / form endpoint
    setSent(true)
  }

  return (
    <section className="relative w-full overflow-hidden bg-night-gradient pt-[calc(72px+56px)] pb-[56px] md:pt-[calc(96px+80px)] md:pb-[80px]">
      {/* larger than the Figma 685×303 patch (per request) so the fade has room to run out */}
      <CornerDots position="bottom-left" width={940} height={500} phoneHeight={240} color="rgba(255,255,255,0.28)" />
      <Container className="flex flex-col gap-[40px] lg:grid lg:grid-cols-[576fr_672fr] lg:items-start lg:gap-[40px] xl:gap-[64px]">
        <Reveal className="flex flex-col">
          <h1 className="max-w-[576px] font-sans text-[40px] leading-[44px] font-normal tracking-[-0.03em] text-white md:text-[56px] md:leading-[60px] xl:text-[70px] xl:leading-[74px]">{title}</h1>
          <p className="mt-[20px] max-w-[573px] font-sans text-[17px] leading-[24px] font-normal text-white md:mt-[24px] md:text-[20px] md:leading-[24px]">{intro}</p>
        </Reveal>

        <Reveal delay={0.2} className="w-full rounded-[6px] bg-[#f6f6f6] p-[24px] md:p-[40px]">
          <h2 className="max-w-[512px] font-sans text-[24px] leading-[30px] font-medium text-[#141413] md:text-[30px] md:leading-[38px]">{formTitle}</h2>

          {sent ? (
            <div role="status" className="mt-[32px] flex flex-col gap-[8px]">
              <p className="font-sans text-[20px] leading-[26px] font-medium text-[#141413] md:text-[24px] md:leading-[30px]">{successTitle}</p>
              <p className="font-sans text-[16px] leading-[22px] font-normal text-[#61605e] md:text-[18px] md:leading-[26px]">{successBody}</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate={false} className="mt-[24px] flex flex-col gap-[20px] md:mt-[32px]">
              {fields.map((field) => (
                <label key={field.id} className="flex flex-col gap-[8px]">
                  <span className="font-sans text-[14px] leading-[20px] font-normal text-black">
                    {field.label} <span aria-hidden="true">*</span>
                  </span>
                  <input
                    name={field.id}
                    type={field.type}
                    autoComplete={field.autoComplete}
                    required
                    aria-required="true"
                    className="h-[48px] w-full rounded-[2px] border border-[#d9d9d9] bg-white px-[14px] font-sans text-[16px] leading-[24px] text-[#141413] outline-none transition-colors duration-200 focus:border-[#141413]"
                  />
                </label>
              ))}
              <div className="pt-[8px]">
                {/* same 40px pill as the header's "Get in Touch" (ui/Button, size sm) */}
                <Button as="button" size="sm" variant="inverse">
                  {submitLabel}
                </Button>
              </div>
            </form>
          )}
        </Reveal>
      </Container>
    </section>
  )
}
