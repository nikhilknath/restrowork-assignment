import { Block } from 'payload'

export const ContactFormBlock: Block = {
  slug: 'contactForm',
  fields: [
    {
      name: 'heading',
      type: 'text',
      localized: true,
      required: true,
    },
    {
      name: 'description',
      type: 'textarea',
      localized: true,
    },
    {
      name: 'submitButtonText',
      type: 'text',
      defaultValue: 'Send Message',
    },
    {
      name: 'successMessage',
      type: 'text',
      defaultValue: 'Thank you for contacting us!',
    },
  ],
}
