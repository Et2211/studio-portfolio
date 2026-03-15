import { defineType, defineField } from 'sanity'

export const carousel = defineType({
  name: 'carousel',
  title: 'Carousel',
  type: 'object',
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      description: 'For identifying this carousel in the CMS.'
    }),
    defineField({
      name: 'items',
      title: 'Carousel Items',
      type: 'array',
      of: [
        { type: 'imageWithDescription' },
        { type: 'timeline' }
        // Add more types as needed for universal carousel
      ],
      validation: Rule => Rule.required().min(1)
    }),
    defineField({
      name: 'slidesToShow',
      title: 'Slides to Show',
      type: 'number',
      description: 'Number of slides visible at once',
      initialValue: 1,
      validation: Rule => Rule.required().min(1).max(5)
    }),
    defineField({
      name: 'showDots',
      title: 'Show Navigation Dots',
      type: 'boolean',
      initialValue: true
    }),
    defineField({
      name: 'autoplay',
      title: 'Autoplay',
      type: 'boolean',
      initialValue: false
    }),
    defineField({
      name: 'interval',
      title: 'Autoplay Interval (ms)',
      type: 'number',
      hidden: ({ parent }) => !parent?.autoplay,
      validation: Rule => Rule.min(1000).max(60000)
    })
  ]
})
