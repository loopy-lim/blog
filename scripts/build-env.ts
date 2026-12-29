import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'

function stripOptionalQuotes(value: string): string {
  const trimmed = value.trim()
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1)
  }
  return trimmed
}

function loadMissingEnvValues(filePath: string) {
  if (!existsSync(filePath)) return
  for (const rawLine of readFileSync(filePath, 'utf-8').split(/\r?\n/)) {
    const line = rawLine.trim()
    if (!line || line.startsWith('#')) continue
    const equalsIndex = line.indexOf('=')
    if (equalsIndex <= 0) continue
    const key = line.slice(0, equalsIndex).trim()
    if (key && process.env[key] === undefined) {
      process.env[key] = stripOptionalQuotes(line.slice(equalsIndex + 1))
    }
  }
}

export function loadEnvWithLocalFallback() {
  loadMissingEnvValues(path.join(process.cwd(), '.env'))
  loadMissingEnvValues(path.join(process.cwd(), '.env.local'))
}
