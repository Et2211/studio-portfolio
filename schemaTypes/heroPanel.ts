import {defineType, defineField} from 'sanity'

export const heroPanel = defineType({
  name: 'heroPanel',
  title: 'Hero Panel',
  type: 'object',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      description: 'Shown as the page headline. When set, the page heading above the hero is hidden.',
    }),
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow',
      type: 'string',
      description: 'Small label above the name, e.g. "Senior Software Engineer · Bristol, UK".',
    }),
    defineField({
      name: 'availability',
      title: 'Availability Note',
      type: 'string',
      description: 'Optional status chip, e.g. "Open to new opportunities". Leave blank to hide it.',
    }),
    defineField({
      name: 'role',
      title: 'Role / Title',
      type: 'string',
      description: 'e.g. "Senior Software Engineer"',
    }),
    defineField({
      name: 'tagline',
      title: 'Tagline',
      type: 'text',
      rows: 2,
      description: 'A short sentence summarising what you do.',
    }),
    defineField({
      name: 'photo',
      title: 'Photo',
      type: 'image',
      options: {hotspot: true},
    }),
    defineField({
      name: 'imagePosition',
      title: 'Image Position',
      type: 'string',
      description: 'Which side the photo appears on (desktop layout).',
      options: {
        list: [
          {title: 'Left', value: 'left'},
          {title: 'Right', value: 'right'},
        ],
        layout: 'radio',
      },
      initialValue: 'left',
    }),
    defineField({
      name: 'ctaLabel',
      title: 'CTA Button Label',
      type: 'string',
      description: 'e.g. "View my work"',
    }),
    defineField({
      name: 'ctaUrl',
      title: 'CTA Button URL',
      type: 'string',
      description: 'Relative path or absolute URL the CTA button links to.',
    }),
    defineField({
      name: 'secondaryCtaLabel',
      title: 'Second Button Label',
      type: 'string',
      description: 'Optional second button, e.g. "Download CV".',
    }),
    defineField({
      name: 'secondaryCtaUrl',
      title: 'Second Button URL',
      type: 'string',
      description: 'Leave blank to use the CV file from the footer.',
    }),
    defineField({
      name: 'meta',
      title: 'Meta Line',
      type: 'string',
      description: 'Small line under the buttons, e.g. "Over 8 years across defence, digital health and ecommerce".',
    }),
  ],
})
