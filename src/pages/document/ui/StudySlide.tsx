import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { codeHighlightKey } from '@/shared/lib'
import type { CodeHighlights } from '@/shared/lib'
import { CodeBlock } from '@/shared/ui/CodeBlock'

const markdownStyles = `
  [&>*+*]:mt-[.55em]
  [&_h2]:mb-[.35em] [&_h2]:font-display [&_h2]:leading-[1.12] [&_h2]:font-extrabold [&_h2]:tracking-[-.052em]
  [&_h3]:font-[750] [&_h4]:font-[750]
  [&_ul]:list-disc [&_ol]:list-decimal [&_ul]:pl-[1.25em] [&_ol]:pl-[1.25em] [&_li+li]:mt-[.22em]
  [&_a]:text-forest [&_a]:underline
  [&_blockquote]:border-l-4 [&_blockquote]:border-(--accent) [&_blockquote]:pl-[.75em]
  [&_:not(pre)>code]:rounded-sm [&_:not(pre)>code]:bg-[#e8f1e6] [&_:not(pre)>code]:px-[.2em]
  [&_:not(pre)>code]:text-[.89em] [&_:not(pre)>code]:text-[#1b4e35]
  [&_img]:max-h-[295px] [&_img]:object-contain
  [&_:is(th,td)]:border [&_:is(th,td)]:border-line [&_:is(th,td)]:px-[.4em] [&_:is(th,td)]:py-[.15em]
`

export default function StudySlide({
  title,
  markdown,
  highlights,
  opening,
}: {
  title: string
  markdown: string
  highlights: CodeHighlights
  opening: boolean
}) {
  const openingStyle = opening
    ? 'grid content-center bg-[radial-gradient(ellipse_at_top_right,var(--tint),transparent_67%)]'
    : ''
  const headingSize = opening
    ? '[&_h2]:text-[2em] @max-[541px]:[&_h2]:text-[1.7em]'
    : '[&_h2]:text-[1.7em] @max-[541px]:[&_h2]:text-[1.5em]'

  return (
    <section className="h-full bg-[#fcfdf9] p-0 text-ink">
      <div
        className={`${openingStyle} size-full overflow-auto border-t-[10px] border-(--tint) px-[62px] py-11 font-sans text-[20px]/[1.46] @max-[541px]:px-[41px] @max-[541px]:py-[33px] @max-[541px]:text-[32px]/[1.28]`}
      >
        <div className="mb-5 text-[13px] font-extrabold tracking-[.12em] text-(color:--accent) uppercase @max-[541px]:mb-[13px] @max-[541px]:text-[20px]">
          {title}
        </div>
        <div className={`${markdownStyles} ${headingSize}`}>
          <Markdown
            remarkPlugins={[remarkGfm]}
            components={{
              h1: 'h2',
              pre({ node, ...props }) {
                const code = node?.children[0]
                if (code?.type !== 'element' || code.tagName !== 'code') return <pre {...props} />

                const classes = code.properties.className
                const language = (Array.isArray(classes) ? classes : [classes]).find(
                  (name) => typeof name === 'string' && name.startsWith('language-'),
                )
                const label =
                  typeof language === 'string'
                    ? language.slice('language-'.length).toLowerCase()
                    : ''
                const source = code.children
                  .map((child) => (child.type === 'text' ? child.value : ''))
                  .join('')
                  .replace(/\n$/, '')
                return (
                  <CodeBlock
                    source={source}
                    language={label}
                    tokens={highlights[codeHighlightKey(label, source)]}
                  />
                )
              },
            }}
          >
            {markdown}
          </Markdown>
        </div>
      </div>
    </section>
  )
}
