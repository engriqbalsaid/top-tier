import Image from "next/image";
import { renderRichText } from "@/lib/rich-text";
import type { BlogBlock } from "@/lib/blog-data";

export function BlogBlocks({ blocks }: { blocks: BlogBlock[] }) {
  return (
    <>
      {blocks.map((block, index) => {
        switch (block.type) {
          case "p":
            return (
              <p key={index} className="text-base leading-relaxed text-ink-700 sm:text-lg">
                {renderRichText(block.text)}
              </p>
            );
          case "h3":
            return (
              <h3 key={index} className="pt-2 text-xl font-extrabold leading-tight text-ink-900">
                {block.text}
              </h3>
            );
          case "ul":
          case "ol": {
            const List = block.type;
            return (
              <List
                key={index}
                className={`flex flex-col gap-2 pl-6 text-base leading-relaxed text-ink-700 sm:text-lg ${
                  block.type === "ul" ? "list-disc" : "list-decimal"
                }`}
              >
                {block.items.map((item) => (
                  <li key={item}>{renderRichText(item)}</li>
                ))}
              </List>
            );
          }
          case "image":
            return (
              <figure key={index} className="overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-card">
                <Image
                  src={block.src}
                  alt={block.alt}
                  width={block.width}
                  height={block.height}
                  sizes="(min-width: 768px) 768px, 100vw"
                  className="h-auto w-full"
                />
                {block.caption && (
                  <figcaption className="border-t border-ink-100 px-4 py-3 text-sm text-ink-500">
                    {block.caption}
                  </figcaption>
                )}
              </figure>
            );
        }
      })}
    </>
  );
}
