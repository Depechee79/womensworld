import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { sanityConfig } from './sanity/env'

export default defineConfig({
  name: 'womensworld-studio',
  title: 'Womensworld',
  ...sanityConfig,
  basePath: '/studio',
  plugins: [
    structureTool(),
    visionTool({ defaultApiVersion: sanityConfig.apiVersion }),
  ],
  schema: { types: [] }, // Se llenara en Task 4.2
})
