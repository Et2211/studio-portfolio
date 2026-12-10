import {defineType, defineField} from 'sanity'

export const experienceHighlight = defineType({
  name: 'experienceHighlight',
  title: 'Highlight',
  type: 'object',
  fields: [
    defineField({name: 'label', title: 'Label', type: 'string', description: 'Short lead-in, e.g. "Platform rebuild".'}),
    defineField({name: 'text', title: 'Text', type: 'text', rows: 3}),
  ],
  preview: {select: {title: 'label', subtitle: 'text'}},
})

export const experienceItem = defineType({
  name: 'experienceItem',
  title: 'Experience Item',
  type: 'object',
  fields: [
    defineField({name: 'company', title: 'Company', type: 'string'}),
    defineField({name: 'period', title: 'Period', type: 'string', description: 'e.g. "Jun 2023 to present".'}),
    defineField({
      name: 'roles',
      title: 'Roles',
      type: 'array',
      of: [{type: 'string'}],
      description: 'One line per role, e.g. "Senior Software Engineer, Aug 2026 to present".',
    }),
    defineField({name: 'summary', title: 'Summary', type: 'text', rows: 3}),
    defineField({
      name: 'highlights',
      title: 'Highlights',
      type: 'array',
      of: [{type: 'experienceHighlight'}],
      description: 'Shown on the detailed layout only.',
    }),
    defineField({name: 'tech', title: 'Tech', type: 'string', description: 'A single line of technologies.'}),
  ],
  preview: {select: {title: 'company', subtitle: 'period'}},
})

export const experienceList = defineType({
  name: 'experienceList',
  title: 'Experience List',
  type: 'object',
  fields: [
    defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string'}),
    defineField({name: 'heading', title: 'Heading', type: 'string'}),
    defineField({name: 'intro', title: 'Intro', type: 'text', rows: 2}),
    defineField({
      name: 'variant',
      title: 'Layout',
      type: 'string',
      options: {
        list: [
          {title: 'Compact (summary only)', value: 'compact'},
          {title: 'Detailed (with highlights)', value: 'detailed'},
        ],
        layout: 'radio',
      },
      initialValue: 'compact',
    }),
    defineField({
      name: 'items',
      title: 'Items',
      type: 'array',
      of: [{type: 'experienceItem'}],
    }),
    defineField({name: 'linkLabel', title: 'Link Label', type: 'string'}),
    defineField({name: 'linkUrl', title: 'Link URL', type: 'string'}),
  ],
})
