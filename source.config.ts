import { defineConfig, defineDocs } from 'fumadocs-mdx/config';
import { metaSchema, pageSchema } from 'fumadocs-core/source/schema';

// You can customize Zod schemas for frontmatter and `meta.json` here
// see https://fumadocs.dev/docs/mdx/collections
export const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    schema: pageSchema,
    postprocess: {
      // KNOWN ISSUE (2026-08-18 DX audit): search results occasionally show a
      // raw "card title: … href: …" row — Card JSX attributes flattened into
      // indexed text, most likely via this processed-markdown output feeding
      // the Orama index. Repro: search "application password", last result.
      // Fix path: build the search index from structuredData only (custom
      // buildIndex in createFromSource) or upgrade fumadocs and re-test.
      includeProcessedMarkdown: true,
    },
  },
  meta: {
    schema: metaSchema,
  },
});

export default defineConfig({
  mdxOptions: {
    // MDX options
  },
});
