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
    return [
      { source: "/about", destination: "/#about", permanent: true },
      { source: "/projects", destination: "/#projects", permanent: true },
      { source: "/experience", destination: "/#experience", permanent: true },
      { source: "/skills", destination: "/#skills", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: true },
      ...legacyCvFilePaths.map((source) => ({ source, destination: cvFilePath, permanent: true })),
    ];
  },
};

export default withMDX(nextConfig);