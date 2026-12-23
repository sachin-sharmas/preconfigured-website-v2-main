'use client'

import { Suspense } from 'react'
import { notFound, useSearchParams } from 'next/navigation'
import RolloutJourney from '@/components/illustrations/RolloutJourney.jsx'
import SystemsCircles from '@/components/illustrations/SystemsCircles.jsx'
import KpiCards from '@/components/illustrations/KpiCards.jsx'
import OrderFlow from '@/components/illustrations/OrderFlow.jsx'
import SystemsOrbit from '@/components/illustrations/SystemsOrbit.jsx'
import BottleneckShift from '@/components/illustrations/BottleneckShift.jsx'

/**
 * /dev/anim — development-only stage for checking one illustration against its reference video.
 * It draws the illustration alone, top-left, at its Figma size on white (over the site chrome), so a
 * headless screenshot can be laid beside the matching video frame:
 *
 *   /dev/anim?name=rollout&seek=1.2     frozen at 1.2s
 *   /dev/anim?name=order                playing
 *
 * name: rollout (427×244) | circles (427×244) | kpi (427×244) | order (841×330) | orbit (759×602) | bottleneck (520×360)
 * Not available in production builds (404).
 */
const STAGES = {
  rollout: [RolloutJourney, 427, 244],
  circles: [SystemsCircles, 427, 244],
  kpi: [KpiCards, 427, 244],
  order: [OrderFlow, 841, 330],
  orbit: [SystemsOrbit, 759, 602],
  bottleneck: [BottleneckShift, 520, 360],
}

function Stage() {
  const params = useSearchParams()
  const [Illustration, width, height] = STAGES[params.get('name')] ?? STAGES.rollout
  const seekParam = params.get('seek')
  const zoom = Number(params.get('zoom')) || 1
  return (
    <div className="fixed inset-0 z-[100] overflow-auto bg-white">
      <div style={{ width, height, zoom }}>
        <Illustration seek={seekParam == null ? undefined : Number(seekParam)} />
      </div>
    </div>
  )
}

export default function DevAnimPage() {
  if (process.env.NODE_ENV !== 'development') notFound()
  return (
    <Suspense fallback={null}>
      <Stage />
    </Suspense>
  )
}
