import { defineCollection, defineConfig, defaultSchema } from 'v0-cms/config'

export default defineConfig({
  collections: {
    blog: defineCollection({
      label: 'Blog posts',
      schema: defaultSchema,
    }),
  },
})
