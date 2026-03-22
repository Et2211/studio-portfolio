import {defineType, defineField} from 'sanity'

const archNode = defineType({
  name: 'archNode',
  title: 'Architecture Node',
  type: 'object',
  fields: [
    defineField({
      name: 'nodeId',
      title: 'Node ID',
      type: 'string',
      description: 'Unique identifier (e.g. "nextjs-frontend"). Used to connect edges.',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'label',
      title: 'Label',
      type: 'string',
      description: 'Display name on the node.',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'tier',
      title: 'Tier',
      type: 'string',
      description: 'Controls vertical positioning in the diagram.',
      options: {
        list: [
          {title: 'Frontend', value: 'frontend'},
          {title: 'BFF', value: 'bff'},
          {title: 'Services', value: 'services'},
          {title: 'Data', value: 'data'},
          {title: 'Content', value: 'content'},
          {title: 'Infrastructure', value: 'infra'},
          {title: 'Observability', value: 'observability'},
        ]
      },
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      description: 'Shown in the detail panel when clicking the node.'
    }),
    defineField({
      name: 'techUsed',
      title: 'Tech Used',
      type: 'array',
      of: [{type: 'string'}],
      description: 'List of technologies (e.g. "Next.js", "TypeScript").'
    }),
  ]
})

const archEdge = defineType({
  name: 'archEdge',
  title: 'Architecture Edge',
  type: 'object',
  fields: [
    defineField({
      name: 'edgeId',
      title: 'Edge ID',
      type: 'string',
      description: 'Unique identifier for this connection.',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'sourceId',
      title: 'Source Node ID',
      type: 'string',
      description: 'The nodeId of the source node.',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'targetId',
      title: 'Target Node ID',
      type: 'string',
      description: 'The nodeId of the target node.',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'label',
      title: 'Edge Label',
      type: 'string',
      description: 'Optional label shown on the connection arrow.'
    }),
    defineField({
      name: 'variant',
      title: 'Variant',
      type: 'string',
      description: 'Visual style: default (grey), primary (blue animated — main request flow), error (red dashed — failure/fallback path).',
      options: {
        list: [
          {title: 'Default', value: 'default'},
          {title: 'Primary Flow', value: 'primary'},
          {title: 'Error / Fallback', value: 'error'},
        ]
      }
    }),
  ]
})

export const systemArchitecture = defineType({
  name: 'systemArchitecture',
  title: 'System Architecture',
  type: 'object',
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      description: 'For identifying this component in the CMS.'
    }),
    defineField({
      name: 'primaryFlowLabel',
      title: 'Primary Flow Legend Label',
      type: 'string',
      description: 'Label shown in the legend for the primary (blue animated) edge. E.g. "CMS data flow" or "Primary flow (B2B onboarding)".'
    }),
    defineField({
      name: 'nodes',
      title: 'Nodes',
      type: 'array',
      of: [{type: 'archNode'}],
      description: 'The system components to display as nodes.',
      validation: Rule => Rule.required().min(1)
    }),
    defineField({
      name: 'edges',
      title: 'Edges',
      type: 'array',
      of: [{type: 'archEdge'}],
      description: 'Connections between nodes.'
    }),
  ]
})

export const archNodeType = archNode
export const archEdgeType = archEdge
