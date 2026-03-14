import {defineType, defineField} from 'sanity'

export default defineType({
  name: 'carouselImageDescription',
  title: 'Carousel Image + Description',
  type: 'object',
  fields: [
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {
        hotspot: true
      },
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'array',
      of: [{type: 'block'}],
      validation: Rule => Rule.required(),
    })
  ]
})
