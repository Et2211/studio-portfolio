import {defineType, defineField} from 'sanity'

export default defineType({
  name: 'carousel',
  title: 'Carousel',
  type: 'object',
  fields: [
    defineField({
      name: 'items',
      title: 'Carousel Items',
      type: 'array',
      of: [
        // Add content types here, e.g. 'carouselImageDescription', more can be added later
        { type: 'carouselImageDescription' }
      ],
      validation: Rule => Rule.min(1).required(),
    }),
    defineField({
      name: 'autoScroll',
      title: 'Auto Scroll',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'showMultiple',
      title: 'Show Multiple Items',
      type: 'boolean',
      initialValue: false,
      description: 'If enabled, carousel will show multiple items at once.'
    }),
    defineField({
      name: 'maxVisible',
      title: 'Max Visible Items',
      type: 'number',
      hidden: ({parent}) => !parent?.showMultiple,
      validation: Rule => Rule.min(2).max(10),
      description: 'Number of items to show when multiple are visible.'
    })
  ]
})
