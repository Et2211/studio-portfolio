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
      description: 'For identifying this image block in the CMS.',
    }),
    defineField({
      name: 'icon',
      title: 'Icon (simple-icons key)',
      type: 'string',
      description:
        'Use a simple-icons key instead of an image, e.g. "react", "typescript", "nodedotjs". See https://simpleicons.org/. Leave blank to use an image.',
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {hotspot: true},
      description: 'Upload an image. Ignored if an Icon key is set.',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'array',
      of: [{type: 'block'}],
      description: 'A short description below the image.',
    }),
    defineField({
      name: 'textPosition',
      title: 'Text Position',
      type: 'string',
      options: {
        list: [
          {title: 'Above Image', value: 'above'},
          {title: 'Below Image', value: 'below'},
          {title: 'Before Image (Left)', value: 'before'},
          {title: 'After Image (Right)', value: 'after'},
        ],
      },
      initialValue: 'below',
      description: 'Position of the text relative to the image.',
    }),
  ],
})
