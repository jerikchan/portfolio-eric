import type { MDXComponents } from "mdx/types";
import CodeBlock from "@/components/mdx/code-block";

const components: MDXComponents = {
  pre: CodeBlock,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
