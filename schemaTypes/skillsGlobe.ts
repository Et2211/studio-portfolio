import {defineType, defineField} from 'sanity'

export const skillGlobeItem = defineType({
  name: 'skillGlobeItem',
  title: 'Skill Globe Item',
  type: 'object',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      description: 'Display name, e.g. "React"',
    }),
    defineField({
      name: 'icon',
      title: 'Icon Key',
      type: 'string',
      description:
        'simple-icons key, e.g. "react", "typescript", "nodedotjs". See https://simpleicons.org/',
    }),
    defineField({
      name: 'url',
      title: 'URL (optional)',
      type: 'url',
      description: 'Link to open when this skill is clicked.',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
      description: 'Short description shown in the detail panel when this skill is clicked.',
    }),
  ],
  preview: {
    select: {title: 'name', subtitle: 'icon'},
  },
})

export const skillsGlobe = defineType({
  name: 'skillsGlobe',
  title: 'Skills Globe',
  type: 'object',
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      description: 'For identifying this block in the CMS.',
    }),
    defineField({
      name: 'rotationSpeed',
      title: 'Rotation Speed',
      type: 'number',
      description: 'Globe rotation speed. Default is 0.3. Higher = faster.',
      initialValue: 0.3,
    }),
    defineField({
      name: 'skills',
      title: 'Skills',
      type: 'array',
      of: [{type: 'skillGlobeItem'}],
    }),
  ],
  preview: {
    select: {title: 'heading'},
    prepare({title}: {title?: string}) {
      return {title: title ?? 'Skills Globe'}
    },
  },
})
