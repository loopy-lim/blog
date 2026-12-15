import { evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import { isValidElement } from "react";
import type { MDXComponents } from "mdx/types";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { highlightCode } from "@/lib/highlight";
import { CodeBlock } from "./CodeBlock";
import { ZoomableImage } from "./ZoomableImage";
import { Comparison, RunnerFlow } from "./ArticleFigures";

const components: MDXComponents = {
  Comparison,
  RunnerFlow,
  Figure({ src, alt }: { src: string; alt: string }) {
    return (
      <figure>
        <ZoomableImage src={src} alt={alt} caption={alt} />
        <figcaption>{alt}</figcaption>
      </figure>
    );
  },
  YouTube({ video, start }: { video: string; start: string }) {
    return (
      <iframe
        title="글에서 인용한 YouTube 영상"
        loading="lazy"
        className="my-8 aspect-video w-full"
        src={`https://www.youtube-nocookie.com/embed/${video}?start=${start}&rel=0`}
        allowFullScreen
      />
    );
  },
  table({ children }) {
    return (
      <div className="my-8 overflow-x-auto">
        <table>{children}</table>
      </div>
    );
  },
  async pre({ children }) {
    if (!isValidElement<{ className?: string; children: string }>(children))
      return <pre>{children}</pre>;
    const language =
      children.props.className?.replace(/^language-/, "") || "text";
    const code = children.props.children.replace(/\n$/, "");
    return (
      <CodeBlock
        code={code}
        language={language}
        html={await highlightCode(code, language)}
      />
    );
  },
};

export async function ArticleBody({ source }: { source: string }) {
  const { default: Content } = await evaluate(source, {
    ...runtime,
    remarkPlugins: [remarkGfm],
    rehypePlugins: [rehypeSlug],
  });
  return (
    <div className="prose-body">
      <Content components={components} />
    </div>
  );
}
