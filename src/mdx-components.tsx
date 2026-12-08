import type { MDXComponents } from "mdx/types";
import type { ComponentProps } from "react";
import Link from "next/link";
import { CodeFigure } from "@/components/blog/CodeFigure";
import { Callout } from "@/components/blog/Callout";
import { Demo } from "@/components/blog/Demo";
import { Figure } from "@/components/blog/Figure";

/*
 * Shadow Wisdom's MDX vocabulary. Prose typography is CSS (.post-body in
 * globals.css); this maps the elements that need behaviour, and registers
 * the components every post can use without importing them.
 */
const components: MDXComponents = {
  figure: (props: ComponentProps<"figure">) =>
    "data-rehype-pretty-code-figure" in props ? <CodeFigure {...props} /> : <figure {...props} />,

  // internal links navigate client-side; external ones open normally
  a: ({ href = "", ...props }: ComponentProps<"a">) =>
    href.startsWith("/") ? <Link href={href} {...props} /> : <a href={href} {...props} />,

  Callout,
  Demo,
  Figure,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
