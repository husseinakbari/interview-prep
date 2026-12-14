export type CodeToken = { content: string; color?: string }
export type CodeHighlights = Record<string, CodeToken[][]>

export type HighlightedCode = {
  source: string
  tokens: CodeToken[][]
}

export type StudyMarkdown = {
  markdown: string
  highlights: CodeHighlights
}

export function codeHighlightKey(language: string, source: string) {
  return JSON.stringify([language.toLowerCase(), source])
}
