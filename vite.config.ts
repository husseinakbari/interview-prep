import { readFile } from 'node:fs/promises'
import { extname } from 'node:path'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import remarkGfm from 'remark-gfm'
import remarkParse from 'remark-parse'
import { bundledLanguages, codeToTokens } from 'shiki'
import { unified } from 'unified'
import { visit } from 'unist-util-visit'
import { defineConfig } from 'vite'
import type { Plugin } from 'vite'
import { codeHighlightKey } from './src/shared/lib/index.ts'
import type { CodeToken, HighlightedCode, StudyMarkdown } from './src/shared/lib/index.ts'

type HighlightLanguage = keyof typeof bundledLanguages

function isHighlightLanguage(language: string): language is HighlightLanguage {
  return Object.hasOwn(bundledLanguages, language)
}

async function highlightCode(source: string, language: HighlightLanguage): Promise<CodeToken[][]> {
  const { tokens } = await codeToTokens(source, { lang: language, theme: 'github-dark' })
  return tokens.map((line) => line.map(({ content, color }) => ({ content, color })))
}

function studyContent(): Plugin {
  const parser = unified().use(remarkParse).use(remarkGfm)

  return {
    name: 'study-content',
    enforce: 'pre',
    async load(id) {
      const [path, query] = id.split('?', 2)
      const params = new URLSearchParams(query)
      const isCode = params.has('highlight')
      if (!isCode && !(params.has('study') && path.endsWith('.md'))) return

      this.addWatchFile(path)
      const content = await readFile(path, 'utf8')
      if (isCode) {
        const language = extname(path.replace(/\.txt$/, ''))
          .slice(1)
          .toLowerCase()
        if (!isHighlightLanguage(language)) {
          this.error(`No Shiki grammar for ${path}`)
        }

        const source = content.trimEnd()
        const code: HighlightedCode = { source, tokens: await highlightCode(source, language) }
        return `export default ${JSON.stringify(code)}`
      }

      const markdown = content
      const blocks = new Map<string, { language: HighlightLanguage; source: string }>()
      visit(parser.parse(markdown), 'code', ({ lang, value }) => {
        const language = lang?.toLowerCase() ?? ''
        if (isHighlightLanguage(language)) {
          blocks.set(codeHighlightKey(language, value), { language, source: value })
        }
      })

      const highlights = Object.fromEntries(
        await Promise.all(
          [...blocks].map(async ([key, { language, source }]) => [
            key,
            await highlightCode(source, language),
          ]),
        ),
      )
      const lesson: StudyMarkdown = { markdown, highlights }
      return `export default ${JSON.stringify(lesson)}`
    },
  }
}

export default defineConfig({
  plugins: [studyContent(), react(), tailwindcss()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  server: { port: 4000, strictPort: true },
})
