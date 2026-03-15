import {defineType, defineField} from 'sanity'

export const imageWithDescription = defineType({
  name: 'imageWithDescription',
  title: 'Image with Description',
  type: 'object',
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      description: 'For identifying this image block in the CMS.'
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {hotspot: true},
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'array',
      of: [{type: 'block'}],
      description: 'A short description below the image.'
    })
  ]
})
