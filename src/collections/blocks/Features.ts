// collections/blocks/Features.ts
import { Block } from 'payload'

export const FeaturesBlock: Block = {
  slug: 'features',
  fields: [
    {
      name: 'heading',
      type: 'text',
      localized: true,
    },
    {
      name: 'items',
      type: 'array',
      minRows: 1,
      fields: [
        {
          name: 'title',
          type: 'text',
          localized: true,
          required: true,
        },
        {
          name: 'currentPrice',
          type: 'number',
          localized: true,
        },
        {
          name: 'oldPrice',
          type: 'number',
          localized: true,
        },
        {
          name: 'productImage',
          type: 'upload',
          relationTo: 'media',
        },
      ],
    },
  ],
}
