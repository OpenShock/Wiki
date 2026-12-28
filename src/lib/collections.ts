import { defineDocs } from "fumadocs-mdx/macro";
import { metaSchema, pageSchema } from "fumadocs-core/source/schema";
import { z } from "zod";

// VitePress markdown often relies on the first H1 for the title and has no
// `title` frontmatter — relax the schema accordingly. Also passthrough
// VitePress-only fields like `hero`/`features`/`layout`/`tags` so the loader
// doesn't choke on them.
const relaxedPageSchema = pageSchema
  .extend({
    title: z.string().optional().default("Untitled"),
  })
  .passthrough();

export const docs = defineDocs({
  dir: "docs",
  docs: {
    async: false,
    lastModified: true,
    schema: relaxedPageSchema,
    postprocess: {
      includeProcessedMarkdown: true,
    },
  },
  meta: {
    schema: metaSchema,
  },
});
