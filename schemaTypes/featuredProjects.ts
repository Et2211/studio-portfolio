import {defineType, defineField} from 'sanity'

export const featuredProject = defineType({
  name: 'featuredProject',
  title: 'Featured Project',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'array',
      of: [{type: 'block'}],
    }),
    defineField({
      name: 'image',
      title: 'Screenshot / Thumbnail',
      type: 'image',
      options: {hotspot: true},
    }),
    defineField({
      name: 'tags',
      title: 'Tags',
      type: 'array',
      of: [{type: 'string'}],
      description: 'e.g. "Next.js", "TypeScript", "Kubernetes"',
    }),
    defineField({
      name: 'liveUrl',
      title: 'Live URL',
      type: 'string',
    }),
    defineField({
      name: 'githubUrl',
      title: 'GitHub URL',
      type: 'string',
    }),
    defineField({
      name: 'video',
      title: 'Demo Video',
      type: 'file',
      options: {accept: 'video/webm,video/mp4'},
      description:
        'A short silent loop of the app (a few MB at most). Used by the Project Showcase; the screenshot is its poster.',
    }),
    defineField({
      name: 'spotlightSeconds',
      title: 'Spotlight Seconds',
      type: 'number',
      description: 'Overrides the showcase default for this project. Leave blank to use the default.',
      validation: (Rule) => Rule.min(3).max(60),
    }),
    defineField({
      name: 'visual',
      title: 'Featured Visual',
      type: 'string',
      description: 'Only used when this is the featured (first) project in a Project Bento.',
      options: {
        list: [
          {title: 'Screenshot (default)', value: 'image'},
          {title: 'Animated track map', value: 'trackMap'},
        ],
        layout: 'radio',
      },
      initialValue: 'image',
    }),
    defineField({
      name: 'moreInfoUrl',
      title: 'More Info URL',
      type: 'string',
      description: 'Link to a detailed project page (e.g. /projects/portfolio)',
    }),
  ],
})

export const featuredProjects = defineType({
  name: 'featuredProjects',
  title: 'Featured Projects',
  type: 'object',
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      description: 'For identifying this block in the CMS.',
    }),
    defineField({
      name: 'projects',
      title: 'Projects',
      type: 'array',
      of: [{type: 'featuredProject'}],
    }),
  ],
})
