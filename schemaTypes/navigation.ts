import {defineType, defineField} from 'sanity'

export const navGroup = defineType({
  name: 'navGroup',
  title: 'Nav Group',
  type: 'object',
  fields: [
    defineField({
      name: 'navHeader',
      title: 'Nav Header',
      type: 'string',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'navList',
      title: 'Nav List',
      type: 'array',
      of: [{type: 'navItem'}],
      validation: Rule => Rule.required()
    })
  ]
})

export const navItem = defineType({
  name: 'navItem',
  title: 'Nav Item',
  type: 'object',
  fields: [
    defineField({
      name: 'navTitle',
      title: 'Nav Title',
      type: 'string'
    }),
    defineField({
      name: 'url',
      title: 'URL',
      type: 'string'
    }),
    defineField({
      name: 'page',
      title: 'Page',
      type: 'reference',
      to: [{type: 'page'}]
    })
  ]
})
