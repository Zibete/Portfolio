import createMDX from "@next/mdx";
import type { NextConfig } from "next";
import { cvFilePath, legacyCvFilePaths } from "./src/content/site/cv.ts";

const withMDX = createMDX({
  options: {
    remarkPlugins: ["remark-frontmatter", "remark-mdx-frontmatter"],
  },
});

const nextConfig: NextConfig = {
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  async redirects() {
    return legacyCvFilePaths.map((source) => ({ source, destination: cvFilePath, permanent: true }));
  },
};

export default withMDX(nextConfig);