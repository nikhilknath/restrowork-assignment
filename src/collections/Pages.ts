import { CollectionConfig } from 'payload'
import { HeroBlock } from './blocks/Hero'
import { FeaturesBlock } from './blocks/Features'
import { CTABlock } from './blocks/CTA'
import { TestimonialBlock } from './blocks/Testimonial'
import { ContactFormBlock } from './blocks/ContactForm'
import { SliderBlock } from './blocks/Slider'

export const Pages: CollectionConfig = {
  slug: 'pages',
  access: {
    read: () => true, // allowing public read
  },
  admin: {
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
    },
    {
      name: 'title',
      type: 'text',
      localized: true,
    },
    {
      name: 'seo',
      type: 'group',
      fields: [
        {
          name: 'metaTitle',
          type: 'text',
          localized: true,
        },
        {
          name: 'metaDescription',
          type: 'textarea',
          localized: true,
        },
      ],
    },
    {
      name: 'layout',
      type: 'blocks',
      blocks: [HeroBlock, FeaturesBlock, CTABlock, TestimonialBlock, ContactFormBlock, SliderBlock],
    },
  ],
}
