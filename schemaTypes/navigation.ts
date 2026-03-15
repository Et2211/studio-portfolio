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
      name: 'page',
      title: 'Page',
      type: 'reference',
      to: [{type: 'page'}],
    }),
    defineField({
      name: 'externalUrl',
      title: 'External URL',
      type: 'url',
      description: 'Optional: Use for external links. Leave blank for internal pages.'
    })
  ],
  validation: (Rule) => Rule.custom((fields) => {
    if (!fields) return true;
    const hasPage = !!fields.page;
    const hasExternal = !!fields.externalUrl;
    if (hasPage && hasExternal) {
      return 'Provide either a page reference or an external URL, not both.';
    }
    if (!hasPage && !hasExternal) {
      return 'Provide a page reference or an external URL.';
    }
    return true;
  })
})
