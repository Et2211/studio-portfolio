import {defineType, defineField} from 'sanity'

export const navigation = defineType({
  name: 'navigation',
  title: 'Navigation',
  type: 'document',
  fields: [
    defineField({
      name: 'navGroups',
      title: 'Nav Groups',
      type: 'array',
      of: [{type: 'navGroup'}],
      validation: Rule => Rule.required()
    })
  ]
})

export const page = defineType({
  name: 'page',
  title: 'Page',
  type: 'document',
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string'
    }),
    defineField({
      name: 'url',
      title: 'URL',
      type: 'string'
    }),
    defineField({
      name: 'pageComponents',
      title: 'Page Components',
      type: 'array',
      of: [
        {type: 'timeline'},
        {type: 'imageWithDescription'}
      ]
    })
  ]
})
