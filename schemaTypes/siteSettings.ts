import {defineType, defineField} from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    defineField({
      name: 'brandName',
      title: 'Brand Name',
      type: 'string',
      description: 'Shown top left in the navigation bar.',
    }),
    defineField({
      name: 'siteTitle',
      title: 'Site Title',
      type: 'string',
      description: 'Browser tab title. Pages show as "Page heading | Site title".',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 2,
      description: 'Used by search engines and link previews.',
    }),
  ],
  preview: {select: {title: 'brandName', subtitle: 'siteTitle'}},
})
