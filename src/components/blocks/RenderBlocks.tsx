// 'use client'
import { HeroBlock } from './Hero'
import { FeaturesBlock } from './Features'
import { CTABlock } from './Button'
import { TestimonialBlock } from './Testimonial'
import { ContactFormBlock } from './ContactForm'

const BLOCKS: any = {
  hero: HeroBlock,
  features: FeaturesBlock,
  cta: CTABlock,
  testimonial: TestimonialBlock,
  contactForm: ContactFormBlock,
}

export function RenderBlocks({ blocks, locale }: { blocks: any[]; locale: any }) {
  return (
    <>
      {blocks.map((block, i) => {
        const Component = BLOCKS[block.blockType]

        if (!Component) return null
        return <Component locale={locale} key={i} {...block} />
      })}
    </>
  )
}
