import {defineType, defineField} from 'sanity'

export const dynamicComponent = defineType({
  name: 'dynamicComponent',
  title: 'Dynamic Component',
  type: 'object',
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      description: 'For identifying this dynamic component in the CMS.',
    }),
    {
      name: 'component',
      title: 'Component',
      type: 'array',
      of: [
        {type: 'timeline'},
        {type: 'imageWithDescription'},
        {type: 'carousel'},
        {type: 'systemArchitecture'},
        {type: 'heroPanel'},
        {type: 'skillsBar'},
        {type: 'featuredProjects'},
        {type: 'statsBanner'},
        {type: 'aboutSection'},
        {type: 'testimonialsSection'},
        {type: 'contactSection'},
        {type: 'techStack'},
        {type: 'featureAccordion'},
        {type: 'gridLayout'},
        {type: 'skillsGlobe'},
        {type: 'ctaButton'},
        {type: 'projectSpotlight'},
        {type: 'projectBento'},
        {type: 'cvDownload'},
      ],
      validation: (Rule) => Rule.required().max(1),
    },
  ],
})
