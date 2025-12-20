'use client'
import { HeroBlock } from './Hero'
import { FeaturesBlock } from './Features'
import { CTABlock } from './CTA'
import { TestimonialBlock } from './Testimonial'

const BLOCKS: any = {
  hero: HeroBlock,
  features: FeaturesBlock,
  cta: CTABlock,
  testimonial: TestimonialBlock,
}

export function RenderBlocks({ blocks }: { blocks: any[] }) {
  return (
    <>
      {blocks.map((block, i) => {
        const Component = BLOCKS[block.blockType]
        console.log('### Component====>', Component)

        if (!Component) return null
        return <Component key={i} {...block} />
      })}
    </>
  )
}
