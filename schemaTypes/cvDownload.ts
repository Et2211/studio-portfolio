import {defineType, defineField} from 'sanity'

export const cvDownload = defineType({
  name: 'cvDownload',
  title: 'CV Download',
  type: 'object',
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      description: 'For identifying this block in the CMS.',
    }),
    defineField({
      name: 'label',
      title: 'Button Label',
      type: 'string',
      initialValue: 'Download CV',
    }),
    defineField({
      name: 'file',
      title: 'CV File',
      type: 'file',
      description: 'Upload a PDF of your CV.',
      options: {accept: '.pdf'},
    }),
  ],
})
