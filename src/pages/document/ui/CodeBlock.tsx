import { Fragment, useRef, useState } from 'react'
import type { CodeToken } from '@/shared/lib'

const languageNames: Record<string, string> = {
  js: 'JavaScript',
  javascript: 'JavaScript',
  ts: 'TypeScript',
  typescript: 'TypeScript',
  jsx: 'JSX',
  tsx: 'TSX',
  html: 'HTML',
  css: 'CSS',
  json: 'JSON',
}

export default function CodeBlock({
  source,
  language,
  tokens,
}: {
  source: string
  language: string
  tokens?: CodeToken[][]
}) {
  const code = useRef<HTMLElement>(null)
  const [copyStatus, setCopyStatus] = useState('')
  const lines = tokens ?? source.split('\n').map((content) => [{ content }])

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(source)
      setCopyStatus('Copied')
    } catch {
      const selection = window.getSelection()
      if (code.current && selection) {
        const range = document.createRange()
        range.selectNodeContents(code.current)
        selection.removeAllRanges()
        selection.addRange(range)
      }
      setCopyStatus('Use your keyboard to copy')
    }
  }

  return (
    <div className="overflow-hidden rounded-[10px] border border-[#3a5548] bg-[#172a22] text-[#e6f2e9]">
      <div className="flex items-center justify-between gap-3 border-b border-[#3a5548] bg-[#20372c] px-[.8em] py-[.25em] text-[.73em]">
        <span className="font-semibold">
          {(Object.hasOwn(languageNames, language) ? languageNames[language] : language) || 'Code'}
        </span>
        <div className="flex items-center gap-[.6em]">
          <span role="status" className="text-[#c2dccb]">
            {copyStatus}
          </span>
          <button
            type="button"
            className="rounded border border-[#6b8a78] px-[.55em] py-[.2em] font-semibold hover:bg-[#355244] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#bef6d1]"
            onClick={copyCode}
            onBlur={() => setCopyStatus('')}
          >
            Copy code
          </button>
        </div>
      </div>
      <pre className="px-[.8em] py-[.55em] font-mono text-[.82em]/[1.65] break-words whitespace-pre-wrap [counter-reset:code-line]">
        <code ref={code}>
          {lines.map((line, index) => (
            <Fragment key={index}>
              {index > 0 && '\n'}
              <span className="relative inline-block max-w-full pl-[2.4em] [counter-increment:code-line] before:absolute before:left-0 before:w-[1.4em] before:text-right before:text-[#a8c3b4] before:select-none before:content-[counter(code-line)_/_'']">
                {line.map(({ content, color }: CodeToken, tokenIndex) => (
                  <span key={tokenIndex} style={{ color }}>
                    {content}
                  </span>
                ))}
              </span>
            </Fragment>
          ))}
        </code>
      </pre>
    </div>
  )
}
