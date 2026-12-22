import { createHighlighter } from 'shiki'

// Token colors that fall below 4.5:1 on the code surface in each theme.
const colorReplacements = {
  'github-light': { '#e36209': '#b45309' },
  'github-dark': { '#6a737d': '#8c959f' },
}

let highlighterPromise: ReturnType<typeof createHighlighter> | null = null

export async function getCachedHighlighter() {
  if (!highlighterPromise) {
    highlighterPromise = createHighlighter({
      themes: ['github-dark', 'github-light'],
      langs: ['javascript', 'typescript', 'tsx', 'jsx', 'json', 'css', 'html', 'python', 'bash', 'shell', 'yaml', 'markdown', 'sql', 'dart', 'rust', 'docker']
    })
  }
  return highlighterPromise
}

export async function highlightCode(code: string, lang: string) {
  const highlighter = await getCachedHighlighter()
  const validLang = highlighter.getLoadedLanguages().includes(lang) ? lang : 'text'
  
  return highlighter.codeToHtml(code, {
    lang: validLang,
    themes: {
      light: 'github-light',
      dark: 'github-dark',
    },
    colorReplacements,
  })
}
