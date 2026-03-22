import {defineType, defineField} from 'sanity'

export const skillItem = defineType({
  name: 'skillItem',
  title: 'Skill Item',
  type: 'object',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      description: 'Optional grouping label, e.g. "Frontend", "Infrastructure".',
    }),
  ],
})

export const skillsBar = defineType({
  name: 'skillsBar',
  title: 'Skills Bar',
  type: 'object',
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      description: 'For identifying this block in the CMS.',
    }),
    defineField({
      name: 'skills',
      title: 'Skills',
      type: 'array',
      of: [{type: 'skillItem'}],
    }),
  ],
})
