import {defineType, defineField} from 'sanity'

export const projectShowcase = defineType({
  name: 'projectShowcase',
  title: 'Project Showcase',
  type: 'object',
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
    }),
    defineField({
      name: 'defaultSeconds',
      title: 'Seconds per project',
      type: 'number',
      description:
        'How long each project stays in the spotlight before the next one. A project can override this.',
      initialValue: 8,
      validation: (Rule) => Rule.min(3).max(60),
    }),
    defineField({
      name: 'stackDirection',
      title: 'Where the other projects sit',
      type: 'string',
      description: 'The projects not in the spotlight sit behind it like a deck of cards.',
      options: {
        list: [
          {title: 'Off to the side (default)', value: 'side'},
          {title: 'Above', value: 'top'},
        ],
        layout: 'radio',
      },
      initialValue: 'side',
    }),
    defineField({
      name: 'projects',
      title: 'Projects',
      type: 'array',
      of: [{type: 'featuredProject'}],
      description:
        'Shown one at a time, in order. A video, if set, plays in place of the screenshot (the screenshot is its poster).',
      validation: (Rule) => Rule.required().min(1),
    }),
  ],
})
