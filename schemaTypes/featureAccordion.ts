import {defineType, defineField} from 'sanity'

const featureItem = defineType({
  name: 'featureItem',
  title: 'Feature Item',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'summary',
      title: 'Summary',
      type: 'string',
      description: 'One-line description shown in the collapsed state.',
    }),
    defineField({
      name: 'detail',
      title: 'Detail',
      type: 'text',
      rows: 4,
      description: 'Expanded detail shown when the item is clicked open.',
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {hotspot: true},
      description: 'Optional image displayed below the detail text.',
    }),
  ],
})

export const featureAccordion = defineType({
  name: 'featureAccordion',
  title: 'Feature Accordion',
  type: 'object',
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      description: 'For identifying this component in the CMS.',
    }),
    defineField({
      name: 'items',
      title: 'Items',
      type: 'array',
      of: [{type: 'featureItem'}],
      validation: (Rule) => Rule.required().min(1),
    }),
  ],
})

export {featureItem}
