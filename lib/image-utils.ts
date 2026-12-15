import "server-only";
import fs from "node:fs";
import path from "node:path";

import { resolveImage } from "./image-source";

interface ImageMap {
  [url: string]: string;
}

let cachedImageMap: ImageMap | null = null;
let cachedImageMapModified = 0;

function loadImageMap(): ImageMap {
  const mapPath = path.join(process.cwd(), "lib", "image-map.json");

  try {
    if (!fs.existsSync(mapPath)) {
      cachedImageMap = {};
      cachedImageMapModified = 0;
      return cachedImageMap;
    }

    const modified = fs.statSync(mapPath).mtimeMs;
    if (cachedImageMap && cachedImageMapModified === modified)
      return cachedImageMap;

    const raw = fs.readFileSync(mapPath, "utf8");
    cachedImageMap = JSON.parse(raw) as ImageMap;
    cachedImageMapModified = modified;
    return cachedImageMap;
  } catch (error) {
    console.warn("Failed to load image map:", error);
    cachedImageMap = {};
    return cachedImageMap;
  }
}

export function getLocalImagePath(notionImageUrl: string) {
  return resolveImage(notionImageUrl, loadImageMap());
}

// Default covers for posts without a cover image
export const DEFAULT_COVERS = [
  "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1400&q=80", // Minimalist Gold/Grey
  "https://images.unsplash.com/photo-1508614999368-9260051292e5?auto=format&fit=crop&w=1400&q=80", // Dark moody lighting
  "https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&w=1400&q=80", // Abstract Gradient
  "https://images.unsplash.com/photo-1483794344563-d27a8d18014e?auto=format&fit=crop&w=1400&q=80", // Cold landscape
  "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=1400&q=80", // Abstract fluid
  "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&w=1400&q=80", // Colorful Gradient
];

export function getDefaultCover(id: string): string {
  if (!id) return DEFAULT_COVERS[0];
  const index =
    id.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0) %
    DEFAULT_COVERS.length;
  return DEFAULT_COVERS[index];
}
