import {defineType, defineField} from 'sanity'

export const strengthItem = defineType({
  name: 'strengthItem',
  title: 'Strength',
  type: 'object',
  fields: [
    defineField({
      name: 'icon',
      title: 'Icon',
      type: 'string',
      options: {
        list: [
          {title: 'People', value: 'users'},
          {title: 'Sparkles', value: 'sparkles'},
          {title: 'Layers', value: 'layers'},
          {title: 'Pulse', value: 'activity'},
          {title: 'Shield', value: 'shield'},
          {title: 'Rocket', value: 'rocket'},
        ],
      },
      initialValue: 'layers',
    }),
    defineField({name: 'title', title: 'Title', type: 'string'}),
    defineField({name: 'description', title: 'Description', type: 'text', rows: 4}),
  ],
  preview: {select: {title: 'title', subtitle: 'description'}},
})

export const strengthsSection = defineType({
  name: 'strengthsSection',
  title: 'Strengths Section',
  type: 'object',
  fields: [
    defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string', description: 'Small label above the heading, e.g. "Strengths".'}),
    defineField({name: 'heading', title: 'Heading', type: 'string'}),
    defineField({
      name: 'items',
      title: 'Strengths',
      type: 'array',
      of: [{type: 'strengthItem'}],
      description: 'Works best with four.',
    }),
    defineField({name: 'linkLabel', title: 'Link Label', type: 'string'}),
    defineField({name: 'linkUrl', title: 'Link URL', type: 'string'}),
  ],
})
