import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'
import localConfig from './../sanity.config.local.json'

console.log('Using Sanity config with projectId:', process.env.SANITY_PROJECT_ID || localConfig.projectId)
console.log('Using Sanity config with dataset:', process.env.SANITY_DATASET || localConfig.dataset)

export default defineConfig({
  name: 'default',
  title: 'Portfolio',
  // Use environment variables if available, otherwise fall back to local config
  // bug with sanity cli not loading .env files on windows
  projectId: process.env.SANITY_PROJECT_ID || localConfig.projectId,
  dataset: process.env.SANITY_DATASET || localConfig.dataset,

  plugins: [structureTool(), visionTool()],

  schema: {
    types: schemaTypes,
  },


})
