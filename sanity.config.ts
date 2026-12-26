import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'
import localConfig from './sanity.config.local.json'

// Both sites share one schema; each has its own Sanity project for content.
const shared = {
  plugins: [structureTool(), visionTool()],
  schema: {
    types: schemaTypes,
  },
}

export default defineConfig([
  {
    ...shared,
    name: 'portfolio',
    title: 'Portfolio',
    basePath: '/portfolio',
    // Use environment variables if available, otherwise fall back to local config
    // bug with sanity cli not loading .env files on windows
    projectId: process.env.SANITY_PROJECT_ID || localConfig.projectId,
    dataset: process.env.SANITY_DATASET || localConfig.dataset,
  },
  {
    ...shared,
    name: 'freelance',
    title: 'Freelance',
    basePath: '/freelance',
    projectId: 'aru21udu',
    dataset: 'production',
  },
])
