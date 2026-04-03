import {defineType, defineField} from 'sanity'

export const projectSpotlight = defineType({
  name: 'projectSpotlight',
  title: 'Project Spotlight',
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
      description: 'Projects to cycle through. Use prev/next arrows on the frontend.',
      validation: (Rule) => Rule.required().min(1),
    }),
  ],
})
