import {defineType, defineField} from 'sanity'

export const gridLayout = defineType({
  name: 'gridLayout',
  title: 'Grid Layout',
  type: 'object',
  fields: [
    defineField({
      name: 'cols',
      title: 'Columns',
      type: 'number',
      description: 'Number of columns in the grid.',
      validation: (Rule) => Rule.required().min(1).max(6).integer(),
      initialValue: 2,
    }),
    defineField({
      name: 'items',
      title: 'Items',
      type: 'array',
      description: 'Components to fill the grid cells, left-to-right then top-to-bottom.',
      of: [{type: 'dynamicComponent'}],
    }),
  ],
})
