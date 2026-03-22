import {defineType, defineField} from 'sanity'

export const techStackGroup = defineType({
  name: 'techStackGroup',
  title: 'Tech Stack Group',
  type: 'object',
  fields: [
    defineField({
      name: 'groupName',
      title: 'Group Name',
      type: 'string',
      description: 'e.g. "Frontend", "CMS", "Infrastructure"',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 2,
      description: 'Optional: explain why this group of tech was chosen.',
    }),
    defineField({
      name: 'items',
      title: 'Items',
      type: 'array',
      of: [{type: 'string'}],
      description: 'List of technologies in this group.',
    }),
  ],
})

export const techStack = defineType({
  name: 'techStack',
  title: 'Tech Stack',
  type: 'object',
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      description: 'For identifying this block in the CMS.',
    }),
    defineField({
      name: 'groups',
      title: 'Groups',
      type: 'array',
      of: [{type: 'techStackGroup'}],
    }),
  ],
})
