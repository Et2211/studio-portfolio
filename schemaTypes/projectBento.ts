import {defineType, defineField} from 'sanity'

export const projectBento = defineType({
  name: 'projectBento',
  title: 'Project Bento',
  type: 'object',
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      description: 'For identifying this block in the CMS.',
    }),
    defineField({
      name: 'projects',
      title: 'Projects',
      type: 'array',
      of: [{type: 'featuredProject'}],
      description: 'First project is featured large. Remaining projects appear as smaller tiles.',
      validation: (Rule) => Rule.required().min(1),
    }),
  ],
})
