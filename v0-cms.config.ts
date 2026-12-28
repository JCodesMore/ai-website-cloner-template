import { z } from "zod";
import {
  defaultSchema,
  defineCollection,
  defineConfig,
  fields,
} from "v0-cms/config";

export default defineConfig({
  collections: {
    pages: defineCollection({
      label: "CasaSegura pages",
      schema: defaultSchema.extend({
        routePath: z.string().startsWith("/"),
        sourceUrl: fields.url().optional(),
      }),
    }),
  },
});
