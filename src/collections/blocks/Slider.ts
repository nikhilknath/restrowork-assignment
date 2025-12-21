import { Block } from 'payload'

export const SliderBlock: Block = {
  slug: 'slider',
  labels: {
    singular: 'Image Slider',
    plural: 'Image Sliders',
  },
  fields: [
    {
      name: 'slides',
      type: 'array',
      required: true,
      minRows: 1,
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media', // assumes Media collection exists
          required: true,
        },
        {
          name: 'description',
          type: 'textarea',
          localized: true, // ✅ optional localization
        },
      ],
    },
    {
      name: 'autoPlay',
      type: 'checkbox',
      defaultValue: true,
    },
    {
      name: 'interval',
      type: 'number',
      defaultValue: 3000,
      admin: {
        description: 'Slide interval in milliseconds',
      },
    },
  ],
}
