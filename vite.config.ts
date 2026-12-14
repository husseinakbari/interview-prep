import { readFile } from 'node:fs/promises'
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
import type { StudyMarkdown } from './src/shared/lib/index.ts'

function studyMarkdown(): Plugin {
  const parser = unified().use(remarkParse).use(remarkGfm)

  return {
    name: 'study-markdown',
    enforce: 'pre',
    async load(id) {
      if (!id.endsWith('.md?study')) return

      const path = id.slice(0, -'?study'.length)
      this.addWatchFile(path)
      const markdown = await readFile(path, 'utf8')
      const blocks = new Map<string, { language: keyof typeof bundledLanguages; source: string }>()
      visit(parser.parse(markdown), 'code', ({ lang, value }) => {
        const language = lang?.toLowerCase() ?? ''
        if (Object.hasOwn(bundledLanguages, language)) {
          blocks.set(codeHighlightKey(language, value), {
            language: language as keyof typeof bundledLanguages,
            source: value,
          })
        }
      })

      const highlights = Object.fromEntries(
        await Promise.all(
          [...blocks].map(async ([key, { language, source }]) => {
            const { tokens } = await codeToTokens(source, { lang: language, theme: 'github-dark' })
            return [
              key,
              tokens.map((line) => line.map(({ content, color }) => ({ content, color }))),
            ]
          }),
        ),
      )
      const lesson: StudyMarkdown = { markdown, highlights }
      return `export default ${JSON.stringify(lesson)}`
    },
  }
}

export default defineConfig({
  plugins: [studyMarkdown(), react(), tailwindcss()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  server: { port: 4000, strictPort: true },
})
