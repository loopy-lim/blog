const CHARACTERS_PER_MINUTE = 500;

export function readingMinutes(source: string) {
  const characters = source.replace(/<[^>]+>|\s/g, "").length;
  return Math.max(1, Math.ceil(characters / CHARACTERS_PER_MINUTE));
}
