import {defineType, defineField} from 'sanity'

export const photoCardItem = defineType({
  name: 'photoCardItem',
  title: 'Photo Card',
  type: 'object',
  fields: [
    defineField({name: 'image', title: 'Photo', type: 'image', options: {hotspot: true}}),
    defineField({name: 'title', title: 'Title', type: 'string'}),
    defineField({name: 'description', title: 'Description', type: 'text', rows: 5}),
  ],
  preview: {select: {title: 'title', subtitle: 'description', media: 'image'}},
})

export const photoCards = defineType({
  name: 'photoCards',
  title: 'Photo Cards',
  type: 'object',
  fields: [
    defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string'}),
    defineField({name: 'heading', title: 'Heading', type: 'string'}),
    defineField({name: 'intro', title: 'Intro', type: 'text', rows: 2}),
    defineField({
      name: 'items',
      title: 'Cards',
      type: 'array',
      of: [{type: 'photoCardItem'}],
      description: 'Works best with four.',
    }),
  ],
})
