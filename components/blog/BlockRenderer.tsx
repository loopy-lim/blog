import type { BlockObjectResponse } from "@notionhq/client";
import { getLocalImagePath } from "@/lib/image-utils";
import { highlightCode } from "@/lib/highlight";
import { CodeBlock } from "./CodeBlock";
import { ZoomableImage } from "./ZoomableImage";
import { renderMediaBlock } from "./MediaBlockRenderer";
import { Info } from "lucide-react";
import type { ReactNode } from "react";

interface BlockRendererProps {
  block: BlockObjectResponse;
  numberedIndex?: number;
}

type RichTextList = Extract<
  BlockObjectResponse,
  { type: "paragraph" }
>["paragraph"]["rich_text"];
type BlockWithChildren = BlockObjectResponse & {
  children?: BlockObjectResponse[];
};

const getChildBlocks = (block: BlockWithChildren): BlockObjectResponse[] => {
  if (Array.isArray(block.children)) {
    return block.children as BlockObjectResponse[];
  }

  const blockRecord = block as Record<string, unknown>;
  const blockContent = blockRecord[block.type] as
    | { children?: unknown }
    | undefined;
  if (blockContent && Array.isArray(blockContent.children)) {
    return blockContent.children as BlockObjectResponse[];
  }

  return [];
};

const renderChildBlocks = (
  children: BlockObjectResponse[],
  className: string,
) => {
  if (!children.length) {
    return null;
  }

  const grouped: ReactNode[] = [];
  let index = 0;

  while (index < children.length) {
    const child = children[index];

    if (child.type === "bulleted_list_item") {
      const items: BlockObjectResponse[] = [];

      while (
        index < children.length &&
        children[index].type === "bulleted_list_item"
      ) {
        items.push(children[index]);
        index += 1;
      }

      grouped.push(
        <ul key={`child-ul-${items[0].id}`} className="m-0 list-none p-0">
          {items.map((item) => (
            <BlockRenderer key={item.id} block={item} />
          ))}
        </ul>,
      );
      continue;
    }

    if (child.type === "numbered_list_item") {
      const items: BlockObjectResponse[] = [];

      while (
        index < children.length &&
        children[index].type === "numbered_list_item"
      ) {
        items.push(children[index]);
        index += 1;
      }

      grouped.push(
        <ol key={`child-ol-${items[0].id}`} className="m-0 list-none p-0">
          {items.map((item, itemIndex) => (
            <BlockRenderer
              key={item.id}
              block={item}
              numberedIndex={itemIndex + 1}
            />
          ))}
        </ol>,
      );
      continue;
    }

    grouped.push(<BlockRenderer key={child.id} block={child} />);
    index += 1;
  }

  return (
    <div
      className={`${className} border-border mt-4 ml-0 space-y-4 border-l pl-2 sm:ml-1 sm:pl-3`}
    >
      {grouped}
    </div>
  );
};

// Helper function for rendering rich text with annotations
const renderRichText = (richText: RichTextList) => {
  return richText.map((text, index) => {
    const content = (
      <span
        key={index}
        className={[
          text.annotations.bold && "font-bold",
          text.annotations.italic && "italic",
          text.annotations.strikethrough && "line-through",
          text.annotations.underline && "underline",
        ]
          .filter(Boolean)
          .join(" ")}
        style={
          text.annotations.color === "default"
            ? undefined
            : {
                [text.annotations.color.endsWith("_background")
                  ? "backgroundColor"
                  : "color"]: text.annotations.color.endsWith("_background")
                  ? `color-mix(in srgb, var(--notion-${text.annotations.color.replace("_background", "")}) 15%, transparent)`
                  : `var(--notion-${text.annotations.color})`,
              }
        }
      >
        {text.plain_text}
      </span>
    );

    if (text.annotations.code) {
      return (
        <code
          key={index}
          className="bg-surface-alt text-accent border-border rounded border px-1.5 py-0.5 font-mono text-[13px] font-bold"
        >
          {text.plain_text}
        </code>
      );
    }

    if (text.href) {
      return (
        <a
          key={index}
          href={text.href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent decoration-accent/30 hover:decoration-accent font-bold underline underline-offset-4 transition-colors"
        >
          {content}
        </a>
      );
    }

    return content;
  });
};

export async function BlockRenderer({
  block,
  numberedIndex,
}: BlockRendererProps) {
  const blockWithChildren = block as BlockWithChildren;

  switch (block.type) {
    case "paragraph":
      return (
        <p className="text-foreground mb-6 text-[16px] leading-[1.85] font-normal break-keep sm:text-[17px]">
          {renderRichText(block.paragraph.rich_text)}
        </p>
      );

    case "heading_1":
      return (
        <h2
          id={block.id}
          tabIndex={-1}
          className="text-foreground border-border mt-14 mb-8 border-b pb-4 text-xl font-bold tracking-tight break-keep sm:text-2xl"
        >
          {renderRichText(block.heading_1.rich_text)}
        </h2>
      );

    case "heading_2":
      return (
        <h2
          id={block.id}
          tabIndex={-1}
          className="text-foreground mt-12 mb-6 text-xl font-bold tracking-tight break-keep sm:text-2xl"
        >
          {renderRichText(block.heading_2.rich_text)}
        </h2>
      );

    case "heading_3":
      return (
        <h3
          id={block.id}
          tabIndex={-1}
          className="text-foreground mt-10 mb-4 text-lg font-bold tracking-tight break-keep sm:text-xl"
        >
          {renderRichText(block.heading_3.rich_text)}
        </h3>
      );

    case "image":
      const originalImageUrl =
        block.image.type === "external"
          ? block.image.external.url
          : block.image.file.url;
      const caption = block.image.caption[0]?.plain_text;
      let imageUrl: string;

      try {
        imageUrl = getLocalImagePath(originalImageUrl);
      } catch (error) {
        console.error(
          "Error resolving local image path:",
          originalImageUrl,
          error,
        );
        return (
          <figure className="my-10 space-y-4 sm:my-16">
            <div className="border-border bg-surface-alt text-muted rounded-lg border p-8 text-sm font-bold">
              이미지를 불러오지 못했습니다.
            </div>
            {caption && (
              <figcaption className="text-muted text-center text-xs leading-relaxed">
                {caption}
              </figcaption>
            )}
          </figure>
        );
      }

      return (
        <figure className="group/img my-10 space-y-4 sm:my-16">
          <ZoomableImage
            src={imageUrl}
            alt={caption || "본문 이미지"}
            caption={caption}
          />
          {(caption ||
            originalImageUrl ===
              "https://developer.chrome.com/blog/frameworks-may-2024") && (
            <figcaption className="text-muted text-center text-xs leading-relaxed">
              {caption && <span className="block">{caption}</span>}
              {originalImageUrl ===
                "https://developer.chrome.com/blog/frameworks-may-2024" && (
                <a
                  href={originalImageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4"
                >
                  프레임워크 기능 비교 · Katie Hempenius, Addy Osmani / Chrome
                  for Developers
                </a>
              )}
            </figcaption>
          )}
        </figure>
      );

    case "code":
      const code = block.code.rich_text.map((text) => text.plain_text).join("");
      const language = block.code.language;
      const highlightedHtml = await highlightCode(code, language);

      return (
        <div className="my-8 sm:my-10">
          <CodeBlock html={highlightedHtml} code={code} language={language} />
        </div>
      );

    case "quote":
      return (
        <blockquote className="border-accent bg-accent/[0.02] my-10 border-l-2 py-2 pl-8 sm:my-12">
          <p className="text-foreground text-lg leading-snug font-bold tracking-tight italic sm:text-2xl">
            {renderRichText(block.quote.rich_text)}
          </p>
        </blockquote>
      );

    case "callout":
      const calloutChildren = getChildBlocks(blockWithChildren);

      return (
        <div className="bg-surface-alt border-border hover:border-accent/20 my-8 flex gap-4 rounded-lg border p-6 transition-colors sm:my-10">
          <div className="text-accent flex-shrink-0 pt-0.5">
            <Info size={20} />
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-foreground text-[16px] leading-relaxed font-bold">
              {renderRichText(block.callout.rich_text)}
            </div>
            {renderChildBlocks(calloutChildren, "mt-4 space-y-3")}
          </div>
        </div>
      );

    case "video":
    case "embed":
    case "bookmark":
      return renderMediaBlock({ block, renderRichText });

    case "divider":
      return <hr className="border-border my-16" />;

    case "bulleted_list_item":
      const bulletedChildren = getChildBlocks(blockWithChildren);

      return (
        <li className="group/item mb-6 ml-0 list-none">
          <div className="flex items-start gap-4">
            <div className="bg-border group-hover/item:bg-accent mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full transition-colors" />
            <span className="text-foreground text-[16px] leading-[1.85] font-normal break-keep sm:text-[17px]">
              {renderRichText(block.bulleted_list_item.rich_text)}
            </span>
          </div>
          {renderChildBlocks(bulletedChildren, "")}
        </li>
      );

    case "numbered_list_item":
      const numberedChildren = getChildBlocks(blockWithChildren);
      const marker = numberedIndex ?? 1;

      return (
        <li className="group/item mb-6 ml-0 list-none">
          <div className="flex items-start gap-4">
            <span className="text-muted group-hover/item:text-accent mt-1 min-w-[1rem] text-right text-sm font-bold transition-colors">
              {marker}.
            </span>
            <span className="text-foreground text-[16px] leading-[1.85] font-normal break-keep sm:text-[17px]">
              {renderRichText(block.numbered_list_item.rich_text)}
            </span>
          </div>
          {renderChildBlocks(numberedChildren, "")}
        </li>
      );

    case "table":
      const tableRows = getChildBlocks(blockWithChildren).filter(
        (child): child is Extract<BlockObjectResponse, { type: "table_row" }> =>
          child.type === "table_row",
      );

      if (!tableRows.length) {
        return null;
      }

      const tableWidth =
        block.table.table_width ||
        Math.max(...tableRows.map((row) => row.table_row.cells.length), 0);
      const hasColumnHeader = block.table.has_column_header;
      const hasRowHeader = block.table.has_row_header;
      const headerRow = hasColumnHeader ? tableRows[0] : null;
      const bodyRows = hasColumnHeader ? tableRows.slice(1) : tableRows;

      const normalizeCells = (cells: Array<RichTextList>) => {
        if (!tableWidth) return cells;
        return Array.from(
          { length: tableWidth },
          (_, index) => cells[index] || [],
        );
      };

      return (
        <div className="border-border bg-surface my-12 overflow-x-auto rounded-xl border">
          <table className="w-full min-w-[560px] border-collapse text-left text-[14px]">
            {headerRow && (
              <thead className="bg-surface-alt border-border border-b">
                <tr>
                  {normalizeCells(
                    headerRow.table_row.cells as Array<RichTextList>,
                  ).map((cell, cellIndex) => (
                    <th
                      key={`${headerRow.id}-h-${cellIndex}`}
                      scope="col"
                      className="text-foreground px-6 py-4 text-xs font-bold tracking-widest uppercase"
                    >
                      {renderRichText(cell)}
                    </th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody>
              {bodyRows.map((row) => (
                <tr
                  key={row.id}
                  className="odd:bg-surface even:bg-surface-alt/50 border-border border-b last:border-0"
                >
                  {normalizeCells(
                    row.table_row.cells as Array<RichTextList>,
                  ).map((cell, cellIndex) => {
                    const isRowHeader = hasRowHeader && cellIndex === 0;

                    if (isRowHeader) {
                      return (
                        <th
                          key={`${row.id}-r-${cellIndex}`}
                          scope="row"
                          className="text-foreground bg-surface-alt/30 px-6 py-4 font-bold"
                        >
                          {renderRichText(cell)}
                        </th>
                      );
                    }

                    return (
                      <td
                        key={`${row.id}-d-${cellIndex}`}
                        className="text-foreground px-6 py-4"
                      >
                        {renderRichText(cell)}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    default:
      return null;
  }
}
