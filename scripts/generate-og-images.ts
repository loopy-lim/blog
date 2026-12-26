import { mkdir, writeFile } from "node:fs/promises";
import { createCanvas, GlobalFonts } from "@napi-rs/canvas";
import { siteConfig } from "../site.config";
import { getStaticDatabase } from "../lib/static-data";

const output = "public/images/og";
await mkdir(output, { recursive: true });
GlobalFonts.registerFromPath("public/fonts/Pretendard-Bold.otf", "Pretendard");
const { posts } = await getStaticDatabase();
for (const post of [
  ...posts,
  {
    slug: "default",
    title: siteConfig.headline,
    publishedAt: "",
    category: "",
    series: undefined,
  },
]) {
  const canvas = createCanvas(1200, 630);
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#101114";
  ctx.fillRect(0, 0, 1200, 630);
  ctx.font = "bold 30px Pretendard";
  ctx.fillStyle = "#e1e2e6";
  ctx.fillText(siteConfig.author, 80, 92);
  ctx.textAlign = "right";
  ctx.fillText(post.publishedAt.replaceAll("-", "."), 1120, 92);
  ctx.textAlign = "left";
  ctx.fillStyle = "#383a40";
  ctx.fillRect(80, 132, 1040, 2);
  ctx.fillStyle = "#a8bdff";
  ctx.fillText(post.series?.title || post.category || "", 80, 221);
  ctx.fillStyle = "#f6f6f7";
  let size = 72;
  let lines: string[] = [];
  for (; size >= 24; size -= 2) {
    ctx.font = `bold ${size}px Pretendard`;
    lines = [""];
    for (const word of post.title.split(/\s+/)) {
      const line = lines[lines.length - 1];
      const next = line ? `${line} ${word}` : word;
      if (line && ctx.measureText(next).width > 1040) lines.push(word);
      else lines[lines.length - 1] = next;
    }
    if (
      lines.length * size * 1.24 <= 320 &&
      lines.every((line) => ctx.measureText(line).width <= 1040)
    )
      break;
  }
  if (size < 24) throw new Error(`OG title too long: ${post.slug}`);
  lines.forEach((line, i) => ctx.fillText(line, 80, 316 + i * size * 1.24));
  await writeFile(
    `${output}/${post.slug}.jpg`,
    canvas.toBuffer("image/jpeg", 92),
  );
}
