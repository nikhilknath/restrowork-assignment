// collections/blocks/CTA.ts
import { Block } from 'payload'

export const CTABlock: Block = {
  slug: 'cta',
  fields: [
    {
      name: 'description',
      type: 'textarea',
      localized: true,
    },
    {
      name: 'buttonText',
      type: 'text',
      localized: true,
      required: true,
    },
    {
      name: 'buttonLink',
      type: 'text',
      required: false,
    },
    {
      name: 'buttonSize',
      type: 'select',
      required: true,
      defaultValue: 'md',
      options: [
        {
          label: 'Small',
          value: 'sm',
        },
        {
          label: 'Medium',
          value: 'md',
        },
        {
          label: 'Large',
          value: 'lg',
        },
      ],
    },
    {
      name: 'buttonType',
      type: 'select',
      required: true,
      defaultValue: 'primary',
      options: [
        {
          label: 'Primary',
          value: 'primary',
        },
        {
          label: 'Secondary',
          value: 'secondary',
        },
        {
          label: 'Link',
          value: 'link',
        },
      ],
    },
  ],
}
