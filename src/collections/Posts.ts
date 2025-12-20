import { CollectionConfig } from 'payload'

export const Posts: CollectionConfig = {
  slug: 'posts', // the API endpoint: /api/posts
  labels: { singular: 'Post', plural: 'Posts' },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'content',
      type: 'textarea',
      required: true,
    },
    {
      name: 'publishedAt',
      type: 'date',
    },
  ],
}
