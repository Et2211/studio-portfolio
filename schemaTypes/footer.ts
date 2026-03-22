import {defineType, defineField} from 'sanity'

export const footer = defineType({
  name: 'footer',
  title: 'Footer',
  type: 'document',
  fields: [
    defineField({
      name: 'components',
      title: 'Components',
      type: 'array',
      of: [{type: 'dynamicComponent'}],
      description: 'Components rendered in the site footer on every page.'
    }),
  ]
})
