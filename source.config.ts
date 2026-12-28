import { defineConfig } from "fumadocs-mdx/config";
import { remarkDirectiveAdmonition } from "fumadocs-core/mdx-plugins";
import remarkGemoji from "remark-gemoji";

export default defineConfig({
  mdxOptions: {
    remarkPlugins: [remarkDirectiveAdmonition, remarkGemoji],
  },
});
