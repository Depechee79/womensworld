import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { sanityConfig } from './sanity/env'
import { schemaTypes } from './sanity/schemas'
import { structure } from './sanity/structure'

export default defineConfig({
  name: 'womensworld-studio',
  title: 'Womensworld',
  ...sanityConfig,
  basePath: '/studio',
  plugins: [
    structureTool({ structure }),
    visionTool({ defaultApiVersion: sanityConfig.apiVersion }),
  ],
  schema: { types: schemaTypes },
})
