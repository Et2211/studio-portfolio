import {defineType, defineField} from 'sanity'

export const skillGroup = defineType({
  name: 'skillGroup',
  title: 'Skill Group',
  type: 'object',
  fields: [
    defineField({name: 'label', title: 'Label', type: 'string', description: 'e.g. "Languages and frameworks".'}),
    defineField({name: 'items', title: 'Skills', type: 'array', of: [{type: 'string'}]}),
  ],
  preview: {select: {title: 'label'}},
})

export const skillGroups = defineType({
  name: 'skillGroups',
  title: 'Skill Groups',
  type: 'object',
  fields: [
    defineField({name: 'heading', title: 'Heading', type: 'string', description: 'For identifying this block in the CMS.'}),
    defineField({name: 'groups', title: 'Groups', type: 'array', of: [{type: 'skillGroup'}]}),
  ],
})

export const textSection = defineType({
  name: 'textSection',
  title: 'Text Section',
  type: 'object',
  fields: [
    defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string', description: 'Small label shown beside the text.'}),
    defineField({name: 'body', title: 'Body', type: 'array', of: [{type: 'block'}]}),
  ],
})

export const stepItem = defineType({
  name: 'stepItem',
  title: 'Step',
  type: 'object',
  fields: [
    defineField({name: 'title', title: 'Title', type: 'string'}),
    defineField({name: 'description', title: 'Description', type: 'text', rows: 3}),
  ],
  preview: {select: {title: 'title', subtitle: 'description'}},
})

export const numberedSteps = defineType({
  name: 'numberedSteps',
  title: 'Numbered Steps',
  type: 'object',
  fields: [
    defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string', description: 'Small label shown beside the steps.'}),
    defineField({name: 'items', title: 'Steps', type: 'array', of: [{type: 'stepItem'}]}),
  ],
})
